import { defineConfig } from 'astro/config'

// GitHub Pages（https://sub-work-1990.github.io/binary2-site/）では BASE_PATH=/binary2-site
// 独自ドメインや Cloudflare Pages ではどちらも未設定でOK
export default defineConfig({
  site: process.env.SITE_URL || 'https://sub-work-1990.github.io',
  base: process.env.BASE_PATH || '/',
})
