# Foliofield

[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-D4F36A?logo=opensourceinitiative&logoColor=111)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/leanku/foliofield?style=flat&logo=github)](https://github.com/leanku/foliofield/stargazers)

An open-source personal-site starter for developers who write, build, and share work in public. Foliofield is static by default, content-driven, bilingual, and designed to stay fast without a framework runtime.

[简体中文](README.zh-CN.md)

## Why Foliofield

- Astro static generation with TypeScript and native CSS
- Markdown collections for posts and projects, validated at build time
- Chinese and English routes: `/` and `/en/`
- Dark, light, and system-aware theme behavior
- "Ink on paper" visual language: ink-wash landscape scenes with a stardust-gathering intro, and a matching shell for all subpages
- Three.js particle field that pauses off-screen and respects reduced motion
- RSS feed, sitemap, robots.txt, llms.txt for AI agents, responsive layout, ink-styled 404 page, and GitHub Actions CI
- No backend, database, SPA runtime, or CSS framework

## Quick start

Requires Node.js 22.23.4 or newer.

```sh
git clone git@github.com:leanku/foliofield.git
cd foliofield
npm install
npm run dev
```

Open `http://localhost:4321`. Fork the repository before using Foliofield for your own site.

## Make it yours

| What to change | Location |
| --- | --- |
| Name, role, avatar, social links, bio | `src/config/site.ts` |
| Production domain (feeds, sitemap, robots, llms.txt) | `site` in `astro.config.mjs` |
| Ink-page colors & typography | `src/layouts/InkShell.astro` (subpages) · `src/components/ink/InkHome.astro` (homepage) |
| Legacy page tokens | `src/styles/global.css` |
| Content validation rules | `src/content.config.ts` |
| Chinese posts and projects | `src/content/{blog,projects}/zh/` |
| English posts and projects | `src/content/{blog,projects}/en/` |
| Homepage & subpage shell | `src/components/ink/` · `src/layouts/` |

Projects support `live`, `building`, `planned`, and `archived` states, so unfinished work is never presented as a launched product.

More detail: [customization](docs/customization.md), [content](docs/content.md), [theming](docs/theming.md), and [deployment](docs/deployment.md).

### Add a post

```md
---
title: "Optimizing deep MySQL pagination"
description: "Understanding deep LIMIT pagination and practical alternatives."
date: 2026-09-09
tags: ["MySQL", "Database"]
locale: en
translationKey: mysql-pagination
draft: false
---

Write here.
```

Use the same `translationKey` for translations of the same entry. See the existing content for project frontmatter examples.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run check` | Run Astro and TypeScript checks |
| `npm test` | Run unit tests |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview` | Preview the production build locally |

## Deploy

Foliofield builds to static files and can be deployed to GitHub Pages, Cloudflare Pages, or any static host.

For GitHub Pages, configure the repository workflow to run `npm ci && npm run build` and publish `dist/`. For Cloudflare Pages, use `npm run build` as the build command and `dist` as the output directory. Set the final site URL in `astro.config.mjs` before deployment — canonical URLs, RSS, sitemap, llms.txt, and robots.txt are all derived from it.

## Contributing

Issues and pull requests are welcome. Keep contributions focused, include tests when behavior changes, and use concise [Conventional Commits](https://www.conventionalcommits.org/) messages such as `feat: add project filters` or `fix: preserve theme on navigation`.

If Foliofield helps you publish your work, [star the repository](https://github.com/leanku/foliofield). It makes the template easier for other developers to find.

## Reference

The design direction is informed by [overtrue/blog](https://github.com/overtrue/blog) and [overtrue.me](https://overtrue.me/). Foliofield is an independent implementation: it does not copy their source code, branding, content, or assets.

Notable changes per release are documented in the [CHANGELOG](CHANGELOG.md).

## License

Foliofield is released under the [MIT License](LICENSE).
