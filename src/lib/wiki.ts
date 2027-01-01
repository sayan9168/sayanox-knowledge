/**
 * Shared helpers for the wiki content collection.
 */
import type { CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'wiki'>;

/** Site base path with a guaranteed trailing slash, e.g. "/sayanox-knowledge/". */
export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function groupByCategory(articles: Article[]): Record<string, Article[]> {
  const out: Record<string, Article[]> = {};
  for (const a of articles) (out[a.data.category] ??= []).push(a);
  return out;
}

export function sortByTitle(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => a.data.title.localeCompare(b.data.title, 'en'));
}

/** Article URL, e.g. /sayanox-knowledge/wiki/bharat/ */
export function articleHref(slug: string): string {
  return `${BASE}wiki/${slug}/`;
}
