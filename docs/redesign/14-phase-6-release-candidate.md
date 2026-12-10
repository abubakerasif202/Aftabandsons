# Phase 6 release candidate

## Repository and release scope

The linked worktree is on `phase-5/production-integration`. Original production baseline is `b5d0e48fedae2dc20854f938e1e717e2841b357b`. The Phase 5 baseline was locally committed as `2e9410e` after the file and credential review. The verified application candidate is `9da7f13192cfddb322e27a7026adbe86a489064b`. The application remains in `redesign/`. The original Windows checkout and root production Vercel configuration were preserved.

## Creative review and media

| Page | Composition and release decision |
| --- | --- |
| Home | Preserved the portrait crop, large vehicle opening and pinned fleet reel. The sunrise film is the outstanding lead scene. |
| Services | Preserved the editorial freight chapters. Future loading coverage belongs between the service chapters and enquiry controls. |
| Fleet | Preserved the close-up opening and photo-led inspection. The supporting widescreen frame gains an aperture reveal as it enters view. |
| Interstate Transport | Preserved the Australian corridor map. The aerial frame now opens through a scroll-driven aperture. |
| Maintenance | The workshop frame opens through the same aperture with dedicated colour and composition from the inspection still. |
| Safety | Removed the border around the workshop plate so the image reads as part of the editorial scene. |
| Gallery | Preserved the livery and portrait grid and the illustrative imagery disclosure. Future films should be grouped by scene. |
| About | Preserved the portrait-first composition and verified public business identities. The family story stays readable at normal scroll speed. |
| Contact | Preserved the grille backdrop and prominent direct dispatch actions. |
| Request a Quote | Preserved the compact film still and server-rendered form. Motion remains outside the form workflow. |

The new aperture runs on the scene frame. Existing GSAP parallax controls the inner media layer, and Lenis remains the only custom scroll controller. Where scroll timelines are unsupported, the frame remains fully visible. Reduced-motion users retain the still compositions. The mobile navigation drawer moves focus to its close control, keeps Tab navigation inside the dialog, and restores focus when dismissed.

The source media search covered the candidate, original site assets and artifacts, and the extracted matching export. No authorised footage or licensed production GLB was found. No purchase or external generation was started. The six cinema files are illustrative JPEGs identified in the export manifest. Original publicly supplied business imagery remains available. Commercial rights to newly supplied footage, music, vehicle model, textures and environment maps must be documented before activation. The photographic studio remains the primary experience and the procedural schematic remains optional.

Browser inspection found that the dynamic optimizer stalled on some 390 px grille and aerial requests despite adjacent variants returning successfully. Those two source stills now ship as pre-encoded 430, 860 and 1376 px WebP derivatives with native responsive selection. Source JPEGs remain available. Other optimized images negotiate WebP.

### Shot specifications for production

| Target filename | Shot direction |
| --- | --- |
| `hero-highway-sunrise.mp4` and `hero-highway-sunrise.webm` | One 16-second cut. 0–4s wide Australian highway at low sunrise, 4–9s low parallel tracking on the prime mover and trailers, 9–13s wheel movement with natural road blur, 13–16s wider convoy composition returning to the opening horizon. Reserve the lower-left text area and keep the cab readable in a separate portrait crop. |
| `fleet-detail-cinematic.mp4` | 8–12 seconds from grille and headlight reflections to tyres and road surface. Match paint, livery, wheel motion and prime mover proportions across the cut. |
| `interstate-aerial.mp4` | 10–14 seconds from a safe distant aerial view into a parallel road move, followed by a sunset highway wide. Use genuine approved Australian locations and avoid implying a scheduled route from footage alone. |
| `fleet-maintenance-cinematic.mp4` | 10–14 seconds of safe depot loading and securement, followed by a separately staged maintenance inspection with the vehicle stationary. Exclude identifiable freight paperwork. |
| `aftab-bdouble-kenworth.glb` | Secure commercial rights and verified fleet reference before modelling. Deliver one self-contained GLB, with stable prime mover/trailer geometry, rubber and chrome PBR materials, and inspection hotspot positions that can be checked against the reference. |

Deliver muted H.264 MP4 with fast-start and a VP9 WebM hero alternative, 24–30 fps, desktop 16:9 and a standalone portrait hero composition. Keep text and logos out of the encoded overlay layer. Supply matching WebP posters. Before activation use `ffprobe -v error -show_format -show_streams FILE` and a full decode with `ffmpeg -v error -i FILE -f null -`. Review codec, aspect ratio, duration, visual continuity, and browser decode. Only then enable the matching manifest slots and verify offscreen pause, reduced motion and playback errors against the final binaries.

## Quote reliability and operational reconciliation

Local Redis 8 was run on a Unix socket with append-only persistence, synchronous writes, 32 MiB max memory and `noeviction`. The REST adapter was bridged to actual Redis commands via the local CLI. No external Redis instance was used. The integration test covers simultaneous acquisition, eight rejected retries, stale owner rejection, fingerprint mismatch, abandoned pending state, retention, and atomic rate limiting. Production still requires an approved isolated Upstash database and its REST configuration.

The API accepts JSON, rejects cross-site browser requests and keeps its streaming byte limit. On Vercel it reads the platform IP header and stores a digest in the rate-limit key. Environments without that trusted header share a conservative bucket. Distributed delivery also has an aggregate ceiling of 120 requests per ten minutes. No Redis error permits an in-memory production fallback.

For an abandoned or uncertain submission, record its public reference and timestamp in the controlled dispatch incident record. Check the provider dashboard and the authorised recipient mailbox. If matched, document receipt and coordinate a verified terminal-state update with the Redis operator. If acceptance cannot be established, keep the reservation and contact the customer by the agreed direct channel. Only consider a retry after explicit evidence that the provider rejected the original. Never delete pending or uncertain keys to make the form submit again. Monitor stored-key growth, max-memory use and Redis timeouts. Provide a production quota and background reconciliation ownership before launch.

Web3Forms is the approved provider. A documented JSON success flag is required. Real server-to-server calls require provider approval, a paid subscription and a safelisted server IP. Confirm fixed egress compatibility with the chosen Vercel setup before cutover. Use an owner-approved test destination and verify the matching reference in the recipient mailbox. Acceptance alone does not prove email receipt. No live request or paid service was initiated.

- [Web3Forms API contract](https://docs.web3forms.com/getting-started/api-reference)
- [Web3Forms server-side restrictions](https://docs.web3forms.com/getting-started/troubleshooting)

## Security and dependencies

Next.js stays at 15.5.29. The Next package pins vulnerable PostCSS 8.4.31. PostCSS is now pinned at 8.5.34 and that version is applied throughout the workspace with an npm override. The advisory set includes GHSA-qx2v-qp2m-jg93, GHSA-6g55-p6wh-862q, GHSA-fxqj-rqcc-2cmp and GHSA-r28c-9q8g-f849. The source-map disclosure findings require attacker-influenced CSS entering PostCSS, with the cited incomplete fix affecting use without a source filename. This application compiles repository CSS and has no user CSS processing endpoint. The XSS advisory also concerns generated CSS embedded in HTML. Updating the package removes the vulnerable implementation independently of current exposure. No forced audit upgrade was used.

Removed unused Gemini, Firebase CLI and Tailwind Typography packages. The supported Tailwind 4.3.5 update removes the vulnerable build-time tar dependency used by 4.1.11. Added an enforced production CSP restricting origins, framing, objects, navigation base and form targets. Inline scripts and styles remain allowed for the existing static Next hydration and animated styles. This is an origin policy and does not provide nonce-based inline script protection. Preview noindex, nosniff, frame denial and restrictive permissions remain active.

- [PostCSS incomplete-fix advisory and patched version](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp)

## Preview, production and rollback

1. After approval, create a new isolated Vercel project and set **Root Directory** to `redesign`. Use Next.js, Node 22.x, npm, `npm ci` and `npm run build`. The candidate-local `vercel.json` declares the preview defaults. No production domain should be associated.
2. Link from the existing worktree only after approval. From its root run `npx vercel link` and select the isolated project, then use `npx vercel deploy` for a preview. Verify the project and root before running either command. Keep `ALLOW_INDEXING=false`, leave live quote credentials unset and inspect the response header, robots file and canonical links on the resulting URL.
3. Production requires a separate authorised cutover. Confirm `WEB3FORMS_ACCESS_KEY`, `QUOTE_IDEMPOTENCY_REDIS_URL`, `QUOTE_IDEMPOTENCY_REDIS_TOKEN`, stable provider egress, and the owner-approved recipient test. Remove the candidate-local preview-only `ALLOW_INDEXING=false` override in the approved production configuration, then enable indexing through the Vercel production environment and explicitly authorise the deploy. Configure GA4 and Search Console only with owner-confirmed values. Verify apex-to-www behaviour, homepage metadata and schema, seven fragments, canonical aliases and the ten-route sitemap after cutover.
4. Keep the existing static Vercel deployment and its settings as the rollback target. If cutover fails, promote the previous static deployment, restore original project settings if changed, and verify home, sitemap, redirects and the original contact mechanism. Preserve any Redis enquiry state and reconcile uncertain items through dispatch.

No remote preview or production deployment was performed.

## Verification commands and evidence

From `redesign/` with Node 22.23.5 and npm 10.9.9:

```sh
npm ci
npm audit --omit=dev
npm audit --json
npm ls postcss
npm run lint
npm run typecheck
npm test
ALLOW_INDEXING=false npm run build
```

To include the real Redis coordination case, point `AFTAB_TEST_REDIS_SOCKET` at a dedicated local Redis Unix socket and, if needed, set `AFTAB_TEST_REDIS_CLI` to its CLI path. Run `npm test` with these variables in the test process only. Default test runs skip the Redis-server case when no dedicated socket is supplied.

The Redis integration run was supplemented by an append-only restart check that recovered its synthetic reservation keys. A memory-capacity probe rejected a new write and preserved the existing reservations under `noeviction`. The REST timeout regression kept an HTTP acknowledgement body incomplete on loopback and observed the configured abort. Existing mocked Web3Forms failures, rejection, interrupted body, timeout, malformed acknowledgement and acceptance were retained. A separate mock exercised the server-side Web3Forms URL and JSON fields and checked that the synthetic key was absent from the response.

### Recorded gates

- Clean npm install passed. Full and runtime npm audits each returned zero findings. `npm ls postcss` resolved Next.js and the CSS tooling to PostCSS 8.5.34.
- Lint, TypeScript, all 47 tests with real local Redis enabled, and the production build passed. The legacy site was kept at its verified Phase 5 baseline of 56 passing tests and a successful build.
- Captured 70 fresh full-page screenshots on the final standalone build, covering all ten pages at 320, 390, 430, 768, 1024, 1440 and 1920 px. The matrix had no navigation failures, console errors, horizontal overflow or unresolved visible imagery. All 20 axe scans reported zero automated violations. Contact sheets were visually reviewed at mobile and desktop sizes.
- Verified 25 internal links, all ten canonical routes, three legacy alias canonicals, seven legacy homepage anchors, preview CSP and noindex headers, the preview robots file, the redesign sitemap and mobile drawer focus wrap and restoration. The live apex still redirects to www and the live sitemap contains only the homepage.
- Verified form retention and reuse of an opaque retry key after mock failure, plus a changed key for different freight dimensions. Exercised the WebGL-disabled photo fallback and optional schematic with Chromium software WebGL.
- Warm-origin desktop/mobile screenshot matrix worst local LCP was 476 ms, with CLS 0. The separate 390 px run used 4× CPU slowdown, 150 ms latency, approximately 1.6 Mb/s down and 0.75 Mb/s up, and a cold browser cache. Worst LCP was 2,564 ms on Services and CLS was 0. That Services sample exceeded the 2.5 s target by 64 ms. Sampled form events peaked at 48 ms. Production INP and real-device GPU performance remain unmeasured.

Evidence is stored outside Git in `/home/abuba/aftab-phase6-qa/phase6-browser-evidence.zip`. The package includes the final screenshots, captured scroll and schematic demonstration, verification JSON and command outputs.

### Remaining release gates

- Provide the five verified video files and the licensed GLB. Their playback and actual model inspection are unverified because the production binaries are unavailable.
- Provision the production Redis service with an approved capacity and reconciliation owner. The local Lua and persistence results do not verify hosted REST credentials or provider network behaviour.
- Approve the Web3Forms server-side configuration and recipient test, including safelisted egress and delivery to the intended mailbox.
- Confirm the owner-controlled analytics and Search Console values and authorise the isolated Vercel preview before remote verification. No GA4, Search Console, Ads or production Vercel settings were changed.
