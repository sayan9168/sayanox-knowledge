import { defineCollection, z } from 'astro:content';

/**
 * Wiki content collection schema.
 * Every Markdown file under src/content/wiki/ must have this frontmatter.
 *
 * Languages:
 * - Bengali articles live directly under src/content/wiki/ (lang: 'bn')
 * - English articles live under src/content/wiki/en/ (lang: 'en')
 * The slug of an English article is "en/<name>", so its URL is
 * /wiki/en/<name>/ — no route conflicts with the Bengali version.
 */
const wiki = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    updated: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['bn', 'en']).default('bn')
  })
});

export const collections = { wiki };
