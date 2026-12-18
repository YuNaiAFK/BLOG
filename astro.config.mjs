// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cloudflare Pages 项目现有配置：构建命令 `npm run build`，输出目录 `public`。
// 因此这里把构建产物放在 public/，把静态资源源目录改为 static/。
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
