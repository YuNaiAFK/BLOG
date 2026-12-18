# 白子的博客

白子的个人博客：记录手机刷机、ROM 折腾、维修经验，以及一些技术话题和二次元分享。

线上地址：<https://dhqz.edu.eu.org>

## 技术栈

- [Astro](https://astro.build) 7 —— 纯静态输出，没有前端 UI 框架运行时
- TypeScript + Astro Content Collections（Markdown 文章与页面）
- Shiki 构建时代码高亮
- `@astrojs/rss`、`@astrojs/sitemap`
- 自研主题：浅色 / 深色切换、响应式布局、文章目录、代码复制、无需后端的全文搜索
- Cloudflare Pages 自动部署（`main` 分支推送即构建）

## 快速开始

需要 Node.js `>= 22.23.4`（仓库里的 `.node-version` 为 `24`，Cloudflare Pages 也会读取它）。

```bash
npm install
npm run dev       # 本地开发：http://localhost:4321
npm run build     # 构建到 public/
npm run preview   # 预览构建产物
```

> `public/` 是构建输出目录（已 gitignore），静态资源源目录是 `static/`。
> 这样配置是为了沿用 Cloudflare Pages 项目现有的「构建命令 `npm run build`、输出目录 `public`」设置，无需改动部署面板。

## 目录结构

```text
├─ astro.config.mjs          # site、outDir=public、publicDir=static、sitemap、Shiki
├─ src/
│  ├─ content.config.ts      # 内容集合的 front matter 校验（zod）
│  ├─ content/
│  │  ├─ blog/               # 文章（Markdown）
│  │  └─ pages/about.md      # 关于页
│  ├─ components/            # Header / Footer / PostRow / Toc / ThemeToggle
│  ├─ layouts/BaseLayout.astro   # HTML 骨架、SEO、主题初始化、代码复制
│  ├─ lib/posts.ts           # 排序、日期、阅读时间、标签统计
│  ├─ pages/
│  │  ├─ index.astro         # 首页
│  │  ├─ archives.astro      # /archives/ 文章归档
│  │  ├─ posts/[id].astro    # /posts/<slug>/ 文章页
│  │  ├─ tags/index.astro    # /tags/ 标签总览
│  │  ├─ tags/[tag].astro    # /tags/<tag>/ 标签文章列表
│  │  ├─ about.astro         # /about/
│  │  ├─ search.astro        # /search/ 搜索页（客户端脚本）
│  │  ├─ search-index.json.ts# 构建时生成 /search-index.json
│  │  ├─ rss.xml.ts          # /rss.xml
│  │  └─ 404.astro           # /404.html
│  ├─ data/site.ts           # 站点标题、描述、作者、GitHub 等
│  └─ styles/global.css      # 设计变量与全部样式
├─ static/                   # 原样复制到输出目录：favicon、og.png、images、_redirects、_headers、robots.txt
└─ public/                   # 构建产物（已忽略）
```

## 写文章

在 `src/content/blog/` 下新建 `my-post.md`，文件名就是 slug，文章地址为 `/posts/my-post/`。

```yaml
---
title: 文章标题
date: "2026-01-01"          # 只要日期；或带时区的完整时间，如 "2026-10-19T19:53:50+08:00"
# updated: "2026-10-31T01:45:22+08:00"   # 可选，文章页会显示「更新于」
description: 一句话摘要，会显示在卡片、搜索结果和 SEO 元信息里。
tags:
  - 标签一
  - 标签二
draft: false
---

正文使用 Markdown。需要目录的话，用 `##` / `###` 写小节标题即可。
```

- `description` 必填；`tags` 可省略；`draft: true` 的文章不会生成页面。
- 图片放在 `static/images/`，正文里用 `/images/xxx.png` 引用。
- 纯日期按 UTC 零点解析、按 `Asia/Shanghai` 显示为 `YYYY-MM-DD`；带时区的时间戳（如 `+08:00`）会额外显示到分钟（`YYYY-MM-DD HH:mm`），并可用 `updated` 标注更新时间。
- 新增/修改标签不需要额外配置，标签页与搜索索引会在 `npm run build` 时自动生成。

## 路由一览

| 路径 | 说明 |
| --- | --- |
| `/` | 首页：Hero、最近更新、标签云 |
| `/archives/` | 按年份分组的全部文章 |
| `/posts/<slug>/` | 文章页（目录、阅读时间、上一篇 / 下一篇、代码复制） |
| `/tags/`、`/tags/<tag>/` | 标签总览与标签文章列表 |
| `/search/`、`/search-index.json` | 搜索页与构建时生成的搜索索引（来源：`src/pages/search-index.json.ts`） |
| `/about/` | 关于页（`src/content/pages/about.md`） |
| `/rss.xml`、`/sitemap-index.xml`、`/robots.txt` | 订阅、站点地图与爬虫规则 |
| `/404.html` | 自定义 404（`noindex`） |

## 部署

Cloudflare Pages 项目：`shiroko9008-blog`，自定义域名 `dhqz.edu.eu.org`。

- Production branch：`main`
- Build command：`npm run build`
- Output directory：`public`
- Node 版本：仓库根目录的 `.node-version`

把改动推到 `main` 即会自动构建上线。本地可先 `npm run build` 确认无报错。

`static/_redirects` 里保留了旧 Hexo 时代的文章永久链接（中文 / 空格 / `[搬运]` 的百分号编码形式）到新 `/posts/<slug>/` 地址的 301 跳转，以及旧 `/categories/*` 到 `/tags/` 的跳转。这些规则只在 Cloudflare Pages 上生效。

## 从 Hexo 迁移的说明

- 旧 Hexo 配置、VSC4T 主题、scaffolds 与 `source/` 已移除，完整历史仍可在 git 中找到。
- 5 篇文章从 `source/_posts/` 迁入 `src/content/blog/`，正文内容保持不变；只做了三处格式调整：去掉与标题重复的正文 H1，把部分原有小节标题标记为 `##` 以便生成目录，并补充了 `description` 摘要。
- 关于页从 `source/about/index.md` 迁入 `src/content/pages/about.md`；图片 `source/images/1.png` 迁入 `static/images/1.png`。
- 旧的「刷机教程 / 一加 / 红米 / 联想」层级分类不再保留，统一使用标签（一加Ace3、红米K40、联想拯救者Y700、TWRP、Magisk、Root、GSI、PixelOS、第三方ROM、Bootloader解锁）。
- 旧的 `/tags/...` 地址与 `/search/`、`/about/`、`/archives/` 保持不变；文章永久链接改为英文 slug。
