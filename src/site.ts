// サイト全体の設定。公開前にここだけ書き換えればOK。
export const SITE = {
  name: 'binary2',
  // 公開URL。GitHub Pages ではワークフローの SITE_URL が優先される。独自ドメインを取ったら差し替え
  url: process.env.SITE_URL || 'https://binary2-1990.github.io/binary2-site',
  email: '', // 公開用の連絡先。空のあいだは「準備中」と表示（独自ドメイン＋Email Routing での転送推奨）
  github: 'https://github.com/binary2-1990',
  description:
    'binary2は、AIとWebで小さな業務課題を解くサービスをつくる個人の開発スタジオです。',
}

export const SERVICES = [
  {
    name: 'Yoru Menu',
    tagline: '夜のお店向け 多言語メニュー＆料金ページ',
    body: '料金表の写真をアップするだけで、AIがセット料金・延長・指名料・TAXまで読み取り、英語・中国語（繁体／簡体）・韓国語・タイ語の料金ページとお会計シミュレーター、QR付き卓上POPを自動生成します。',
    price: '月額1,980円（税込）・14日間無料',
    tags: ['Nuxt 4', 'TypeScript', 'PostgreSQL', 'Claude API', 'Stripe'],
    image: '/works/yoru-menu.webp',
    url: '', // 公開URLが決まったら入れる（空ならボタン非表示）
    status: '近日公開',
  },
  {
    name: '入札アラートAI',
    tagline: '国・自治体の入札案件をAIが選んで毎朝メール',
    body: '官公需情報ポータルから新着の入札案件を毎朝取得し、AIが会社プロフィールとの適合度を0〜100で採点。有望な案件は公告・仕様書PDFまで読んで要約し、1通のメールにまとめて届けます。',
    price: '月額2,980円（税込）・14日間無料',
    tags: ['Nuxt 4', 'TypeScript', 'PostgreSQL', 'Claude API', 'Stripe'],
    image: '/works/nyusatsu-alert.webp',
    url: '',
    status: '近日公開',
  },
]

export const WORKS = [
  {
    name: '夜レジ',
    kind: 'ナイトワーク向けクラウドPOS／店舗管理SaaS（共同開発）',
    body: 'キャバクラ・ガールズバー・スナックなど向けのクラウドPOS。技術戦略とAI機能の設計を担当し、店舗オーナーが自然言語で売上やキャストの数字を聞けるAIチャット（Tool Use で既存APIを呼び出す構成）の設計を担当しています。',
    role: '技術戦略・AI機能設計',
    tags: ['Vue.js', 'TypeScript', 'Node.js', 'AWS', 'Claude API'],
    url: 'https://yoruno.jp/reji/',
  },
]

export const SKILLS = [
  { area: 'フロントエンド', items: ['Vue.js / Nuxt', 'TypeScript', 'レスポンシブUI'] },
  { area: 'バックエンド', items: ['Node.js', 'PostgreSQL / Prisma', 'REST API設計'] },
  { area: 'AI', items: ['Claude API', 'Tool Use / エージェント設計', 'システムプロンプト設計', 'PDF・画像の読み取り'] },
  { area: 'インフラ・決済', items: ['AWS', 'Render / Cloudflare', 'Stripe Billing', 'Docker'] },
]

// サブパス配信（GitHub Pages の /binary2-site/ など）でもリンクが壊れないようにする
export const u = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path
