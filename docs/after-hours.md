> Archived design reference. For current site work, follow the [Kaniz.Dev design guidelines](design-guidelines.md).

# Bangkok After Hours: frontend redesign

The public site uses the fourth version of the Bangkok After Hours prototype as its visual reference: a transit-inspired sidebar, mobile tabs, a Bangkok image panel, an amber feature card, and a color-coded work index. It remains a static publication, rather than a JavaScript-only app.

## Content and routes

- Keep the existing essays as the sole published article source. The prototype's draft text and private settings are not part of this redesign.
- Preserve /, /blog/, /about/, existing /essays/ URLs, /feed.xml, /sitemap.xml and /robots.txt. The older /blog.html and /about.html URLs forward to their current pages.
- Add /work/, its three track pages, /after-hours/ and /reading-list/. Work tracks link to real, published essays.
- Credit both Bangkok illustrations as AI-generated. Keep the existing GitHub Pages deployment workflow unchanged.

## Interactions

- Ctrl/Command+K opens a native search dialog. Use Escape to close, arrows to navigate, or Enter to open the first match. The search index is generated from public pages and essays.
- Field Notes filters by topic and retains the filter in the URL. Search, filtering and bookmarks are optional enhancements; normal links work without JavaScript.
- The reading list and Paper/Night setting are browser-local. The UI honors prefers-reduced-motion.

## Validate

Run `npm ci`, then `npm run build` or `npm run dev`. Check the homepage, essay archive and permalinks at desktop and mobile widths. Check 404, sitemap and the Atom feed; verify search, bookmarking and theme persistence in a browser. Merging into main is what publishes the redesign.
