# Cinematic storyboard

Status: approved 2026-12-08 (stills first, no paid media or 3D, intro removed).

Copy comes from `frontend/src/constants/site.js` and the current components. No new business claims. Anchor IDs stay as they are.

| # | Scene (anchor) | Picture | Motion | Mobile | Release 1 source |
| --- | --- | --- | --- | --- | --- |
| 01 | Australia Keeps Moving (`#home`) | Full-viewport golden-hour B-double; "Moving" in red | Slow push on poster; video fades in when supplied | Portrait crop, still only | `hero-bdouble-convoy` only after "Western Express" and the maker badge are removed, or a replacement |
| 02 | The scale of Australia | Long road, wide landscape | Parallax; a gold line draws into scene 03 | Single still | `service-interstate-freight` |
| 03 | Freight services (`#services`) | Four full-width alternating spreads, one per service | Directional image reveal | Image, then text, natural scroll | `service-*` (branding issues, see manifest) |
| 04 | Engineered for the Long Haul (`#fleet`) | Black studio inspection stage, gold hotspots | Crossfade between views | Hotspots become a list under the picture | `fleet-chassis-engineering` |
| 05 | Connecting Australia (`#routes`) | Accurate Australia outline with four corridors | Route draws on selection | Corridor list first, map second | New SVG from Natural Earth (public domain) |
| 06 | Foundations of Reliability (`#safety`) | Editorial rows over close-up imagery | Quiet reveals | Stacked rows | New close-ups needed; do not use `safety-road-inspection` |
| 07 | On Every Road | Twilight full-bleed interlude | Parallax | Fixed crop | `fleet-outback` |
| 08 | Built on People (`#about`) | Asymmetric editorial portraits, names only | Reveal | Stacked portraits | `owner-1`, `owner-2`, unaltered |
| 09 | Let's Move Your Freight (`#contact`) | Dusk road behind a solid form panel | None on inputs | One column, sticky call and quote bar | `contact-highway-dusk` |
| 10 | Closing (footer) | Twilight horizon, logo, links, contact, credit | None | Stacked | existing footer content |

## Scene rules

- **01:** buttons "Request a Freight Quote" and "Explore Our Services" are visible on first paint. The marquee and the animated truck icon are removed.
- **03:** each spread keeps its description and an enquiry link that preselects the service, as today.
- **04:** labelled "Illustrative". Subjects: coupling and turntable, air brakes, tyres, trailer configurations, load restraint, maintenance, highway transit discipline.
- **05:** keeps "Availability and scheduling are confirmed for each enquiry" and the "not live vehicle locations" notice.
- **09:** one page, three visual groups (you, journey, freight). No multi-step wizard: it adds state and failure points to a short form.

## Composition target

The brief asks for 77% media storytelling, 18% interactive 3D and 5% conventional UI as creative emphasis. These are art-direction targets, not measurements. Release 1 does **not** meet the 3D share unless a licensed model is approved (see `06`).
