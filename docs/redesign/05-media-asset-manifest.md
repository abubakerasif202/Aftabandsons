# Media asset manifest

## Provenance warning

The repository holds no video, no licence records and no shoot data. The truck imagery appears to be AI-generated: titles in the Stitch project match the style, and several pictures contain invented company names. **The owner needs to confirm what is real.** Until then, none of it should be presented as the company's fleet.

## Existing assets (`frontend/public/assets/`)

| Asset | Size (px) | Used | Observed issue | Decision |
| --- | --- | --- | --- | --- |
| `hero-bdouble-convoy` | 1376x768 | hero | retouched: other business name and maker badges removed | replace with a real photo when available |
| `service-truck-transport` | 1200x896 | services | retouched: invented brand and badges removed | replace with a real photo when available |
| `service-b-double` | 1200x896 | services | generic; alt implies company vehicle | keep temporarily |
| `service-local-deliveries` | 1200x896 | services | generic | keep temporarily |
| `service-interstate-freight` | 1200x896 | services | generic | keep |
| `fleet-chassis-engineering` | 1376x768 | inspection stage | tyre maker lettering (Michelin) still visible | confirm acceptable or replace |
| `fleet-outback` | 1774x887 | interlude | shows trucks painted "Aftab and Sons Transport"; reality unconfirmed | **owner to confirm** |
| `fleet-convoy` | 1672x941 | social (OG) image | company livery; reality unconfirmed | **owner to confirm** |
| `fleet-depot`, `fleet-lineup`, `fleet-local`, `fleet-interstate` | 1672x941 | not seen in components | imply a large fleet and depot | do not use without confirmation |
| `safety-road-inspection` | 1200x670 | not rendered | shows other company names and brands | do not use |
| `contact-highway-dusk` | 1376x768 | contact | none | keep |
| `owner-1`, `owner-2` | portrait | about | none | keep unaltered |
| `logo-horizontal.webp` | 720x240 | header, footer | resized from 2172x724, 346 KB to 57 KB | done |
| `favicon.ico` | 16-48 | head | rebuilt from `favicon.png` | done |
| `ab-digital-solutions-footer` | 672x309 | footer credit | none | keep |

## Shot list (to film or license)

Preferred source: the company's own trucks. Landscape 16:9 and a 4:5 safe area, no sound required.

1. Aerial highway establishing shot (8 s)
2. Prime mover tracking shot, low angle (6 s)
3. B-double side pass at golden hour (6 s)
4. Grille, wheel and tyre close-ups (stills or 4 s)
5. Turntable and coupling close-up
6. Pre-trip check by the actual driver
7. Load restraint detail
8. Twilight road, rear tail lights

Left-hand traffic, Australian road markings, no third-party branding, no readable number plates without consent.

## Delivery specification

| Item | Budget | Loading |
| --- | --- | --- |
| Hero poster | desktop 180 KB, mobile 90 KB (AVIF/WebP, JPEG fallback) | preloaded, high priority |
| Hero video | 8-12 s loop, 1080p, 4 MB or less, MP4 + WebM, muted | after load, desktop only, never with data saver or reduced motion, pause control, paused off-screen |
| Section stills | 200 KB or less, responsive `srcset` | lazy |
| Poster for each video | same budget as stills | immediate fallback |

Every added asset gets a row here with source and licence before it is merged. Audio is out of scope for release 1.

## Map data

| Asset | Source | Licence |
| --- | --- | --- |
| `frontend/src/constants/australiaOutline.js` | Natural Earth 1:50m admin-0 countries, `github.com/nvkelso/natural-earth-vector` (source SHA-256 `3E458FC036AD0A66411F2C1E6CAC49C5D7BFB81CB1123BC513B22511A2B7FDEB`) | public domain |
