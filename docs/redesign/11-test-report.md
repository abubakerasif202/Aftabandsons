# Test report

2026-12-08, head `e53d9f2`.

| Check | Result |
| --- | --- |
| `yarn test --watchAll=false --runInBand` | 56 of 56 (baseline 37) |
| `yarn build` | compiled |
| `node scripts/check-prerender.js` | 23 strings visible |
| Widths 360, 390, 430, 768, 1024, 1280, 1440, 1920 | no element overflow, no broken images, no console errors |
| Hero actions not covered: 320x568, 360x640, 375x667, 390x844, 844x390, 768x1024, 1366x650, 1440x900 | all clear (fixed after verification) |
| Quote form against a mocked Web3Forms endpoint | 13 contract fields sent; service preselected; botcheck sends nothing; one request on repeated Enter; timeout and error messages shown |

An independent verifier reviewed the branch and found one blocker (hero actions hidden on short screens), fixed in `e53d9f2` and rechecked in the browser. One verifier form probe may have hit a leftover mock from an earlier session; the S8 evidence comes from a fresh browser context.

**Not done:** real form delivery, Safari and Firefox, physical devices, screen reader testing, the Vercel preview.

## Advisories left open

- Fleet panel uses `aria-hidden` inside `aria-live`; announcements are untested.
- Route options are `role="button"` containing a heading (existed before).
- Adelaide map label slightly covers its hub marker.
- Gold hero eyebrow may be low contrast over the sky on small screens.
- `check-prerender.js` is run by hand, not by the build or CI.
