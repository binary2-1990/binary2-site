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

## 公開
### いま：GitHub Pages（自動）
`main` に push すると `.github/workflows/deploy.yml` がビルドして https://binary2-1990.github.io/binary2-site/ に公開します。

### 独自ドメインを付けるとき
- GitHub Pages のまま：Settings → Pages → Custom domain にドメインを入れ、workflow の `SITE_URL` をそのドメイン、`BASE_PATH` を `/` に変更
- Cloudflare Pages に移す：Workers & Pages → Create → Pages → Connect to Git でこのリポジトリを選び、Framework preset は Astro（`npm run build` / `dist`）。環境変数は不要
- 連絡先メールは Cloudflare Email Routing で `contact@<ドメイン>` → 個人のGmail に転送し、`src/site.ts` の `email` に入れる（個人アドレスを公開しない）
