# 白子的部落格

白子的個人部落格：記錄手機刷機、ROM 折騰、維修經驗，以及一些技術話題和二次元分享。

線上地址：<https://dhqz.edu.eu.org>

網站介面與文章語言：繁體中文（台灣，`zh-TW`）。

## 技術棧

- [Astro](https://astro.build) 7 —— 純靜態輸出，沒有前端 UI 框架執行時
- TypeScript + Astro Content Collections（Markdown 文章與頁面）
- Shiki 構建時程式碼高亮
- `@astrojs/rss`、`@astrojs/sitemap`
- 自研主題：淺色 / 深色切換、響應式佈局、文章目錄、程式碼複製、無需後端的全文搜尋
- Cloudflare Pages 自動部署（`main` 分支推送即構建）

## 快速開始

需要 Node.js `>= 22.23.4`（倉庫裡的 `.node-version` 為 `24`，Cloudflare Pages 也會讀取它）。

```bash
npm install
npm run dev       # 本地開發：http://localhost:4321
npm run build     # 構建到 public/
npm run preview   # 預覽構建產物
```

> `public/` 是構建輸出目錄（已 gitignore），靜態資源源目錄是 `static/`。
> 這樣配置是為了沿用 Cloudflare Pages 專案現有的「構建命令 `npm run build`、輸出目錄 `public`」設定，無需改動部署面板。

## 目錄結構

```text
├─ astro.config.mjs          # site、outDir=public、publicDir=static、sitemap、Shiki
├─ src/
│  ├─ content.config.ts      # 內容集合的 front matter 校驗（zod）
│  ├─ content/
│  │  ├─ blog/               # 文章（Markdown）
│  │  └─ pages/about.md      # 關於頁
│  ├─ components/            # Header / Footer / PostRow / Toc / ThemeToggle
│  ├─ layouts/BaseLayout.astro   # HTML 骨架、SEO、主題初始化、程式碼複製
│  ├─ lib/posts.ts           # 排序、日期、閱讀時間、標籤統計
│  ├─ pages/
│  │  ├─ index.astro         # 首頁
│  │  ├─ archives.astro      # /archives/ 文章歸檔
│  │  ├─ posts/[id].astro    # /posts/<slug>/ 文章頁
│  │  ├─ tags/index.astro    # /tags/ 標籤總覽
│  │  ├─ tags/[tag].astro    # /tags/<tag>/ 標籤文章列表
│  │  ├─ about.astro         # /about/
│  │  ├─ search.astro        # /search/ 搜尋頁（客戶端指令碼）
│  │  ├─ search-index.json.ts# 構建時生成 /search-index.json
│  │  ├─ rss.xml.ts          # /rss.xml
│  │  └─ 404.astro           # /404.html
│  ├─ data/site.ts           # 站點標題、描述、作者、GitHub 等
│  └─ styles/global.css      # 設計變數與全部樣式
├─ static/                   # 原樣複製到輸出目錄：favicon、og.png、images、_redirects、_headers、robots.txt
└─ public/                   # 構建產物（已忽略）
```

## 寫文章

在 `src/content/blog/` 下新建 `my-post.md`，檔名就是 slug，文章地址為 `/posts/my-post/`。

```yaml
---
title: 文章標題
date: "2026-01-01"          # 只要日期；或帶時區的完整時間，如 "2026-10-19T19:53:50+08:00"
# updated: "2026-10-31T01:45:22+08:00"   # 可選，文章頁會顯示「更新於」
description: 一句話摘要，會顯示在卡片、搜尋結果和 SEO 元資訊裡。
tags:
  - 標籤一
  - 標籤二
draft: false
---

正文使用 Markdown。需要目錄的話，用 `##` / `###` 寫小節標題即可。
```

- `description` 必填；`tags` 可省略；`draft: true` 的文章不會生成頁面。
- 圖片放在 `static/images/`，正文裡用 `/images/xxx.png` 引用。
- 純日期按 UTC 零點解析、按 `Asia/Shanghai` 顯示為 `YYYY-MM-DD`；帶時區的時間戳（如 `+08:00`）會額外顯示到分鐘（`YYYY-MM-DD HH:mm`），並可用 `updated` 標註更新時間。
- 新增/修改標籤不需要額外配置，標籤頁與搜尋索引會在 `npm run build` 時自動生成。

## 路由一覽

| 路徑 | 說明 |
| --- | --- |
| `/` | 首頁：Hero、最近更新、標籤雲 |
| `/archives/` | 按年份分組的全部文章 |
| `/posts/<slug>/` | 文章頁（目錄、閱讀時間、上一篇 / 下一篇、程式碼複製） |
| `/tags/`、`/tags/<tag>/` | 標籤總覽與標籤文章列表 |
| `/search/`、`/search-index.json` | 搜尋頁與構建時生成的搜尋索引（來源：`src/pages/search-index.json.ts`） |
| `/about/` | 關於頁（`src/content/pages/about.md`） |
| `/rss.xml`、`/sitemap-index.xml`、`/robots.txt` | 訂閱、站點地圖與爬蟲規則 |
| `/404.html` | 自定義 404（`noindex`） |

## 部署

Cloudflare Pages 專案：`shiroko9008-blog`，自定義域名 `dhqz.edu.eu.org`。

- Production branch：`main`
- Build command：`npm run build`
- Output directory：`public`
- Node 版本：倉庫根目錄的 `.node-version`

把改動推到 `main` 即會自動構建上線。本地可先 `npm run build` 確認無報錯。

`static/_redirects` 裡保留了舊 Hexo 時代的文章永久連結（中文 / 空格 / `[搬運]` 的百分號編碼形式）到新 `/posts/<slug>/` 地址的 301 跳轉，以及舊 `/categories/*` 到 `/tags/` 的跳轉。這些規則只在 Cloudflare Pages 上生效。

## 從 Hexo 遷移的說明

- 舊 Hexo 配置、VSC4T 主題、scaffolds 與 `source/` 已移除，完整歷史仍可在 git 中找到。
- 5 篇文章從 `source/_posts/` 遷入 `src/content/blog/`，正文內容保持不變；只做了三處格式調整：去掉與標題重複的正文 H1，把部分原有小節標題標記為 `##` 以便生成目錄，並補充了 `description` 摘要。
- 關於頁從 `source/about/index.md` 遷入 `src/content/pages/about.md`；圖片 `source/images/1.png` 遷入 `static/images/1.png`。
- 舊的「刷機教程 / 一加 / 紅米 / 聯想」層級分類不再保留，統一使用標籤（一加Ace3、紅米K40、聯想拯救者Y700、TWRP、Magisk、Root、GSI、PixelOS、第三方ROM、Bootloader解鎖）。
- 舊的 `/tags/...` 地址與 `/search/`、`/about/`、`/archives/` 保持不變；文章永久連結改為英文 slug。
