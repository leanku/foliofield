// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Build a pathname -> ISO lastmod map from content frontmatter for sitemap entries. */
function collectLastmodMap() {
	/** @type {Map<string, string>} */
	const map = new Map();
	/** @param {string} raw */
	const parseFrontmatter = (raw) => {
		const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
		if (!m) return /** @type {Record<string, string>} */ ({});
		/** @type {Record<string, string>} */
		const fields = {};
		for (const line of m[1].split(/\r?\n/)) {
			const kv = line.match(/^(\w+):\s*(.+)$/);
			if (kv) fields[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
		}
		return fields;
	};
	/** @param {string} file */
	const toSlug = (file) => {
		const base = file.replace(/\.md$/, '');
		return base.replace(/[^\w-]/g, '') || base;
	};
	/** @type {Record<'zh' | 'en', string>} */
	const latestByLocale = { zh: '', en: '' };

	for (const locale of /** @type {const} */ (['zh', 'en'])) {
		const prefix = locale === 'zh' ? '' : '/en';
		const blogDir = join(process.cwd(), 'src/content/blog', locale);
		try {
			for (const file of readdirSync(blogDir)) {
				if (!file.endsWith('.md')) continue;
				const fm = parseFrontmatter(readFileSync(join(blogDir, file), 'utf8'));
				if (fm.draft === 'true') continue;
				const d = fm.updated || fm.date;
				if (!d) continue;
				const iso = new Date(d).toISOString();
				map.set(`${prefix}/blog/${toSlug(file)}/`, iso);
				if (!latestByLocale[locale] || iso > latestByLocale[locale]) latestByLocale[locale] = iso;
			}
		} catch {}

		const projDir = join(process.cwd(), 'src/content/projects', locale);
		try {
			for (const file of readdirSync(projDir)) {
				if (!file.endsWith('.md')) continue;
				const fm = parseFrontmatter(readFileSync(join(projDir, file), 'utf8'));
				if (fm.detail === 'false') continue;
				if (fm.year && /^\d{4}$/.test(fm.year)) {
					map.set(`${prefix}/projects/${toSlug(file)}/`, `${fm.year}-01-01T00:00:00.000Z`);
				}
			}
		} catch {}

		if (latestByLocale[locale]) {
			map.set(`${prefix}/blog/`, latestByLocale[locale]);
			map.set(locale === 'zh' ? '/' : '/en/', latestByLocale[locale]);
		}
	}
	return map;
}

const lastmodMap = collectLastmodMap();

export default defineConfig({
	site: 'https://www.leanku.com',
	output: 'static',
	integrations: [
		// i18n：sitemap 内输出 xhtml:link 双语 alternate（zh 无前缀 / en 带 /en/）
		sitemap({
			i18n: {
				defaultLocale: 'zh',
				locales: { zh: 'zh-CN', en: 'en-US' },
			},
			serialize(item) {
				const pathname = new URL(item.url).pathname;
				const lastmod = lastmodMap.get(pathname);
				return lastmod ? { ...item, lastmod } : item;
			},
		}),
	],
	markdown: {
		shikiConfig: {
			// 双主题：输出 --shiki-light / --shiki-dark 变量，由样式按 data-theme 应用
			themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
			defaultColor: false,
		},
	},
});
