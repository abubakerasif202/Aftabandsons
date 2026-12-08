# Cinematic freight experience

Objective: redesign the homepage per `docs/redesign/`. Branch `feat/cinematic-freight-experience`, single draft PR. Delivery strategy: `single-pr` (the brief asks for one draft PR).
Runner: `yarn test --watchAll=false --runInBand` and `yarn build` in `frontend/`.

## Specs

- S1 Defaults approved by the owner: "still images first, no paid media or 3D, intro animation removed, and the \"Western Express\" image fixed first". "This would not cover domain or `vercel.json` changes, or a production deploy."
- S2 Design system: `docs/redesign/03-design-system.md`. Scenes: `docs/redesign/04-cinematic-storyboard.md`.
- S3 Hero headline "AUSTRALIA KEEPS MOVING" with red "MOVING"; actions "Request a Freight Quote" and "Explore Our Services", visible on first paint, including above the mobile bar.
- S4 Four services as full-width editorial spreads; each enquiry link preselects its service.
- S5 Static inspection stage labelled "Illustrative"; subjects: coupling and turntable, air brakes, tyres, trailer configurations, load restraint, maintenance, highway transit discipline. Keyboard operable; text always in the DOM.
- S6 Accurate Australia map with the four existing routes; keeps the "not live vehicle locations" notice and "Availability and scheduling are confirmed for each enquiry".
- S7 Safety rows, interlude "On Every Road, Australia Keeps Moving", portraits with names only, closing footer with existing contacts and credit.
- S8 Quote form contract unchanged (`docs/redesign/01`, "Quote form contract"); one page, three visual groups.
- S9 Preserve anchors, SEO tags, JSON-LD, prerendered H1 and service/route text. No `window`/`document` access during render. No invented business claims. No new dependencies.

## Tasks

| ID | Work | Specs | Route | Status | Commit |
| --- | --- | --- | --- | --- | --- |
| T1 | Image branding and alt text | S1, S9 | inline | done (RED then 38/38) | 22c3c83 |
| T2 | Tokens, hero, header; remove intro and marquee; split tests | S2, S3, S9 | inline | done (RED 2 failed, then 39/39; prerender check) | bb9d27a + next |
| T3 | Services spreads | S4 | delegated (parallel) | done (RED 1, then 4/4) | ca2ce07, e53d9f2 |
| T4 | Inspection stage | S5 | delegated (parallel) | done (RED 5, then 7/7) | ca2ce07 |
| T5 | Route map | S6 | delegated (parallel) | done (RED 6, then 14/14) | ca2ce07 |
| T6 | Safety, interlude, about, footer | S7 | delegated (parallel) | done (RED 5, then 9/9) | ca2ce07 |
| T7 | Quote section restyle | S8 | inline | done (RED 2, then 6/6) | de6d525 |
| T8 | Preload, favicon, logo weight | S9 | inline | done (build, Lighthouse) | 2b26b24 |
| T9 | Verification, reports 08-12, draft PR | all | delegated verifier + inline | done (verifier: 1 blocker fixed; reports 08-12) | e53d9f2 + docs |

## Log

- L1 (2026-12-08): the owner's brief "Cinematic Website Redesign, Claude Code Master Execution Brief"; approval reply to the default-set question: "yes".
- L2: hero and truck-transport images retouched locally (third-party lettering and badges removed); patches checked at 6x zoom (162aa37). Risk: item 6 (images have no automated check). Assess: medium, under budget.
- L3: T3 also builds storyboard scene 02 (scale of Australia). Shared classes: scene-wrap, type-*, btn-*; colours carbon, graphite, gold, brand, silver, snow, steel, danger. Writers do not edit site.js, index.css, tailwind config or App.js.
- L4: route and safety copy still carries claims awaiting owner confirmation (docs/redesign/07); unchanged.
- L5: verifier blocker (S3, short screens) fixed in e53d9f2 and rechecked in a browser. Branch assess: medium, review not due. Risk: item 6 (layout and map accuracy have no automated check).
- L6: owner: "merge and change vercal". Approves merge, vercel.json headers and www as primary domain. Rollback deployment dpl_4RVK9EQa6ig9H4heiKFGoHH86dU4. Risk: item 5.
