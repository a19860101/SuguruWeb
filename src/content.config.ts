import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({
    base: './notes',
    pattern: '**/*.{md,MD,markdown}',
    generateId: ({ entry }) => entry.replace(/\.(md|markdown)$/i, ''),
  }),
  schema: z.object({
    title: z.string().trim().optional(),
    type: z.enum(['講義', '筆記']).default('筆記'),
    featured: z.boolean().default(false),
    date: z.coerce.date().optional(),
    summary: z.string().trim().optional(),
    cover: z.string().trim().min(1).optional(),
    category: z.string().trim().optional(),
    publish: z.union([z.literal(true), z.string().regex(/^true$/i)])
      .optional().describe('Private notes must stay outside the public repository'),
  }),
});

export const collections = { notes };
