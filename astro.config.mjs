// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
