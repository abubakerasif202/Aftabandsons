# Accessibility report

Local production build, 2026-12-08. Automated and scripted checks only: no screen reader or manual WCAG 2.2 audit was done.

| Check | Result |
| --- | --- |
| Lighthouse accessibility | 100 (baseline 97) |
| Horizontal overflow at 360, 390, 430, 768, 1024, 1280, 1440, 1920 | none |
| Visible text under 12 px | none |
| Targets under 44 px high | none after the desktop nav fix |
| Reduced motion | no running animation longer than 50 ms |
| Console errors or warnings | none |
| Quote form validation | inline `role="alert"` errors |

Still open: manual keyboard and screen reader pass, and text contrast over photography (not measured).
