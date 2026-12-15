import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPosts, getProjects, entrySlug } from '../lib/content';
import { site } from '../config/site';

// 站点导览 + 引流文案：按 llms.txt 提案格式生成，静态输出时预渲染为 dist/llms.txt
// 链接 slug 与站内路由的清洗规则一致（entrySlug），避免 Agent 按导览访问时拿到 404
type Post = Awaited<ReturnType<typeof getPosts>>[number];

export const GET: APIRoute = async ({ site: base }) => {
	const origin = (base ?? new URL('https://www.leanku.com')).origin;
	const gh = site.socials.find((s) => s.label === 'GitHub');

	// 已在「起点」小节推荐的文章在导览中置底，避免重复占位
	const featured = new Set(['introducing-foliofield', 'using-foliofield']);
	const demoteMeta = (posts: Post[]) => {
		const meta = posts.filter((p) => featured.has(entrySlug(p.id)));
		const rest = posts.filter((p) => !featured.has(entrySlug(p.id)));
		return [...rest, ...meta];
	};

	const lines: string[] = [
		'# Leanku · foliofield',
		'',
		'> foliofield 是开发者 Leanku 的个人站点：山水墨韵叙事风格的静态站点。全站以 Astro 静态构建，以墨与宣纸为底的中文排版美学，中英双语并行，并为人类读者与 AI Agent 提供同等的阅读入口。',
		'>',
		'> foliofield is the personal site of Leanku, an independent developer — projects, writing, and experiments in progress. Built statically with Astro, ink-on-paper typography, bilingual, and equally readable by humans and agents.',
		'',
		'## 起点 · Start here',
		'',
		`- [卷首 · Home](${origin}/)：从「字标聚拢」动效开始的整站故事`,
		`- [联系 · About](${origin}/about/)：项目自述、卷末刊记与联系方式`,
		gh
			? `- [GitHub ↗](${gh.href})：本站源码开源，欢迎 Star 与 Issue`
			: `- [GitHub ↗](https://github.com/leanku/foliofield)：本站源码开源，欢迎 Star 与 Issue`,
		`- [RSS 订阅](${origin}/rss.xml)：文章更新，第一时间送达`,
		`- [foliofield 是什么](${origin}/blog/introducing-foliofield/)：项目介绍与设计取舍`,
		`- [使用指南](${origin}/blog/using-foliofield/)：从克隆到部署，写文章与改配置`,
		'',
	];

	for (const locale of ['zh', 'en'] as const) {
		// 路径前缀与站内路由一致：zh 无前缀，en 带 /en/（同 SEOHead 的 hreflang 推导规则）
		const prefix = locale === 'zh' ? '' : '/en';
		const projects = await getProjects(locale);
		const posts = demoteMeta(await getPosts(locale));
		lines.push(
			locale === 'zh' ? '## 作品 · Projects（中文）' : '## Projects (English)',
			'',
			...projects.map((p) => `- [${p.data.title}](${origin}${prefix}/projects/${entrySlug(p.id)}/)：${p.data.description}`),
			'',
		);
		lines.push(
			locale === 'zh' ? '## 文字 · Writing（中文）' : '## Writing (English)',
			'',
			...posts.map((post) => `- [${post.data.title}](${origin}${prefix}/blog/${entrySlug(post.id)}/)：${post.data.description}`),
			'',
		);
	}

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
