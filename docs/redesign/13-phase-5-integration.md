# Phase 5 integration

## Migration inventory

- Production branch and remote main resolve to b5d0e48fedae2dc20854f938e1e717e2841b357b. The original checkout had 115 tracked line-ending changes and untracked artifacts. Integration uses the linked phase-5/production-integration worktree.
- Vercel currently builds Yarn/CRACO in frontend and publishes frontend/build. Existing configuration and original React application remain the rollback baseline.
- Live apex returns 308 to www. The live sitemap lists only the www homepage. The three export aliases /fleet-services, /fleet-maintenance and /interstate-routes each returned 404 on the live domain.
- Original enquiry provider is Web3Forms. Original browser configuration uses REACT_APP_WEB3FORMS_ACCESS_KEY or REACT_APP_WEB3FORMS_KEY with a checked-in public form key fallback. The Next.js integration uses a server environment variable.
- No GA/GTM tag or Search Console verification meta tag was found on the served homepage. Search Console DNS ownership and private account configuration require owner-side verification.
- The original frontend constants and homepage metadata provide the business and contact baseline. Original media remains in frontend/public/assets.
- The provided zip (1).zip has 162 entries and lacks the described Redis store and cinema directory. The adjacent zip.zip has 187 entries and matches the requested package versions and asset inventory. Imported application source and public media exclude AI Studio screenshots, design exports and build caches.
- No genuine video or binary GLTF was found in the checked-in frontend assets or archived export. The six cinema assets are JPEG images.

## Candidate and rollback

The candidate lives under `redesign/` in the linked worktree. It preserves the ten page compositions, the portrait mobile hero, local fonts, GSAP and Lenis, the photographic fleet studio, the optional labelled schematic, original public assets, and direct phone, email and WhatsApp links. The homepage preserves its production title, description, canonical and JSON-LD graph. The three export aliases resolve to candidate content with canonical links to their equivalents. The live site currently returns 404 for those aliases.

Use Node 22 with npm 10. The first npm 11 installation rejected the archive's cross-platform optional dependency inventory. Node 22.23.5 with npm 10.9.9 passed clean installation, and the lockfile is byte-identical to the matching export.

Run the candidate gates in WSL.

```sh
cd /home/abuba/projects/aftab-phase5/redesign
export PATH="/home/abuba/.nvm/versions/node/v22.23.5/bin:$PATH"
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

For an authorized Vercel preview, use an isolated project with root directory `redesign`, framework preset Next.js, Node 22 and its default build/output handling. Keep `ALLOW_INDEXING=false`. Supply only sandbox quote credentials or leave them unset. The checked-in production project configuration is still the static Vercel setup. Production migration requires an approved Vercel root/framework change and a smoke test of the existing apex-to-www relationship and all ten pages. Preserve the existing production deployment as the rollback target. If rolling back after the project settings are changed, promote the prior static deployment and restore the original Vercel root/framework configuration before subsequent releases.

Production environment variables are `WEB3FORMS_ACCESS_KEY`, `QUOTE_IDEMPOTENCY_REDIS_URL` and `QUOTE_IDEMPOTENCY_REDIS_TOKEN`. Set `ALLOW_INDEXING=true` only after release approval in the Vercel production environment. `NEXT_PUBLIC_SITE_URL` defaults to the live www origin. `QUOTE_WEBHOOK_TIMEOUT_MS` is optional and defaults to 8 seconds. Set `GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_GA_MEASUREMENT_ID` only from owner-confirmed values.

Web3Forms has a documented explicit success flag and does not document server-side exactly-once delivery. Distributed Redis retains known terminal submissions for at least 30 days. Ambiguous outcomes and abandoned pending reservations require reconciliation before manual removal. Redis should be durable with eviction disabled. Configure and verify Web3Forms domain restrictions and server relay behaviour with an owner-approved test destination before release. No real enquiry was dispatched during development.

The remaining production media slots are `hero-highway-sunrise.mp4`, `hero-highway-sunrise.webm`, `fleet-detail-cinematic.mp4`, `interstate-aerial.mp4`, `fleet-maintenance-cinematic.mp4`, and `aftab-bdouble-kenworth.glb`. Verified binaries and rights are required before activation. The supplied cinema JPEGs are classified as generated in the export manifest. The candidate preserves local stills and the portrait composition. Future active video slots opt into visible playback, suspend offscreen, and respect reduced motion.

The npm runtime audit reports a transitive PostCSS advisory chain under the pinned Next.js release. npm's suggested fix is a Next.js major upgrade, which was left out of this candidate. Review and disposition that dependency finding before cutover.

## Verification

- Clean install, lint, TypeScript, 42 tests, and the production build passed. The legacy Windows CRACO suite passed all 56 tests and its production build.
- Production-server Chromium captured 70 fresh viewport screenshots for 10 routes at 320, 390, 430, 768, 1024, 1440 and 1920 pixels. The checks found no runtime exceptions, failed requests, broken loaded images or horizontal overflow. Axe scanned all ten routes at 390 and 1440 pixels and reported zero violations in those runs.
- Browser interaction checks exercised the mobile menu, Escape, navigation, existing anchors, service prefill, scroll with motion enabled, photographic fallback with WebGL disabled, and three mock quote requests. The form retained its input and opaque key on retry and generated a new key when dimensions changed.
- The standalone build served `X-Robots-Tag: noindex, nofollow`, a disallow-all robots file, and the expected canonical tags. The quote handler rejected an oversized chunked request with 413. The three legacy alias canonicals and seven homepage fragments were verified individually.
- Worst observed local LCP was 1,832 ms and CLS was 0 across the browser matrix. The longest sampled form interaction was 48 ms. These were local, unthrottled lab observations. Production field INP and physical-device GPU performance remain unmeasured.
- Browser evidence is in `/home/abuba/aftab-phase5-qa/phase5-browser-evidence.zip`. The test runs used mocks and disabled real delivery. Live Web3Forms acknowledgement, provisioned Redis, account-specific analytics consent verification and Search Console access remain release gates.
