---
title: "About Sayanox Knowledge"
description: "Purpose, features and usage of the Sayanox Knowledge project"
category: "Project"
updated: 2026-12-28
tags: ["Sayanox", "Wiki", "Bangla", "Open Source"]
lang: en
---

Sayanox Knowledge is a free, Bengali-first static encyclopedia. Its goal is to make reliable information easy to find in Bangla, and to let anyone add new articles easily — without any database or server.

This project is built with Astro. All articles are stored as Markdown files in the `src/content/wiki/` folder, and English articles go in `src/content/wiki/en/`. Full-text search works on the client side with Pagefind. The site is generated as fully static HTML and can be hosted for free on GitHub Pages.

If you want to add a new article, simply create a new `.md` file, add the correct front matter, and send a pull request. See CONTRIBUTING.md for details. This project is free under the CC BY-SA license.
