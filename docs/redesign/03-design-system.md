# Design system: Australian Industrial Luxury

Status: approved 2026-12-08 (stills first, no paid media or 3D, intro removed).

Tokens below were checked against `design_guidelines.json` and the live components. Where the brief and the source differ, the source value wins unless noted.

## Colour

| Token | Value | Use | Note |
| --- | --- | --- | --- |
| `carbon` | `#0A0A0A` | page background | matches source |
| `graphite` | `#141414` | surfaces, form fields | brief proposed `#171717`; keep the existing value |
| `gold` | `#D4AF37` | fine rules, labels, hotspots, route lines | 9.42:1 on carbon |
| `red` | `#C81010` | primary action fill, headline emphasis | see contrast rule |
| `red-hover` | `#A00D0D` | action hover | matches source |
| `silver` | `#C0C0C0` | hairlines, secondary text | 10.88:1 on carbon |
| `white` | `#F5F5F5` | body and display text | brief value; source uses `#FFFFFF` |
| `muted` | `#A1A1AA` | supporting text | 7.19:1 on graphite |
| `error` | `#FF6464` | form errors | 6.37:1 on graphite |

`#080808` (Obsidian) is dropped: it is not distinguishable from carbon.

**Contrast rule.** Red text on carbon is 3.34:1 and on graphite 3.1:1. Both fail WCAG AA for normal text. Use red text only at 24 px and above (or 18.66 px bold). White on red is 5.94:1 and passes. The current fleet "Operational Standards" label (10 px, red) breaks this rule.

Tokens become CSS custom properties and Tailwind theme colours, replacing repeated hex literals.

## Type

Bebas Neue (display) and Manrope (body), both unchanged.

| Role | Size |
| --- | --- |
| Hero | `clamp(4rem, 2rem + 11vw, 13rem)`, line height 0.86 |
| Scene headline | `clamp(2.75rem, 1.5rem + 5.5vw, 7.5rem)`, line height 0.92 |
| Sub-head | `clamp(1.75rem, 1.4rem + 1.4vw, 2.75rem)` |
| Body | `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)`, max 62ch |
| Label | 12 px minimum, 0.2em tracking |

The current site uses 10 px and 11 px labels; the new minimum is 12 px.

## Layout

- Edge-to-edge media. Text sits on a 12-column grid with a wide left margin and deliberate negative space.
- Square corners. 1 px silver hairlines instead of boxes.
- No card grids for services or safety. Corner brackets, shine sweeps, pinging dots and hover lifts are removed.
- Every scene defines its own mobile crop and order.

## Motion

One engine: Framer Motion (already installed), plus CSS for hovers.

- Crossfades, directional reveals, slow parallax, route line drawing.
- No scroll hijacking, no intro overlay, no looping marquee.
- Content is visible in the prerendered HTML. Animation never starts essential text or actions at `opacity: 0`.
- `prefers-reduced-motion` removes parallax, video autoplay and camera moves.

## Controls

- Primary: red fill, white Bebas Neue. Secondary: silver hairline on carbon.
- Targets at least 44 x 44 px. Gold 2 px focus ring.
- No information available on hover only.
