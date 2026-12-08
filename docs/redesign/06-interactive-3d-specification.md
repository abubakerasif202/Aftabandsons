# Interactive 3D specification

## Blocker

No photorealistic, licensed truck or B-double model exists in the repository. A truck built from primitive shapes is ruled out by the brief. Real-time 3D cannot start until one of these is approved:

| Option | Cost | Trade-off |
| --- | --- | --- |
| Licensed marketplace model | paid | fastest route to quality; needs optimisation and a licence that allows web delivery |
| Commissioned model of the company's truck | paid, higher | authentic; longest lead time |
| Openly licensed model | free | photoreal B-doubles are unlikely; licence must be checked |

## Release 1: static inspection stage

- One photograph per view, crossfaded, with gold hotspot buttons.
- Seven subjects as real buttons and a matching text list; no hover-only content.
- Text lives in `site.js` and renders in the prerendered HTML.
- Labelled "Illustrative".

This is also the permanent fallback once 3D exists.

## Release 2: real-time stage (after model approval)

- `three` and `@react-three/fiber` (confirm React 19 compatibility at install), loaded with `React.lazy` only when `#fleet` is near the viewport and the user opens the 3D view.
- GLB with Meshopt geometry and KTX2 textures; model 3 MB or less, lazy chunk 250 KB gzip or less.
- Views: full vehicle, coupling, brakes, wheels, trailers. Keyboard operable, with "Back to full view".
- Pixel ratio capped at 1.5 on desktop and 1.25 on mobile; render on demand; pause off-screen; dispose on unmount.
- Fall back to the static stage on no WebGL, context loss, load error, data saver or low-end device. Reduced motion: camera cuts instead of moves.

## Hard rule: prerender safety

`scripts/build-prerender.js` renders the whole app in Node. 3D, video and any `window` or `document` access must stay out of the render path (load in effects only). Breaking this breaks the production build.
