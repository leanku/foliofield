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
		tags: z.array(z.string()).default([]),
		locale,
		translationKey: z.string(),
		draft: z.boolean().default(false),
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
		github: z.string().url().optional(),
		website: z.string().url().optional(),
	}),
});

export const collections = { blog, projects };
