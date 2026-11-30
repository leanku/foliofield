---
title: "llms.txt ，让 AI 更容易理解你的网站"
description: "llms.txt 是面向大语言模型和 AI Agent 的站点说明文件，通常放在网站根目录，地址是 /llms.txt。"
date: 2026-09-01
tags: ["llms.txt", "GEO"]
locale: zh
translationKey: llms.txt
draft: false
---

## 介绍

`llms.txt` 是面向大语言模型和 AI Agent 的站点说明文件，通常放在网站根目录，地址是 `/llms.txt`。文件本身使用 Markdown，包含站点名称、简短介绍，以及分组后的内容链接。

它的价值不是让 AI “收录整个网站”，而是减少理解成本：Agent 可以先读这份导览，判断哪些页面与当前任务有关，再按需访问。当前 v2 提案也允许把文件放在子目录，例如 `/docs/llms.txt`，用来描述该目录下的内容。

提案建议链接指向干净的 Markdown 页面；如果没有单独的 Markdown 版本，先提供一份清晰的 HTML 内容索引也有意义。是否需要采用，取决于你的内容是否会被 Agent 频繁查阅，而不是看它是不是新的“SEO 技巧”。

## 作用、与 robots.txt、sitemap.xml 的区别

这三个文件可以同时存在，但解决的问题不同。

| 文件 | 主要读者 | 作用 | 不能替代什么 |
|:--|:--|:--|:--|
| `llms.txt` | 大语言模型、AI Agent | 提供站点背景、阅读建议和精选内容入口 | 不控制抓取，也不保证模型一定读取 |
| `robots.txt` | 网络爬虫 | 告诉爬虫哪些路径允许或禁止访问 | 不提供内容摘要；`Disallow` 也不等于禁止索引 |
| `sitemap.xml` | 搜索引擎等爬虫 | 帮助发现 URL，并提供更新日期、语言版本等元数据 | 不是给模型准备的精选导览，也不保证被抓取或索引 |

可以把它们理解成三种分工：`robots.txt` 管访问规则，`sitemap.xml` 管 URL 发现，`llms.txt` 管内容导读。

例如，你可以在 `robots.txt` 中禁止抓取某个测试目录，同时在 `llms.txt` 中只列出正式文档和关键文章。前者是权限边界，后者是阅读顺序，两者并不冲突。

## 如何生成 llms.txt

### 简单站点：手写静态文件

如果网站只有几篇内容，可以直接在网站根目录创建，比如 `public/llms.txt`。构建后即可通过 `/llms.txt` 访问。

缺点是链接需要手工维护。文章增加、删除或修改标题时，文件不会自动跟着变化。

### 内容频繁更新：构建时生成

内容较多时，更稳妥的做法是把 `llms.txt` 当成一种构建产物。静态站生成器、CMS 或文档平台都可以在发布时遍历内容，再套用统一模板。

### 如何在 Astro 中创建 llms.txt？

Astro 有两条路：放静态文件，或在构建时生成。

内容不多时，直接把 `llms.txt` 放进 `public/` 目录即可，Astro 构建时会原样复制到产物根部，也就是前文的手写方案。

内容较多时，推荐用 Astro 的文件端点（File Endpoint）在构建时生成：创建 `src/pages/llms.txt.ts`，导出一个 `GET` 函数，遍历内容集合后返回纯文本响应。

```ts
// src/pages/llms.txt.ts
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
	const posts = (await getCollection('blog', ({ data }) => !data.draft))
		.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

	const lines = [
		'# 站点名称',
		'',
		'> 一句话介绍这个站点的内容与用途。',
		'',
		'## 博客',
		'',
		...posts.map((post) => {
			// 与 Astro 路由的 slug 清洗保持一致，见下文要点
			const slug = post.id.split('/').at(-1)!.replace(/[^\w-]/g, '');
			return `- [${post.data.title}](https://example.com/blog/${slug}/)：${post.data.description}`;
		}),
	];

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
```

几个要点：

1. **静态输出会被预渲染**。默认 static 模式下，这个端点在构建时执行一次，产物是 `dist/llms.txt` 纯文本文件，运行期不需要服务器参与，和 `rss.xml.ts` 是同一套机制。
2. **Content-Type 用 `text/plain; charset=utf-8`**。llms.txt 本质是一份 Markdown 纯文本，浏览器和 Agent 都按文本处理。
3. **链接 slug 要与路由一致**。Astro 会清洗路由参数中的特殊字符：文件名 `llms.txt.md` 的文章，实际链接是 `/blog/llmstxt/` 而不是 `/blog/llms.txt/`。生成链接时用同样的清洗规则（去掉 `[^\w-]` 之外的字符），否则 Agent 按导览访问会拿到一批 404。
4. **结构对应提案格式**。H1 是站点名，紧跟一段 blockquote 简介，之后每个 `##` 小节是一组精选链接。多语言站点可以按语言分成「中文文档」「English Docs」两节；提案目前没有规定语言变体的命名，简单起见先提供主要语言即可。

构建完成后验证一下：

```sh
curl https://your-site.com/llms.txt
```

## 参考资料

- [llms.txt v2 提案](https://llmstxt.org/)：文件格式、分组方式与使用边界
- [Hugo：配置输出格式](https://gohugo.io/configuration/output-formats/)：`baseName`、`mediaType`、`isPlainText` 与模板选择
- [Google：robots.txt 规则](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)：抓取权限与索引控制的区别
- [Google：什么是 Sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)：Sitemap 的用途与限制
