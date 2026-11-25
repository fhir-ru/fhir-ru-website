import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const meetings = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/meetings' }),
  schema: z.object({
    title: z.string(),
    date: z.string().date(),
    group: z.string(),
    summary: z.string(),
    video: z.string().url().optional(),
    source: z.string().url(),
  }),
});

export const collections = { meetings };
