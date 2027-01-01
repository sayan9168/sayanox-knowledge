# Contributing

Thank you for contributing to Sayanox Knowledge. The project is free and open, and it grows through the work of its readers.

## How to contribute

### 1. Write or edit an article

1. Fork the repository.
2. Go to `src/content/wiki/` and create a new file, or edit an existing one.
3. Add the frontmatter below at the top of the file:

```yaml
---
title: "Article title"
description: "One-line summary"
category: "History"        # e.g. History, People, Literature, Languages, Nature, Places, Technology, Project
updated: 2026-12-29        # YYYY-MM-DD
tags: ["tag one", "tag two"]
stub: false                # set to true only for incomplete articles
infobox:                   # optional: right-side info box
  Born: "..."
  Place: "..."
---
```

4. Write the article in Markdown (headings with `##`, lists, links, and so on).
5. Add a "See also" section with links to related articles where useful.
6. Cite reliable sources where you can.
7. Write a clear commit message, for example: `New article: History of the Bangla script`.
8. Open a pull request.

Articles can also be edited on GitHub from any article's **Edit** tab.

### 2. Code, styles and bug fixes

- Work in `src/components/`, `src/layouts/`, `src/pages/` and `src/styles/`.
- Run `npm run build` locally before opening a pull request, and make sure it finishes without errors.
- Discuss new dependencies in an issue before adding them.
- Write code comments in English.

### 3. Interface text

All interface text lives in `src/i18n/ui.ts`.

## Quality checklist

- [ ] Frontmatter is complete and correct
- [ ] The article is clearly written, and spelling has been checked
- [ ] Sources are cited (or the article notes that sources are needed)
- [ ] `npm run build` completes successfully
- [ ] Any new category appears automatically in the sidebar and on the home page

## Code of conduct

Be respectful to everyone. This project is open to students and new contributors.

If you have questions, open an issue or comment on a pull request.

Thank you!
