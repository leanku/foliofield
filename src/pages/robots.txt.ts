import type { APIRoute } from 'astro';

// robots.txt 由构建生成：域名单一来源于 astro.config 的 site 配置
// 与 sitemap-index.xml、rss.xml、llms.txt 同源，部署换域名只改一处
export const GET: APIRoute = ({ site }) => {
	const origin = site?.origin ?? 'https://example.com';
	const body = [
		'User-agent: *',
		'Allow: /',
		'',
		`Sitemap: ${origin}/sitemap-index.xml`,
		'',
	];
	return new Response(body.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
