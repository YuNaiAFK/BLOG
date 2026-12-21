// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cloudflare Pages 專案現有配置：構建命令 `npm run build`，輸出目錄 `public`。
// 因此這裡把構建產物放在 public/，把靜態資源源目錄改為 static/。
export default defineConfig({
  site: 'https://dhqz.edu.eu.org',
  outDir: './public',
  publicDir: './static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
