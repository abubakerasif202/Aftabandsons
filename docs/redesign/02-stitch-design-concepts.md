# Stitch design concepts

## Status: Stitch generation blocked

Project: `projects/11990929239107269425` ("Aftab Transport Premium Redesign"). Reading the project works. On 2026-12-08, four `generate_screen_from_text` calls timed out (three concurrent with Gemini 3.8 Flash, then one single, short prompt with 3.5 Flash-Lite). Repeated `list_screens` checks showed no new screens, although the project's `updateTime` moved to 2026-12-08T00:08:41Z. **No new Stitch concepts or screenshots exist.**

To retry, run the concepts below one at a time, in the Stitch web app or through MCP once generation responds.

The project's earlier screens and design system are from September. They include "NHVR Standards" titles and live "radar" status language that are not supported by supplied facts, so they are reference only.

## Concepts (written, not rendered)

| | A: Australian Road Legends | B: Mechanical Authority | C: Across the Continent |
| --- | --- | --- | --- |
| Idea | golden-hour automotive commercial | black studio engineering | aerial geography and corridors |
| Hero | full-bleed B-double, oversized headline | prime mover out of darkness | tiny truck on a vast highway |
| Signature move | editorial service spreads | inspection stage with hotspots | chapter journey with route map |
| Brand fit | high | medium (loses the road) | high |
| Conversion | high | medium (long inspection before services) | medium (long scroll before quote) |
| Mobile | strong with portrait crops | weak without a light fallback | map detail is hard at 360 px |
| Feasibility now | stills exist | blocked on a 3D model | needs aerial footage |
| Performance risk | video weight | 3D weight | video and map weight |

These ratings are design judgement, not measurements.

## Recommended direction

**A as the spine**, B's inspection stage as scene 04, C's route storytelling as scene 05.

## Visual proposal

`mockup/index.html` is a hand-built static mockup of the recommended direction, **not Stitch output** and not production code. Screenshots: `mockup/desktop-*.jpg`, `tablet-*.jpg`, `mobile-*.jpg` (1440, 768, 390). It uses the existing placeholder imagery, including the defects listed in `05`, and leaves the Australia map as a placeholder. It covers one direction only; B and C have no visuals.
