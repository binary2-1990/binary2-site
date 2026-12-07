# binary2-site

屋号 binary2 のポートフォリオ兼運営者サイト（Astro の静的サイト）。

## 開発
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に出力
```

## 書き換える場所
- `src/site.ts` … ドメイン・連絡先メール・サービス/実績/スキルの文面。サービスの公開URLが決まったら `url` を入れると「サービスサイトへ」ボタンが出ます
- `public/works/` … サービスの画面画像

## アクセス解析（GA4）
1. [Google アナリティクス](https://analytics.google.com/) でプロパティとウェブストリームを作り、測定ID（`G-XXXXXXXXXX`）を控える
2. このリポジトリの Settings → Secrets and variables → Actions → **Variables** に `PUBLIC_GA_ID` として登録し、Actions から再デプロイ
3. 送っているイベント（GA4 の「レポート → エンゲージメント → イベント」で見られる。ラベル別に見るには「管理 → カスタム定義」で `label` をイベントスコープのディメンションに登録）
   - `service_click`：サービスの画像・ボタンのクリック（label＝サービス名）
   - `cta_click`：問い合わせ・相談などのボタン（label＝ボタンの場所）
   - `section_view`：各セクションが半分以上表示された（label＝セクションID）
   - `faq_open`：よくある質問の開閉（label＝質問文）
   - `outbound_click`：外部リンク
   計測したい要素を増やすときは `data-track="イベント名" data-label="ラベル"` を付けるだけ

## 公開
### いま：GitHub Pages（自動）
`main` に push すると `.github/workflows/deploy.yml` がビルドして https://sub-work-1990.github.io/binary2-site/ に公開します。

### 独自ドメインを付けるとき
- GitHub Pages のまま：Settings → Pages → Custom domain にドメインを入れ、workflow の `SITE_URL` をそのドメイン、`BASE_PATH` を `/` に変更
- Cloudflare Pages に移す：Workers & Pages → Create → Pages → Connect to Git でこのリポジトリを選び、Framework preset は Astro（`npm run build` / `dist`）。環境変数は不要
- 連絡先メールは Cloudflare Email Routing で `contact@<ドメイン>` → 個人のGmail に転送し、`src/site.ts` の `email` に入れる（個人アドレスを公開しない）
