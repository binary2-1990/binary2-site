// キューの検査（PRで自動実行）。node scripts/promo/check.mjs
import { loadConfig, loadQueue, validate } from './lib.mjs'

const config = loadConfig()
const posts = loadQueue()
const errors = validate(config, posts)
if (errors.length) {
  console.error(`投稿キューに${errors.length}件の問題があります:`)
  for (const e of errors) console.error(`- ${e}`)
  process.exit(1)
}
console.log(`OK: ${posts.length}件の投稿を確認しました`)
