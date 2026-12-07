import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const esai = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/esai' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['ekonomi', 'politik', 'sosial']),
    tags: z.array(z.string()).default([]),
    author: z.string(),
    thesis: z.string(),
  }),
});

export const collections = { esai };
