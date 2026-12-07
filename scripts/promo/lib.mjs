// SNS自動投稿の共通処理（設定・キューの読み込み、リンク生成、文字数チェック）
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
export const PROMO_DIR = path.join(ROOT, 'promo')
export const QUEUE_DIR = path.join(PROMO_DIR, 'queue')
export const POSTED_FILE = path.join(PROMO_DIR, 'posted.json')

export function loadConfig() {
  return JSON.parse(fs.readFileSync(path.join(PROMO_DIR, 'config.json'), 'utf8'))
}

/** キューは promo/queue/<週の初日>.json。各ファイルは { posts: [{ date, service, text, link }] } */
export function loadQueue() {
  if (!fs.existsSync(QUEUE_DIR)) return []
  const files = fs.readdirSync(QUEUE_DIR).filter((f) => f.endsWith('.json')).sort()
  const posts = []
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(QUEUE_DIR, file), 'utf8'))
    for (const [i, p] of (data.posts ?? []).entries()) {
      posts.push({ ...p, id: `${p.date}-${p.service}-${i}`, file })
    }
  }
  return posts
}

export function loadPosted() {
  return fs.existsSync(POSTED_FILE) ? JSON.parse(fs.readFileSync(POSTED_FILE, 'utf8')) : {}
}

export function savePosted(posted) {
  fs.writeFileSync(POSTED_FILE, JSON.stringify(posted, null, 2) + '\n')
}

/** 日本時間の日付（YYYY-MM-DD） */
export function todayJst(now = new Date()) {
  return new Date(now.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10)
}

/** UTM付きのリンク。サービス未公開（url空）のあいだはポートフォリオのサービス一覧へ */
export function buildLink(config, serviceId, platform) {
  const svc = config.services[serviceId]
  const base = svc?.url || `${config.portfolio}#services`
  const u = new URL(base)
  u.searchParams.set('utm_source', platform)
  u.searchParams.set('utm_medium', 'social')
  u.searchParams.set('utm_campaign', serviceId)
  // ハッシュはクエリの後ろに残す
  return u.toString()
}

export function composeText(config, post, platform) {
  if (!post.link) return post.text
  return `${post.text}\n${buildLink(config, post.service, platform)}`
}

/**
 * Xの文字数（重み付き）。日本語など全角は2、半角は1、URLは一律23。上限280。
 * https://docs.x.com/fundamentals/counting-characters
 */
export function xLength(text) {
  let n = 0
  const urlRe = /https?:\/\/\S+/g
  const withoutUrls = text.replace(urlRe, () => {
    n += 23
    return ''
  })
  for (const ch of withoutUrls) {
    const cp = ch.codePointAt(0)
    const light =
      (cp >= 0x0000 && cp <= 0x10ff) ||
      (cp >= 0x2000 && cp <= 0x200d) ||
      (cp >= 0x2010 && cp <= 0x201f) ||
      (cp >= 0x2032 && cp <= 0x2037)
    n += light ? 1 : 2
  }
  return n
}

/** ISO週（月曜始まり）のキー。リンク付き投稿の週あたり上限に使う */
export function weekKey(date) {
  const d = new Date(`${date}T00:00:00Z`)
  const day = (d.getUTCDay() + 6) % 7
  d.setUTCDate(d.getUTCDate() - day)
  return d.toISOString().slice(0, 10)
}

/** キュー全体の検査。問題があればメッセージの配列を返す */
export function validate(config, posts) {
  const errors = []
  const seen = new Map()
  const linksPerWeek = new Map()
  for (const p of posts) {
    const where = `${p.file} ${p.date} ${p.service}`
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date ?? '')) errors.push(`${where}: date は YYYY-MM-DD で書く`)
    if (!config.services[p.service]) errors.push(`${where}: service「${p.service}」は config.json にない`)
    if (typeof p.text !== 'string' || !p.text.trim()) errors.push(`${where}: text が空`)
    if (typeof p.link !== 'boolean') errors.push(`${where}: link は true か false`)
    if (typeof p.text !== 'string') continue
    if (/https?:\/\//.test(p.text)) errors.push(`${where}: URLは本文に書かず link: true にする（UTMを自動で付けるため）`)
    for (const w of config.bannedPhrases) {
      if (p.text.includes(w)) errors.push(`${where}: 使わない表現「${w}」が入っている`)
    }
    const xl = xLength(composeText(config, p, 'x'))
    if (xl > 280) errors.push(`${where}: Xの文字数オーバー（${xl}/280。全角は1文字2で数える）`)
    const tl = [...composeText(config, p, 'threads')].length
    if (tl > 500) errors.push(`${where}: Threadsの文字数オーバー（${tl}/500）`)
    const key = p.text.replace(/\s/g, '')
    if (seen.has(key)) errors.push(`${where}: ${seen.get(key)} と同じ文（Xは重複投稿が規約違反）`)
    seen.set(key, where)
    if (p.link) {
      const wk = weekKey(p.date)
      linksPerWeek.set(wk, (linksPerWeek.get(wk) ?? 0) + 1)
    }
  }
  for (const [wk, n] of linksPerWeek) {
    if (n > config.xLinkPostsPerWeek) {
      errors.push(`${wk}の週: リンク付き投稿が${n}本（上限${config.xLinkPostsPerWeek}本。XはURL付きが1本0.2ドル）`)
    }
  }
  return errors
}
