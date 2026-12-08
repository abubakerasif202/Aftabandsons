# Handover

## What changed

Hero (intro overlay and marquee removed), services spreads, inspection stage, Australia route map, safety rows, interlude, portraits, footer, three-group quote form, image branding fixes, preload, logo and favicon. Web3Forms behaviour, contact details, SEO tags and dependencies are unchanged. No `vercel.json`, domain or environment changes.

## Before merging: owner to confirm

1. Are the trucks painted "Aftab and Sons Transport" real? They appear in the interlude (`fleet-outback`) and the social image (`fleet-convoy`).
2. Is the tyre maker's lettering on the chassis picture acceptable?
3. These claims are still on the site and unconfirmed: "Scheduled commercial linehaul", the Hume, Pacific, Newell and Sturt callout, route "M31 / M1 / A15 / A8" tags, comprehensive pre-trip checks and driver rest management.
4. The seven inspection descriptions are new, generic copy. Check "Highway transit discipline" in particular.

## Later, with separate approval

- Make `www` the primary domain (canonical mismatch).
- Cache and security headers in `vercel.json` (see `07`).
- Real photos and video; a licensed 3D model (`06`).

## Release and rollback

Check the preview, send one real test enquiry yourself, then merge. Roll back by reverting the merge or promoting the previous Vercel deployment.
