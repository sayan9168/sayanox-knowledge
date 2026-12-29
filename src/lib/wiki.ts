/**
 * Shared helpers for the wiki content collection (bilingual).
 * Articles are filtered by `data.lang` ('bn' | 'en').
 */
import type { CollectionEntry } from 'astro:content';
import { categoryIn, langPrefix, type Lang } from '../i18n/ui';

export type Article = CollectionEntry<'wiki'>;

/** Site base path with a guaranteed trailing slash, e.g. "/sayanox-knowledge/". */
export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function articlesIn(all: Article[], lang: Lang): Article[] {
  return all.filter((a) => a.data.lang === lang);
}

export function groupByCategory(articles: Article[]): Record<string, Article[]> {
  const out: Record<string, Article[]> = {};
  for (const a of articles) (out[a.data.category] ??= []).push(a);
  return out;
}

export function sortByTitle(articles: Article[], lang: Lang): Article[] {
  return [...articles].sort((a, b) => a.data.title.localeCompare(b.data.title, lang));
}

/** Article URL — English articles share the /wiki/en/<slug>/ path. */
export function articleHref(slug: string): string {
  return `${BASE}wiki/${slug}/`;
}

/** Home URL for a language: "/base/" for Bengali, "/base/en/" for English. */
export function langHome(lang: Lang): string {
  return BASE + langPrefix(lang);
}

/**
 * Link to the same category in the other language, if that language has
 * articles in its paired category. Returns undefined otherwise.
 */
export function altCategoryHref(category: string, lang: Lang, all: Article[]): string | undefined {
  const other: Lang = lang === 'en' ? 'bn' : 'en';
  const otherCategory = categoryIn(category, other);
  const exists = all.some((a) => a.data.lang === other && a.data.category === otherCategory);
  return exists ? `${langHome(other)}category/${encodeURIComponent(otherCategory)}/` : undefined;
}
