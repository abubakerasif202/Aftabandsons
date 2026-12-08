# SEO report

Local production build, 2026-12-08.

- Lighthouse SEO: 100, unchanged.
- Title, description, canonical, Open Graph, JSON-LD, robots and sitemap are unchanged. Only the social image alt text and the image preload changed in `public/index.html`.
- One H1. `node scripts/check-prerender.js` (run after `yarn build`) confirms headline, actions, services, routes, section headings, names and email are in the static HTML and not hidden.

Open (needs approval, not changed):

- The apex domain serves the site while canonical and sitemap use `www`. Check the Search Console selected canonical, then make `www` primary in Vercel.
- `LocalBusiness` has no address; none was supplied.
- `og:image` shows company-livery trucks whose reality is unconfirmed.
