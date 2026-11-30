# Foliofield

[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![许可证：MIT](https://img.shields.io/badge/License-MIT-D4F36A?logo=opensourceinitiative&logoColor=111)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/leanku/foliofield?style=flat&logo=github)](https://github.com/leanku/foliofield/stargazers)

面向开发者的开源个人主页模板，适合展示项目、沉淀写作并持续公开构建。Foliofield 默认静态生成、内容驱动、支持中英文，并且不依赖前端运行时框架。

[English](README.md)

## 特性

- Astro 静态生成、TypeScript 与原生 CSS
- 项目和文章使用 Markdown Content Collections，在构建时校验格式
- 中英文路由：中文为 `/`，英文为 `/en/`
- 支持深色、浅色和跟随系统主题
- 「山水墨韵」视觉语言：水墨山水场景、星尘聚拢入场，全部子页共用同一墨系壳层
- Three.js 粒子场景；离开视区会暂停，并遵循“减少动态效果”偏好
- 内置 RSS、sitemap、robots.txt、面向 AI Agent 的 llms.txt、响应式布局、墨系 404 页和 GitHub Actions CI
- 不需要后端、数据库、SPA 运行时或 CSS 框架

## 快速开始

需要 Node.js 22.23.4 或更新版本。

```sh
git clone git@github.com:leanku/foliofield.git
cd foliofield
npm install
npm run dev
```

打开 `http://localhost:4321`。将 Foliofield 用于自己的站点前，请先 Fork 本仓库。

## 自定义

| 要修改的内容 | 文件位置 |
| --- | --- |
| 名称、身份、头像、社交链接、自述 | `src/config/site.ts` |
| 生产域名（订阅、sitemap、robots、llms.txt） | `astro.config.mjs` 的 `site` |
| 墨系页面颜色与字体 | `src/layouts/InkShell.astro`（子页）· `src/components/ink/InkHome.astro`（首页） |
| 旧版页面令牌 | `src/styles/global.css` |
| 内容校验规则 | `src/content.config.ts` |
| 中文文章和项目 | `src/content/{blog,projects}/zh/` |
| 英文文章和项目 | `src/content/{blog,projects}/en/` |
| 首页与子页壳层 | `src/components/ink/` · `src/layouts/` |

项目支持 `live`、`building`、`planned`、`archived` 四种状态，未完成项目不会被伪装成已上线产品。

更多说明：[自定义](docs/customization.md)、[内容](docs/content.md)、[主题](docs/theming.md) 与 [部署](docs/deployment.md)。

### 添加文章

```md
---
title: "MySQL 深分页优化"
description: "理解 LIMIT 深分页问题及其优化方式。"
date: 2026-09-09
tags: ["MySQL", "Database"]
locale: zh
translationKey: mysql-pagination
draft: false
---

正文从这里开始。
```

同一篇内容的不同语言版本应使用相同的 `translationKey`。项目的 Frontmatter 请参考现有示例。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动本地开发服务器 |
| `npm run check` | 执行 Astro 与 TypeScript 检查 |
| `npm test` | 执行单元测试 |
| `npm run build` | 构建生产文件到 `dist/` |
| `npm run preview` | 本地预览生产构建 |

## 部署

Foliofield 构建为静态文件，可部署至 GitHub Pages、Cloudflare Pages 或任意静态托管服务。

GitHub Pages 的工作流应执行 `npm ci && npm run build`，并发布 `dist/`；Cloudflare Pages 使用 `npm run build` 作为构建命令、`dist` 作为输出目录。部署前请在 `astro.config.mjs` 更新最终站点 URL——canonical URL、RSS、sitemap、llms.txt 和 robots.txt 均由此值派生。

## 参与贡献

欢迎提交 Issue 与 Pull Request。请保持改动聚焦，行为变化时补充测试，并使用简短的 [Conventional Commits](https://www.conventionalcommits.org/) 提交信息，例如 `feat: add project filters` 或 `fix: preserve theme on navigation`。

如果 Foliofield 帮助你发布了作品，欢迎给[仓库 Star](https://github.com/leanku/foliofield)，让更多开发者发现它。

## 设计参考

视觉方向参考 [overtrue/blog](https://github.com/overtrue/blog) 与 [overtrue.me](https://overtrue.me/)。Foliofield 为独立实现，未复制其源码、品牌、内容或素材。

各版本的重要变更记录在 [CHANGELOG](CHANGELOG.md)。

## 许可证

Foliofield 使用 [MIT License](LICENSE) 开源。
