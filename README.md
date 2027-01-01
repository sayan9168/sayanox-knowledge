# Sayanox Knowledge

A free, open encyclopedia focused on Bangla and Bengal. It is a fully static site built with [Astro](https://astro.build) and [Pagefind](https://pagefind.app). There is no database and no server: every article is a Markdown file, and the site is hosted for free on GitHub Pages.

## Features

- Full-text search (Pagefind) with a Ctrl+K shortcut, keyboard navigation and `?q=` deep links
- Wikipedia-style articles: tabs for Article / Discussion / Edit / History, infobox, stub notices
- Categories, tags, an all-articles page, recent changes and a list of wanted articles
- Reading progress bar, table of contents with scroll-spy, reading time, previous/next and related articles
- Share, copy link, bookmark (stored in your browser), print styles and font-size controls
- Random article, "Article of the Day", light/dark theme
- RSS feed, sitemap, SEO meta tags (Open Graph, Twitter), JSON-LD structured data, PWA manifest

## Project layout

```
src/content/wiki/        Articles (Markdown with frontmatter)
src/components/          Reusable components (search, sidebar, lists)
src/layouts/             Base and article page layouts
src/pages/               Routes (home, categories, tags, contribute, ...)
src/i18n/ui.ts           All interface text
src/styles/global.css    Styles
public/                  Static files (favicon, manifest, robots.txt)
```

## Local development

Requires Node.js 20 or later.

```bash
npm install
npm run dev       # development server
npm run build     # production build + Pagefind search index
npm run preview   # preview the production build
```

## Deployment

Pushes to `main` are built and deployed to GitHub Pages by `.github/workflows/deploy.yml`. In the repository settings, Pages must use **GitHub Actions** as its source.

## Contributing

Anyone can write or correct articles. See [CONTRIBUTING.md](CONTRIBUTING.md) or the [Contribute page](https://sayan9168.github.io/sayanox-knowledge/contribute/).

## License

All content is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
