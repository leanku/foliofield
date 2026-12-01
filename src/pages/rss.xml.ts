import rss from '@astrojs/rss';
import { getPosts, entrySlug } from '../lib/content';
import { site } from '../config/site';

export async function GET(context: { site?: URL }) {
	const posts = await getPosts('zh');
	return rss({
		title: `${site.name} — Writing`, description: site.description.zh, site: context.site ?? new URL(site.url),
		items: posts.map(post => ({ title: post.data.title, description: post.data.description, pubDate: post.data.date, link: `/blog/${entrySlug(post.id)}/` })),
	});
}
