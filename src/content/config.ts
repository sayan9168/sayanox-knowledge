import { defineCollection, z } from 'astro:content';

/**
 * Wiki content collection schema.
 * Every Markdown file under src/content/wiki/ must have this frontmatter.
 */
const wiki = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    updated: z.coerce.date(),
    tags: z.array(z.string()).default([])
  })
});

export const collections = { wiki };
