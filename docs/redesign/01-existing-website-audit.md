# Existing website audit

Date: 2026-12-08. Repository at `6b80c4e` on `main`. No form was submitted. The deployed commit was not confirmed.

The brief mentions a supplied screenshot and a SingleFile HTML snapshot. Neither was attached or found in the repository, so this audit uses a fresh live capture (`baseline/`).

## Stack and operation

| Item | Current |
| --- | --- |
| Framework | React 19, CRA + craco, Tailwind 3, Framer Motion 11 |
| Package manager | Yarn 1.22 |
| Rendering | single page, static prerender (`scripts/build-prerender.js`) |
| Hosting | Vercel static (`vercel.json`) |
| CI | tests and build on pull requests and `main` |
| Tests | 37 of 37 passing |
| Bundle (gzip) | JS 137.63 KB, CSS 14.21 KB |
| Analytics | none found; third parties are Google Fonts only |

## Branches

`main` and `origin/chatgpt/production-hardening-20260920` (last commit 2026-09-20). The second branch is 32 commits behind `main`. Its commit subjects (mobile actions, sitemap, crawler directives, form hardening, centralised content) match features `main` already has, and it does not touch `vercel.json`. It appears superseded; its diff was not reviewed line by line.

## Sections (in order)

Header, Hero (`#home`), Services (`#services`), FleetShowcase (`#fleet`), RoutesNetwork (`#routes`), SafetyStandards (`#safety`), Signature, About (`#about`), Contact (`#contact`), Footer, MobileActions, OpeningIntro. `Capability.jsx` is not imported anywhere.

## Quote form contract (preserve)

- `POST https://api.web3forms.com/submit`, JSON.
- Fields: `access_key`, `name`, `email`, `phone`, `service`, `pickup`, `destination`, `preferred_date`, `load_details`, `message`, `botcheck`, `subject`, `from_name`.
- Required: name (2-120), email (254 max), service, message (10-4000), pickup and destination (2-160). Phone optional (pattern), load 240 max.
- Spam: hidden `botcheck`; a filled value shows success without sending.
- 15 s abort, double-submit guard, inline errors, success status, service preselection from service cards and chips.
- Key: public Web3Forms identifier in `site.js`, overridable by `REACT_APP_WEB3FORMS_ACCESS_KEY` or `REACT_APP_WEB3FORMS_KEY`.
- Direct fallbacks: `tel:`, WhatsApp and `mailto:`.

The brief lists "existing legal links"; the site has none.

## Performance (live, mobile Lighthouse 13.7.0, simulated throttling, median of 3)

| Score | LCP | TBT | CLS | FCP |
| --- | --- | --- | --- | --- |
| 66 (runs 57/66/74) | 5.14 s | 342 ms | 0.026 | about 1.88 s |

Accessibility 97, Best Practices 100, SEO 100. Desktop cold load: 22 requests, about 2.23 MB (images 1,975 KB). No console errors, no failed requests, no horizontal overflow at 360, 390, 768 or 1024.

The LCP element was the intro overlay's logo in two of three runs.

## SEO state to preserve

One H1, prerendered headings, service and route text, `noscript` contact fallback, `lang="en-AU"`, title, description, Open Graph and Twitter tags, valid JSON-LD (WebSite, Organization/LocalBusiness, four Services), permissive `robots.txt`, one-URL sitemap, real 404 status.

## Defects

| Severity | Finding |
| --- | --- |
| High | Site serves on the apex; canonical, `og:url`, sitemap, robots and JSON-LD use `www`, which redirects back |
| High | Mobile LCP 5.14 s; the 2 s intro covers the page and locks scrolling |
| High | The live hero truck reads "Western Express", another business name, and its alt text calls it the company's convoy |
| High | Imagery appears AI-generated yet alt text calls it the company's vehicles (see `05`) |
| Medium | `fleet-convoy.jpg` (256 KB) preloaded and unused; real hero not preloaded |
| Medium | Logo is 346 KB at 2172x724, shown about 175x58 |
| Medium | Contrast fails on 9 elements; 8 accessible names differ from visible text |
| Medium | Fleet hotspots overlap the paragraph on mobile |
| Medium | Nav labels and quote button wrap at 1440; "Fleet & Services" and "Fleet & Maintenance" nearly duplicate |
| Medium | Small targets (hotspots 28x28, chips 30 px, footer links 20 px) and 28 text elements under 11 px |
| Medium | Hashed assets are not cached long term; only HSTS among security headers |
| Low | `favicon.ico` is broken (6 bytes) |
| Low | `LocalBusiness` schema has no address |

## Claims for the owner to confirm

"Scheduled commercial linehaul", "Pre-trip safety audited", "Direct Dispatch Active", "Telemetry Check" and corridor "tracking", the Newell and Sturt corridors (no matching route), the hotspot detail "high-tensile steel rail", and "driver fatigue management". The earlier Stitch project also has screens titled "NHVR Standards"; no accreditation has been supplied, so none of that is used.

## Preserve, redesign, replace

| Action | Items |
| --- | --- |
| Preserve | logo, headline, names and portraits, `site.js` content, form logic, contact links, anchors, SEO tags, footer credit, prerender |
| Redesign | header, hero, services, fleet, routes map, safety, interlude, about, contact surround, footer |
| Refactor | colour literals into tokens; route map data |
| Replace or remove | intro overlay, hero marquee and truck icon, pinging status dots, unused `Capability.jsx` |
