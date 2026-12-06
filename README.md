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

## 公開（Cloudflare Pages）
1. Cloudflare ダッシュボード → Workers & Pages → Create → Pages → Connect to Git でこのリポジトリを選ぶ
2. Framework preset: Astro（Build command `npm run build`、Output `dist`）
3. 独自ドメインを Custom domains に追加し、`src/site.ts` の `url` / `email` を差し替え
4. 連絡先メールは Cloudflare Email Routing で `contact@<ドメイン>` → 個人のGmail へ転送（無料、個人アドレスを公開しない）
