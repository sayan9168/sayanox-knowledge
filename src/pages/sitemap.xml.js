/**
 * XML sitemap generated at build time, covering both languages.
 */
import { getCollection } from 'astro:content';

export async function GET(context) {
  const site = context.site;
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const all = await getCollection('wiki');
  const urls = [];

  const add = (path, lastmod) => {
    const loc = site ? new URL(path, site).href : path;
    urls.push(`  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`);
  };

  add(`${base}contribute/`);
  add(`${base}recent/`);
  add(`${base}wanted/`);

  for (const lang of ['bn', 'en']) {
    const home = base + (lang === 'en' ? 'en/' : '');
    const articles = all.filter((a) => a.data.lang === lang);

    add(home);
    add(`${home}all/`);
    add(`${home}tags/`);
    [...new Set(articles.map((a) => a.data.category))].forEach((c) =>
      add(`${home}category/${encodeURIComponent(c)}/`)
    );
    [...new Set(articles.flatMap((a) => a.data.tags))].forEach((tg) =>
      add(`${home}tag/${encodeURIComponent(tg)}/`)
    );
    articles.forEach((a) => add(`${base}wiki/${a.slug}/`, a.data.updated.toISOString().slice(0, 10)));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
