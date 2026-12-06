// サイト全体の設定。公開前にここだけ書き換えればOK。
export const SITE = {
  name: 'binary2',
  // 公開URL。GitHub Pages ではワークフローの SITE_URL が優先される。独自ドメインを取ったら差し替え
  url: process.env.SITE_URL || 'https://binary2-1990.github.io/binary2-site',
  email: '', // 公開用の連絡先。空のあいだは「準備中」と表示（独自ドメイン＋Email Routing での転送推奨）
  // Formspree のフォームID（https://formspree.io/f/xxxxxxx の xxxxxxx）。入れるとサイト内フォームが有効になる
  formspreeId: 'xrpkgkan',
  // 外部のお問い合わせフォームURL（Googleフォームなど）。formspreeId が空のときのボタン先
  contactFormUrl: '',
  github: 'https://github.com/binary2-1990',
  // GA4 の測定ID（G-XXXXXXXXXX）。空なら計測タグを出さない。ワークフローの PUBLIC_GA_ID が優先
  gaId: process.env.PUBLIC_GA_ID || 'G-KYCBMDQWPR',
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

export const PROFILE = {
  roles: 'SE / データサイエンティスト / DXエンジニア',
  summary: [
    '理学修士（東京の大学院）を経て、SE・Web開発・データサイエンスなど幅広いIT分野を経験してきました。',
    'FileMaker の業務アプリから、Vue / Nuxt の Web サービス、Python のデータ分析、GAS・Tableau・LLM を使った DX 推進まで、上流の要件整理から実装・運用まで一人称でこなせるのが強みです。',
    '最近は Claude API を使った AI 機能の設計と、決済まで含めた小さな SaaS づくりに力を入れています。',
  ],
}

export const SKILLS = [
  { area: 'Web開発', items: ['Vue.js / Nuxt', 'TypeScript / Node.js', 'Next.js / React', 'Flutter'] },
  { area: 'AI・データ', items: ['Claude API / LLM', 'Python（データ分析）', 'Tableau', 'プロンプト・エージェント設計'] },
  { area: '業務・DX', items: ['FileMaker', 'Google Apps Script', '業務フローの整理', '要件定義'] },
  { area: 'クラウド・DB', items: ['AWS', 'Supabase / PostgreSQL', 'Stripe（決済）', 'Docker'] },
]

// 個人開発の実績（サービス欄以外）
export const PROJECTS = [
  {
    name: 'Water Search',
    kind: '個人開発・湧水／名水スポット検索サイト',
    body: '全国の湧水・名水百選・滝・渓谷などを、都道府県とカテゴリから探せるサイト。オープンデータを収集・整形して数千ページを自動生成し、SEOと計測まで一人で設計しました。Vue + Firebase から Flutter、さらに Next.js へと、目的に合わせて作り直しています。',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Python', 'GA4'],
  },
]

// サブパス配信（GitHub Pages の /binary2-site/ など）でもリンクが壊れないようにする
export const u = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path

// お問い合わせ先（フォーム → メール の順で使う。どちらも空なら null）
export const contactHref = () =>
  SITE.contactFormUrl || (SITE.email ? `mailto:${SITE.email}` : null)
