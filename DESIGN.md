# CHEM7012 design system

Editorial, textbook-first. The app should read like a well-set printed
chemistry text that happens to be interactive — not a SaaS landing page.

## Tokens (src/styles/app.css)
- Paper `#f7f8f5`, surface `#ffffff`, ink `#191d1a`, muted `#454f49`,
  hairline rule `#dde2da`, one accent: deep green `#0f5e52`.
  Dark and sepia themes redefine the same roles; layout never changes.
- Semantic colours (gold/emerald/rose, keyword colours) are muted and used
  only where they encode meaning: exam priority, correctness, definitions.

## Type
- Reading: Source Serif 4 (notes, PYQ text, chapter titles), 17px+, 72ch max.
- UI: IBM Plex Sans (sidebar, controls, labels). Sentence case.
- Mono: IBM Plex Mono, only for technical data (unit numbers, readouts).

## Rules
- Hairlines and whitespace separate content; cards only for discrete,
  actionable objects. One radius scale (8px surfaces, 6px controls, 4px tags).
- Shadows only on true overlays (drawer, modal, floating tutor button).
- No gradients, glass, glow, emoji icons, pill-everything, or rainbow units.
- Motion explains user-caused state change only: 160ms,
  `cubic-bezier(0.33,1,0.68,1)`; reduced-motion gets a complete static state.
- Print stylesheet strips chrome; notes print as clean documents.

Distilled 2026-12-23 from 79 researched design sources (skills, UI libraries,
showcases, component/animation repos); full audit in the maintainer's
non-ai-sloppy-ui skill and research notes.
