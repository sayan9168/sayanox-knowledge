/**
 * RSS 2.0 feed generated at build time from the wiki collection.
 * Served at /rss.xml — no extra dependency needed.
 */
import { getCollection } from 'astro:content';

function escapeXml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(context) {
  const site = context.site;
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

  const articles = (await getCollection('wiki')).sort(
    (a, b) => b.data.updated.valueOf() - a.data.updated.valueOf()
  );

  const channelLink = site ? new URL(base, site).href : base;

  const items = articles
    .map((a) => {
      const link = site ? new URL(`${base}wiki/${a.slug}/`, site).href : `${base}wiki/${a.slug}/`;
      const cats = a.data.tags
        .map((t) => `    <category>${escapeXml(t)}</category>`)
        .join('\n');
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
  <title>Sayanox Knowledge</title>
  <link>${channelLink}</link>
  <description>বাংলা-প্রথম মুক্ত স্থির জ্ঞানকোষ — কোনো ডাটাবেস বা সার্ভার ছাড়াই</description>
  <language>bn</language>
  <atom:link href="${channelLink}rss.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
  });
}
