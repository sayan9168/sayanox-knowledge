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
    tags: z.array(z.string()).default([]),
    /** Short, incomplete article: shows a "help expand this" notice and appears on /wanted/ */
    stub: z.boolean().default(false),
    /** Optional Wikipedia-style infobox: label → value */
    infobox: z.record(z.string()).optional()
  })
});

export const collections = { wiki };
