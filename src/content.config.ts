import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro:schema';

const locale = z.enum(['zh', 'en']);

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		updated: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		locale,
		translationKey: z.string(),
		draft: z.boolean().default(false),
		/** 自定义分享图（可选）：透传 og:image / twitter:image，缺省用 site.ogImage */
		image: z.string().optional(),
	}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		tags: z.array(z.string()).default([]),
		locale,
		translationKey: z.string(),
		featured: z.boolean().default(false),
		order: z.number().default(0),
		status: z.enum(['live', 'building', 'planned', 'archived']),
		/** 上线年份（可选）：详情页档案栏「上线」行 */
		year: z.number().optional(),
		/** 创建者（可选）：覆盖 site.creator 的站点默认值 */
		creator: z.string().optional(),
		/** 自定义分享图（可选）：透传 og:image / twitter:image；详情页封面区同时回退到它（cover 缺省时） */
		image: z.string().optional(),
		/** 页内封面图（可选）：详情页封面区优先用它，与分享图解耦——image 留空时 og:image 由构建端点生成 1200×630 标准卡 */
		cover: z.string().optional(),
		/** 是否生成详情页（默认 true）：false 时不生成详情页，卡片链接回退 website || github */
		detail: z.boolean().default(true),
		github: z.string().url().optional(),
		website: z.string().url().optional(),
	}),
});

export const collections = { blog, projects };
