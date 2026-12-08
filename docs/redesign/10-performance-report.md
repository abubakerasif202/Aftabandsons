# Performance report

Mobile Lighthouse (simulated throttling), median of 3, 2026-12-08. Both builds were made locally and served by the same uncompressed static server, so compare the two columns with each other, not with the live figures in `01`.

| Metric | Baseline `6b80c4e` | Redesign `ca2ce07` |
| --- | --- | --- |
| Performance score | 57 | 95 |
| Largest Contentful Paint | 8.63 s | 1.82 s |
| First Contentful Paint | 2.11 s | 1.82 s |
| Total Blocking Time | 392 ms | 171 ms |
| Cumulative Layout Shift | 0 | 0 |
| Transferred bytes | 2.14 MB | 1.36 MB |
| JS, gzip | 137.69 KB | 134.21 KB |
| CSS, gzip | 14.21 KB | 13.32 KB |

Not measured: INP (needs field data) and the deployed preview. Re-run on the Vercel preview before release.
