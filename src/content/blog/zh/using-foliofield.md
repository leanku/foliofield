---
title: "foliofield 使用指南"
description: "从克隆到部署：如何用 foliofield 起自己的站点，以及日常写文章、加作品、改配置要动的几个文件。"
date: 2026-11-30
updated: 2026-12-01
tags: ["foliofield", "Astro"]
image: "/images/og-default.png"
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
image: "/images/cover.png"   # 可选：自定义分享图，不写则用全站默认图
tags: ["标签"]
locale: zh
translationKey: my-post
draft: false
---
```

要点只有三个：

1. **双语配对靠 `translationKey`**。把英文版放进 `src/content/blog/en/`、`locale` 改为 `en`、`translationKey` 保持一致，两个页面就会互相指认（hreflang / og:locale 一起生效）。只写单语也完全可以，另一侧不建文件即可。
2. **`draft: true` 的文章全站不可见**：列表、RSS、sitemap、llms.txt 都不会收录。
3. **想让分享卡片有自己的脸**，frontmatter 写 `image`（相对路径或完整 URL 都行），og:image / twitter:image 会跟着换；作品详情页的封面区也会渲染这张图（不写则用字形水印）。不写则回退 `site.ogImage`。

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
image: "/images/cover.png"   # 可选：自定义分享图 + 详情页封面，不写则分享用全站默认图、封面用字形水印
detail: true      # 可选：是否生成详情页（默认 true）；false 时不生成详情页，卡片链接回退 website || github
```

每个作品都会生成详情页（`/projects/<slug>/`）：册页题签开头，状态、技术、网址一行档案，正文与右侧「项目档案」栏并排，底部前后篇导航串起所有作品。不想要详情页的纯外站作品，写 `detail: false` 即可——详情页不再生成，列表与首页的链接自动指向官网或 GitHub，前后篇导航与 sitemap 也会跳过它。

`status` 渲染成四档状态圆点：运行中是朱砂点带光晕，构建中是空心圆呼吸，规划中与已归档灰阶收敛——中文站显示中文文案，英文站显示 Live / Building 等。

## 改配置

绝大多数定制集中在一处 `src/config/site.ts`：

- `name` / `brand`：站名与标识，页面标题、JSON-LD、llms.txt 全部跟着变；页脚品牌与年份由共享组件 `SiteFooter.astro` 输出，同样只认这里
- `url`：站点域名，RSS / sitemap / robots / llms.txt 的链接同源
- `avatar`、`socials`：头像与社交链接，首页联系区自动渲染，社交链接同时进入 JSON-LD 的 `sameAs`
- `bio.zh` / `bio.en`：联系区的一段自述，支持内联链接
- `intro.zh` / `intro.en`：About 简介句，首页 about 区、联系页侧栏与 SEO description 共用，改一处全站同步；支持 `\n` 换行，SEO 输出会自动把换行归一为空格
- `facts`：首页与联系页的事实三联（坐标 / 在做 / 开放）标签与文案；「在做」自动取当前 `status: building` 的项目名，取不到回退 `fallback`
- `home.works` / `home.notes`：首页「作品」「文字」两章各展示最新几条（默认各 3），改数字即可增减
- `creator.zh` / `creator.en`：项目详情页档案栏「创建者」的站点默认值，单个项目可在 frontmatter 用 `creator` 覆盖
- `ogImage`：全站默认分享图（1200×630），替换 `public/images/og-default.png` 即可换图
- `email` / `location` / `role`：联系区与档案信息，也进入 JSON-LD 的 Person 节点

子页标题的「· 站名」后缀由 `InkShell.astro` 统一拼接，页面只传标题本体——换品牌仍然只动 `site.ts`。

再往深一层是 `astro.config.mjs`（域名与 Shiki 配置）和 `src/layouts/InkShell.astro`（墨色体系的设计令牌：`--paper`、`--ink`、`--cinnabar` 等，改几行就是另一套气质）。

## SEO 与结构化数据

SEO 开箱即用，不用装任何插件，由统一的 `SEOHead` 组件输出：

- **基础件**：每页都有 canonical、hreflang 三连（zh-CN / en / x-default）、Open Graph 与 Twitter Card。
- **JSON-LD 结构化数据**：全站单一 `@graph`，节点用 `@id` 互相引用——首页是 `ProfilePage`（实体指向 `Person`），列表页是 `CollectionPage + ItemList`，文章是 `BlogPosting`，文章与作品详情页带 `BreadcrumbList` 面包屑。`Person` 节点自动取 `site.ts` 里的职位、坐标、邮箱与社交主页。
- **sitemap 双语 alternate**：构建时每条 URL 内输出 zh-CN / en-US 的 `xhtml:link`，多语言页面在搜索结果里更容易被正确指认。
- **分享图**：全站默认一张，文章与作品可在 frontmatter 用 `image` 单独指定（见上文）。

上线前可以把首页与任意一篇文章的地址贴进 [Rich Results Test](https://search.google.com/test/rich-results) 验一遍结构化数据。

## 部署

`npm run build` 产物是纯静态 `dist/` 目录，任意静态托管都可以：Cloudflare Pages、Vercel、Netlify、Nginx 均可，没有服务器端依赖。

上线后核对三件事：`/sitemap-index.xml` 可访问、`robots.txt` 里的 Sitemap 指向新域名、Search Console 提交一次 sitemap。`llms.txt` 与 RSS 会随构建自动更新，无需手工维护。
