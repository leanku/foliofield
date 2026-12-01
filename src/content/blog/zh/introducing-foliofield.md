---
title: "foliofield：把个人站做成一卷能读的书"
description: "foliofield 就是这个站点本身——一个以墨与宣纸为底色的开源 Astro 博客模板：中英双语、纯静态，为人和 AI 准备了同等的阅读入口。"
date: 2026-11-01
tags: ["foliofield", "Astro"]
locale: zh
translationKey: introducing-foliofield
draft: false
---

## foliofield 是什么

`foliofield` 是你现在看到的这个网站，同时也是一个开源的博客模板：**folio** 是纸页，**field** 是田野——收纳做过的作品、写下的文字，以及还在进行中的实验。

它想回答一个问题：个人站点能不能不做成「后台 + 卡片列表」，而做成一卷能读的书？于是这里没有仪表盘式的排版，只有卷首、目录、正文和卷末刊记；没有渐变横幅，只有宣纸的底色、墨的字、朱砂的一点红。

## 它准备了什么

- **中英双语**：`src/content/blog` 与 `src/content/projects` 按 `zh/`、`en/` 目录组织，`translationKey` 把同一篇内容的中英版本配对，页面自动互指（hreflang 三连已内置）。
- **三档主题**：跟随系统 / 浅色 / 深色，图标即状态（半圆 / 太阳 / 月亮），切换带径向墨晕过渡，首帧脚本预置防闪色。
- **完整的机器阅读层**：`rss.xml`、`sitemap-index.xml`、`robots.txt`、`llms.txt` 四件套全部由构建生成，域名单一来源于 `astro.config.mjs`，换域名只改一处。
- **SEO 开箱即用**：canonical、Open Graph、Twitter Card 与 `WebSite` / `Person` / `BlogPosting` 结构化数据由统一的 `SEOHead` 组件输出，分享图自动带上。
- **动效克制**：首页字标聚拢与粒子墨场（WebGL，回退 Canvas 2D）、404 的星尘散尽，均尊重 `prefers-reduced-motion`。

## 技术选择

- **Astro 纯静态**：默认零客户端框架，交互只在首页墨场和主题切换处出现；`three.js` 仅在 WebGL 可用时加载，否则回退 2D Canvas。
- **内容集合 + 类型校验**：文章与作品的 frontmatter 由 zod schema 约束，写错字段构建即报错。
- **Shiki 双主题**：代码高亮同时输出浅色与深色两套变量，随主题无闪切换。
- **中文排版优先**：正文用宋体长行距，标题黑体紧字距，`--song`、`--mono` 等令牌集中在壳层变量里。

## 适合谁

想拥有一个「像书」的个人站、写中英双语内容、又不想背上框架负担的开发者。源码开源，拿来改样式令牌、删掉用不上的板块，半天就能上线自己的那一卷。

下一卷：[foliofield 使用指南](/blog/using-foliofield/)——从克隆到部署，以及日常写文章要动的那些文件。
