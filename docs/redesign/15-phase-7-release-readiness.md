# Phase 7 release readiness

Branch `phase-5/production-integration`. Phase 6 handoff was `fdb5b989885c689d69248893c6e4ee868bee5126`; application baseline was `9da7f13`. The Phase 7 application candidate is `acafebc93313beda2b159965d2cf2b6dd91a0746`. This report is committed directly after the candidate. No production configuration or legacy frontend files were edited.

## Implementation and media

The Services hero retains the supplied distribution-dock composition. It now uses pre-encoded WebP with a centre-cropped portrait source for phones and responsive landscape sources elsewhere. The title, copy, controls, section anchors and photographic fallbacks retain the approved design. The decorative mono font is loaded on demand. The existing GSAP, Lenis, fleet studio, consent, quote and SEO architectures were retained.

The fresh search of authorised project media found no delivery-ready footage or licensed GLB. These slots remain disabled and use the Phase 6 photographic fallbacks:

- `redesign/public/assets/videos/hero-highway-sunrise.mp4`
- `redesign/public/assets/videos/hero-highway-sunrise.webm`
- `redesign/public/assets/videos/fleet-detail-cinematic.mp4`
- `redesign/public/assets/videos/interstate-aerial.mp4`
- `redesign/public/assets/videos/fleet-maintenance-cinematic.mp4`
- `redesign/public/assets/models/aftab-bdouble-kenworth.glb`

The new stills are derivatives of the supplied still image and carry the same provenance. No new commercial licence or stock material was acquired. The earlier shot specifications and codec, poster, decode and activation criteria remain in [Phase 6](14-phase-6-release-candidate.md). The browser recording is QA evidence. Production footage decoding, mobile video crop and GLB inspection await the approved binaries.

## Redis readiness

Upstash documents HTTPS REST command arrays and EVAL support. The existing adapter sends a bearer token to the configured origin, applies a three-second deadline, and runs the acquisition, conditional transition and rate limit logic through Lua. Local real-Redis coverage exercises those commands. Hosted REST behaviour and capacity remain to be verified in an authorised isolated staging database. [REST API](https://upstash.com/docs/redis/features/restapi) · [Compatibility](https://upstash.com/docs/redis/overall/compatibility)

1. Use separate staging and production databases with TLS, durable storage and eviction disabled. Select the region with the quote function and measure its round trip times. Confirm the selected plan's write, throughput, storage and billing limits. Reserve headroom for 30-day terminal fingerprints, per-client keys and persistent uncertain reservations. Monitor quota usage and alert before exhausted capacity rejects writes. [Durability](https://upstash.com/docs/redis/features/durability) · [Eviction](https://upstash.com/docs/redis/features/eviction) · [Capacity and pricing](https://upstash.com/pricing/redis)
2. Configure `QUOTE_IDEMPOTENCY_REDIS_URL` and `QUOTE_IDEMPOTENCY_REDIS_TOKEN` exclusively as server-side Vercel variables. Never use a `NEXT_PUBLIC_` prefix, include values in the project file, or log REST commands and credentials.
3. In staging, using a synthetic namespace, exercise the existing REST adapter and verify one winner during races, owner-exclusive transitions, rate-limit TTL, retention and fail-closed behaviour when the REST connection times out or is unavailable. After authorised rollout monitor live 503 rates and capacity. Reconcile an uncertain reference against provider and recipient records. Do not delete a reservation to force redispatch. See [Phase 6 reconciliation](14-phase-6-release-candidate.md#quote-reliability-and-operational-reconciliation).

No hosted Redis database was accessed or provisioned. Account region, quota and capacity have no measurement until the owner supplies an isolated environment.

## Web3Forms delivery decision

| Option | Functionality and safeguards | Operations and cost |
| --- | --- | --- |
| A. Existing server relay with Web3Forms | Preserves validation, rate limiting, secret isolation, structured acknowledgement and Redis coordination. Preferred when the owner can confirm server submission and allowlist the deployment's egress. | Verify account entitlement with Web3Forms, obtain approved fixed egress and allowlist its IP pair, then exercise the actual destination. The provider documents a paid subscription and IP safelisting. Vercel's Static IP option has project and transfer charges. |
| B. Original supported browser submission | Avoids the server IP requirement and supports Web3Forms browser abuse controls. The key is visible in the browser by design. A browser call cannot enforce the existing server-side atomic reservation for every request, so this would require design and owner approval before replacing the relay. | May use the existing entitlement and avoid fixed egress. Confirm anti-abuse features and configuration under the actual plan. |
| C. Owner-approved transactional provider | Can preserve the server validation and Redis flow with a new adapter. Confirm delivery events, domain authentication and replay semantics before selecting one. | Requires a new vendor account, mailbox routing, privacy review and a verified price and quota. |

Option A is the preferred continuation. Neither the Web3Forms account entitlement nor Vercel egress has owner confirmation. Keep the current relay and direct contact fallbacks. Once both are approved, set `WEB3FORMS_ACCESS_KEY` in the authorised environment, send one synthetic enquiry with an agreed reference and verify the actual matching email in the intended dispatch mailbox. An HTTP acknowledgement alone is insufficient. No subscription, test send or provider change was made. [Web3Forms server submission requirements](https://docs.web3forms.com/getting-started/troubleshooting) · [Vercel fixed egress](https://vercel.com/academy/optimize-your-vercel-account/backend-egress)

## Isolated preview, migration and rollback

Preview project name `aftab-transport-cinematic-preview`. Use a separate project with root `redesign`, framework Next.js, Node 22.x, npm install via `npm ci`, build via `npm run build`, `ALLOW_INDEXING=false`, and `NEXT_PUBLIC_SITE_URL=https://www.aftabandsons.com.au`. The committed candidate configuration includes the framework, commands and public environment defaults. Leave production enquiry, GA4 and Search Console credentials unset. The project has no production domain.

After owner authorisation, create the separate project and verify the root and environment settings before linking or deploying. Use a Preview deployment without aliases for either production hostname. Verify its public URL, CSP, robots headers, robots file, canonicals, responsive navigation, reduced motion, WebGL fallback and safe quote behaviour. No remote project was created and no preview URL exists.

For production, obtain separate cutover approval after assets, Redis, actual recipient delivery and owner-approved analytics/Search Console configuration are verified. Use an approved production configuration that removes the preview-only indexing override. Preserve www canonical and apex redirection, smoke-test the ten routes and original anchors, then monitor quotes and errors. Keep the existing static deployment and its Vercel settings as the rollback target. If cutover fails, restore that deployment and its settings, verify the homepage and original quote route, and preserve Redis enquiry records for reconciliation. No Ads or conversion settings are changed.

## Verification

- `npm ci`, lint, TypeScript, production build and all 47 tests passed with the isolated local Redis socket enabled. Full and production-only npm audits both reported zero findings. Next.js 15.5.29, PostCSS 8.5.34 and Tailwind CSS 4.3.5 are unchanged. The original frontend has no diff against the production baseline, whose previously verified suite passed all 56 tests.
- Services was measured five times before and five times after in fresh browser contexts with browser cache disabled. The profile was 390 × 844 CSS pixels, device pixel ratio 2, 4× CPU slowdown, 150 ms latency, 1.6 Mb/s download and 0.75 Mb/s upload. Baseline LCP samples were 2,652, 2,580, 2,568, 2,588 and 2,564 ms. Candidate samples were 1,500, 1,472, 1,480, 1,488 and 1,496 ms. CLS was 0 in all candidate runs. The LCP image transfer dropped from 69,136 to 43,842 bytes and began roughly half a second earlier. These local lab samples do not measure field INP.
- Inspected all 51 generated browser JavaScript bundles. The legacy public form key and server-only credential identifiers had zero matches. No production credentials were configured in the local build. A credential-free production runtime returned 503 for a quote attempt.
- The live apex still redirects to www, and the live sitemap still lists only the homepage.
- Captured 70 fresh full-page screenshots for all ten pages at 320, 390, 430, 768, 1024, 1440 and 1920 px. The matrix found no console errors, horizontal overflow or unresolved visible images. Reviewed desktop and mobile contact sheets, including the new Services composition. All 20 axe scans reported zero automated violations.
- Verified 25 internal links, ten canonicals, seven legacy fragments, three legacy alias canonicals, preview CSP and noindex, the ten-route sitemap, and mobile navigation focus wrapping and restoration. Browser interactions exercised mocked quote retries and WebGL-disabled photographic fallback. The normal-motion recording covers actual scroll motion, the optional software-WebGL schematic and the Interstate aperture. Production video and a licensed model were unavailable for playback and rendering checks.

[Browser evidence bundle](/home/abuba/aftab-phase7-qa/phase7-browser-evidence.zip) · [Scroll and fleet recording](/home/abuba/aftab-phase7-qa/scroll-and-fleet.webm)

The local candidate is at the owner-approval gate. Outstanding items are remote preview authorisation, the licensed media, hosted staging Redis validation, Web3Forms entitlement and actual mailbox receipt, and any owner-approved analytics and Search Console values.
