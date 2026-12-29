/**
 * RSS 2.0 feed builder, shared by /rss.xml (Bengali) and /en/rss.xml (English).
 */
import { getCollection } from 'astro:content';
import { ui } from '../i18n/ui';

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function buildRss(context, lang) {
  const site = context.site;
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const home = base + (lang === 'en' ? 'en/' : '');
  const t = ui[lang];
  const abs = (path) => (site ? new URL(path, site).href : path);

  const articles = (await getCollection('wiki'))
    .filter((a) => a.data.lang === lang)
    .sort((a, b) => b.data.updated.valueOf() - a.data.updated.valueOf());

  const channelLink = abs(home);

  const items = articles
    .map((a) => {
      const link = abs(`${base}wiki/${a.slug}/`);
      const cats = a.data.tags.map((tg) => `    <category>${escapeXml(tg)}</category>`).join('\n');
      return `  <item>
    <title>${escapeXml(a.data.title)}</title>
    <link>${link}</link>
    <guid>${link}</guid>
    <description>${escapeXml(a.data.description)}</description>
    <pubDate>${a.data.updated.toUTCString()}</pubDate>
${cats}
  </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escapeXml(t.rssTitle)}</title>
  <link>${channelLink}</link>
  <description>${escapeXml(t.rssDesc)}</description>
  <language>${lang}</language>
  <atom:link href="${channelLink}rss.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
  });
}
