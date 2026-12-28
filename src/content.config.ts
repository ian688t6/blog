import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['embedded', 'desktop', 'web']),
    tags: z.array(z.string()).default([]),
    /** 一句话成果亮点(展示在卡片与详情页) */
    highlight: z.string().optional(),
    /** 排序权重,越小越靠前 */
    order: z.number().default(99),
  }),
});

export const collections = { blog, projects };
