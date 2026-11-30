# 内容

文章放在 `src/content/blog/<locale>/`，项目放在 `src/content/projects/<locale>/`。同一篇内容的各语言版本使用相同文件名，并以 `translationKey` 关联。

项目的 `status` 必须是 `live`（已上线）、`building`（构建中）、`planned`（计划中）或 `archived`（已归档）。`github` 与 `website` 为可选字段，但填写时必须是合法 URL。

`src/content.config.ts` 中的 schema 是唯一事实源。发布前运行 `npm run check` 校验全部内容条目。

注意：内容文件名中的点号会被 Astro 路由清洗（如 `llms.txt.md` 的实际链接是 `/blog/llmstxt/`），站内链接一律使用 `src/lib/content.ts` 的 `entrySlug` 生成，保持与路由一致。
