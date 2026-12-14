# Web tells

Added to the generic catalog (`_shared/craft/anti-slop.md`). Soft unless marked. Add the ones relevant to the surface to the Avoid list.

## Platform

- div-buttons (Hard, `UX-H3`, `div-button`)
- outline removed with no replacement focus ring (Floor: `kernel/rules.md` → Floors)
- a fake `<select>` rebuilt from divs
- tooltips holding essential information
- auto-advancing carousels
- viewport-only breakpoints for components
- fixed headers that cover focused elements (Floor: `kernel/rules.md` → Floors)
- a mobile-web bottom bar without labels (Hard, `UX-H13`)

## Responsive

`apps/web/responsive.md`. Calibrating checks in brackets.
- a design shown at one width only; a desktop layout squeezed onto a phone, or a phone column stretched across 1920 px
- sideways scroll at a device-set width (◐ `page-overflow`); a fixed width wider than a phone (◐ `fixed-wide-width`)
- running text past 80 characters per line on large screens (◐ `long-line`); spare width filled with bigger cards
- actions or details shown only on hover (◐ `hover-only`); touch decided by width instead of `pointer` and `hover`
- a full-height hero on `100vh` alone (◐ `vh-no-dvh`); sticky bars stacked on a phone
- a data table shrunk to unreadable columns on phone instead of priority columns or cards

## Application UI

- a row of KPI cards with invented green up-arrow percentages; a sparkline on every card
- decorative donut charts
- sidebars of identical icon-and-label rows with no hierarchy

## AI chat

- a purple sparkle assistant avatar
- gradient "AI" borders
- generic suggestion chips

## Marketing and content

- the stock section sequence and the hero metric layout (generic catalog → Layout)
- archetype slop guards (each archetype's own line in its surface file)
