// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://leanku.com',
	output: 'static',
	integrations: [sitemap()],
	markdown: {
		shikiConfig: {
			// 双主题：输出 --shiki-light / --shiki-dark 变量，由样式按 data-theme 应用
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: false,
		},
	},
});
