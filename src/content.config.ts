import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    summary: z.string(),
    role: z.string(),
    year: z.string(),
    sector: z.string(),
    order: z.number(),
    cover: z.string(),
    awards: z.array(z.string()).default([]),
    results: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  }),
});

export const collections = { cases };
