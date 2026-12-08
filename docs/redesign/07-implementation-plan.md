# Implementation plan

Status: **approved 2026-12-08 and implemented** on `feat/cinematic-freight-experience`. Merge, `vercel.json` headers and the `www` primary domain were approved afterwards. Results: `10` and `11`.

## Constraints

- Keep CRA + craco, React 19, Tailwind, Framer Motion. No framework migration.
- Keep the Web3Forms contract exactly: endpoint, field names, `botcheck`, validation, 15 s timeout, success and error behaviour.
- Contact details stay only in `site.js`.
- No analytics or tracking added.
- Branch `feat/cinematic-freight-experience`, conventional commits, draft PR. No merge or production deploy without approval.

## Tasks

| # | Unit | Main files | Proof |
| --- | --- | --- | --- |
| 1 | Fixes: hero branding and alt text, preload, favicon, logo weight; cache and security headers (**separate approval**, see below) | `public/index.html`, assets, `vercel.json` | build, header check |
| 2 | Tokens and type scale | `index.css`, `tailwind.config.js` | visual check |
| 3 | Hero; remove intro overlay and marquee | `Hero.jsx`, `OpeningIntro.jsx` | tests updated first, screenshots |
| 4 | Services spreads and scale transition | `Services.jsx` | preselect-service test |
| 5 | Inspection stage (static) | `FleetShowcase.jsx`, `site.js` | keyboard test |
| 6 | Australia route map | `RoutesNetwork.jsx` | selection and reduced-motion tests |
| 7 | Safety, interlude, people, footer | related components | tests, screenshots |
| 8 | Quote section restyle | `Contact.jsx` | mocked submit and validation tests |
| 9 | Optimisation, accessibility, SEO comparison | all | Lighthouse before/after, axe, docs 08-10 |
| 10 | Playwright run at 8 widths, handover | `e2e/` | docs 11-12, preview deploy |

Each task runs `yarn test --watchAll=false --runInBand` and `yarn build`.

## Tests: contract versus presentation

The 37 tests in `App.test.js` mix both. Split them before changing components.

| Keep as contracts | Rewrite with the redesign |
| --- | --- |
| Web3Forms payload, validation, success and error | headings, eyebrows and hero attribute copy |
| service preselection | section order assertions |
| anchors, landmarks, footer links | card, badge and visualiser structure |
| SEO tags, JSON-LD, robots, sitemap | `www` URL assertions, only if the canonical host changes |

Add a check that the prerendered HTML still contains the H1, service descriptions and route text.

## Production settings

`vercel.json` headers change production deployment behaviour and need explicit approval. A Content Security Policy must allow `connect-src https://api.web3forms.com`, `https://fonts.googleapis.com` styles and `https://fonts.gstatic.com` fonts, or the quote form or typography breaks. Verify with a mocked and a preview submission path before release.

## Performance budgets

Baseline (local build, 2026-12-08): JS 137.63 KB gzip, CSS 14.21 KB gzip, 37/37 tests passing.

| Budget | Limit |
| --- | --- |
| Initial JS, gzip | 150 KB |
| CSS, gzip | 25 KB |
| Images before first scroll, mobile | 250 KB |
| LCP / INP / CLS targets | 2.5 s / 200 ms / 0.1 |

## Decisions needed from the owner

| Decision | Recommendation |
| --- | --- |
| Media | Supply real photos and video of the trucks. Build release 1 on stills with video slots ready. No paid media or generation. |
| 3D model | Ship the static stage first; approve a model budget separately. |
| Existing imagery | Confirm which pictures show real company vehicles. |
| Opening intro | Remove it: it covers the page and locks scrolling for 2 s. |
| Canonical host | Make `www` primary in Vercel (matches code and tests). This is a domain setting change, so it needs approval. Check the canonical Google has selected in Search Console first. |
| Claims | Confirm or remove: "Scheduled commercial linehaul", "Pre-trip safety audited", "Direct Dispatch Active", "Telemetry Check", Newell and Sturt corridors, "high-tensile steel rail" detail, "driver fatigue management". |

## Rollback

Revert the merge commit, or promote the previous Vercel deployment. The site is static, so there is no data to migrate.
