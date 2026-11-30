---
title: "foliofield 使用指南"
description: "从克隆到部署：如何用 foliofield 起自己的站点，以及日常写文章、加作品、改配置要动的几个文件。"
date: 2026-11-30
tags: ["foliofield", "Astro"]
locale: zh
translationKey: using-foliofield
draft: false
---

## 准备环境

- Node.js ≥ 22（`engines` 字段已声明）
- 包管理器随意，npm / pnpm 均可；仓库未锁 monorepo，装完即用

## 三步跑起来

```bash
git clone https://github.com/leanku/foliofield.git
cd foliofield
npm install && npm run dev
```

打开 `http://localhost:4321` 即是卷首。常用命令一览：

| 命令 | 作用 |
|:--|:--|
| `npm run dev` | 本地开发，热更新 |
| `npm run build` | 构建静态产物到 `dist/` |
| `npm run preview` | 本地预览构建产物 |
| `npm run check` | astro check 类型检查 |
| `npm test` | vitest 单测 |

## 写一篇文章

在 `src/content/blog/zh/` 下新建 Markdown 文件即可，frontmatter 如下：

```yaml
---
title: "文章标题"
description: "一句话摘要，会用于列表、RSS 与 SEO description"
date: 2026-11-30
updated: 2026-11-30   # 可选：修订日期，输出 dateModified
tags: ["标签"]
locale: zh
translationKey: my-post
draft: false
---
```

要点只有两个：

1. **双语配对靠 `translationKey`**。把英文版放进 `src/content/blog/en/`、`locale` 改为 `en`、`translationKey` 保持一致，两个页面就会互相指认（hreflang / og:locale 一起生效）。只写单语也完全可以，另一侧不建文件即可。
2. **`draft: true` 的文章全站不可见**：列表、RSS、sitemap、llms.txt 都不会收录。

正文就是普通 Markdown：代码块走 Shiki 双主题高亮，表格在移动端自动降级为横向滚动，无需操心排版。

## 添加作品

作品在 `src/content/projects/{zh,en}/`，frontmatter 在 `title` / `description` / `tags` 之外还有：

```yaml
featured: true    # 是否出现在首页「作品」栏
order: 1          # 展示排序，列表页与详情页前后篇都按此序
status: live      # live | building | planned | archived
website: "https://example.com"          # 可选：官网地址
github: "https://github.com/you/repo"   # 可选：源码地址
year: 2024        # 可选：上线年份
creator: "合作"  # 可选：创建者，不写则用 site.creator 的站点默认值
```

每个作品都会生成详情页（`/projects/<slug>/`）：册页题签开头，状态、技术、网址一行档案，正文与右侧「项目档案」栏并排，底部前后篇导航串起所有作品。

`status` 渲染成四档状态圆点：运行中是朱砂点带光晕，构建中是空心圆呼吸，规划中与已归档灰阶收敛——中文站显示中文文案，英文站显示 Live / Building 等。

## 改配置

绝大多数定制集中在一处 `src/config/site.ts`：

- `name` / `brand`：站名与标识，页面标题、JSON-LD、llms.txt 全部跟着变
- `url`：站点域名，RSS / sitemap / robots / llms.txt 的链接同源
- `avatar`、`socials`：头像与社交链接，首页联系区自动渲染
- `bio.zh` / `bio.en`：联系区的一段自述，支持内联链接
- `creator.zh` / `creator.en`：项目详情页档案栏「创建者」的站点默认值，单个项目可在 frontmatter 用 `creator` 覆盖
- `ogImage`：全站默认分享图（1200×630），替换 `public/images/og-default.png` 即可换图
- `email` / `location` / `role`：联系区与档案信息

再往深一层是 `astro.config.mjs`（域名与 Shiki 配置）和 `src/layouts/InkShell.astro`（墨色体系的设计令牌：`--paper`、`--ink`、`--cinnabar` 等，改几行就是另一套气质）。

## 部署

`npm run build` 产物是纯静态 `dist/` 目录，任意静态托管都可以：Cloudflare Pages、Vercel、Netlify、Nginx 均可，没有服务器端依赖。

上线后核对三件事：`/sitemap-index.xml` 可访问、`robots.txt` 里的 Sitemap 指向新域名、Search Console 提交一次 sitemap。`llms.txt` 与 RSS 会随构建自动更新，无需手工维护。
