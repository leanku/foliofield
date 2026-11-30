import { getCollection } from 'astro:content';
import type { Locale } from '../config/locales';

export async function getPosts(locale: Locale) {
	return (await getCollection('blog', ({ data }) => data.locale === locale && !data.draft))
		.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects(locale: Locale) {
	return (await getCollection('projects', ({ data }) => data.locale === locale))
		.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.order - b.data.order);
}

export function entrySlug(id: string) {
	// 与 Astro 路由参数的 slug 清洗保持一致（如 llms.txt → llmstxt），否则列表链接会断
	const raw = id.split('/').at(-1) ?? id;
	return raw.replace(/[^\w-]/g, '') || raw;
}
