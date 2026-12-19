# Kaniz.Dev

Personal publication by Kaniz.

Essays on AI, engineering leadership, fintech, game systems, and the craft of building things that matter.

**Live:** [kanizyrus.github.io](https://kanizyrus.github.io) · **RSS:** [feed.xml](https://kanizyrus.github.io/feed.xml)

## Stack

- [Eleventy 3](https://www.11ty.dev/) — static site generator
- [Design guidelines](docs/design-guidelines.md) cover the illustrated Bangbong identity, page layouts, and content-preservation checks.
- Progressively enhanced static pages: no client framework, account, or backend

## Development

```bash
npm install        # first time only
npm run dev        # local server at http://localhost:8080
npm run build      # build to _site/
```

## Writing a New Essay

Create `src/posts/my-essay.md`:

```markdown
---
title: "My Essay Title"
date: 2026-06-14
excerpt: "One sentence description."
category: AI
readTime: "5 min read"
layout: post.njk
permalink: /essays/{{ page.fileSlug }}/
---

Markdown content here.
```

Push to `main` to build with Eleventy and deploy to GitHub Pages. Posts appear in **Writing** at `/blog/`, the topic filters, full-text search, and the sitemap. The homepage shows the newest three posts. The Atom feed includes the newest twenty.

### Optional cover art

For `src/posts/my-essay.md`, add `src/assets/covers/my-essay.webp`. Alternatively, set `cover: /assets/covers/custom.webp` in the Markdown front matter. If the image is missing, the page uses the reading illustration. Keep the slug stable to preserve URLs and existing bookmarks.

### Projects

Edit `src/_data/tracks.json` to add projects. Set `featured` to true to show a project on the homepage. Use essay permalinks in `related`. Eleventy generates each `/work/<id>/` page, the project index, search entries, and sitemap links.

Run `node --test tests/blog.test.mjs` after installing dependencies to check the blog with a temporary post. The test builds in an isolated directory.

## Structure

```
src/
├── _includes/
│   ├── base.njk           # Shared layout (nav, footer, meta)
│   └── post.njk           # Essay layout
├── _data/
│   ├── site.json          # Site metadata + social links
│   └── year.js            # Copyright year
├── posts/                 # Essays (markdown + frontmatter)
│   ├── leadership-mistake.md
│   ├── pymlo-trust.md
│   ├── ai-tools-reality.md
│   └── ci-pipeline-story.md
├── css/                   # Shared and editorial stylesheets
├── js/                    # Site search, topic filters, reading preferences
├── assets/                # Favicon, OG image
├── index.njk              # Homepage
├── about.njk              # About
├── blog.njk               # Essay listing
├── 404.njk                # Error page
├── sitemap.njk            # XML sitemap
└── robots.njk             # robots.txt

eleventy.config.js         # Eleventy config (ESM)
```

## Features

- **SEO**: Open Graph, Twitter cards, canonical URLs, sitemap, robots.txt
- **RSS**: Atom feed at `/feed.xml`
- **Accessibility**: Skip-to-content, focus-visible, WCAG AA contrast, aria-expanded, prefers-reduced-motion
- **Performance**: 0.35s build, zero client-side frameworks, static HTML pages

## Deployment

Pushes to `main` auto-deploy via GitHub Actions → GitHub Pages.

## License

© 2026 Kaniz.Dev
