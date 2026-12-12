---
version: alpha
name: Voucher
description: Specimen catalogue for the Alder Ridge University Herbarium, a dark light-table where herbarium sheets are the only bright objects (sample product, sample data).
colors:
  primary: "#8DB4E2"
  primary-ink: "#0C1B2E"
  primary-deep: "#16314D"
  primary-line: "#3E6694"
  table: "#0E1215"
  surface-bar: "#151A1F"
  surface-panel: "#1A2127"
  surface-raised: "#222A32"
  surface-raised-2: "#2A343D"
  border-control: "#6B7783"
  on-surface: "#E7EAED"
  muted: "#A3AEB9"
  attention: "#F2A0AB"
  attention-bg: "#2E1A1F"
  attention-line: "#C4596B"
  focus: "#B7D2F2"
  sheet-paper: "#ECE4CE"
typography:
  display:
    fontFamily: Libre Caslon Text
    fontSize: 22px
    fontWeight: 400
    lineHeight: 28px
  binomial:
    fontFamily: Libre Caslon Text
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    fontFeature: italic
  body:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  caption:
    fontFamily: Archivo
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  identifier:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
rounded:
  sm: 4px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.sm}"
    height: 32px
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    height: 32px
  plate-selected:
    backgroundColor: "{colors.primary-deep}"
    rounded: "{rounded.sm}"
  queue-card-attention:
    backgroundColor: "{colors.attention-bg}"
    textColor: "{colors.attention}"
    rounded: "{rounded.sm}"
---

## Overview
Library: none (demo) · Status: draft · Direction: "The light table"
Market: global default · Density: compact · Icon set: Phosphor Icons, regular (outline) weight, MIT: a plain 1.5 px-class outline set whose forms stay legible at 16 px on dark, chosen instead of the Lucide default · Text direction: ltr

A sovereign curator's tool, used for hours with a keyboard. The housing is near-black cool steel; the specimen sheets, drawn on archival rag paper, are the only bright objects on screen, as on a light table. Navigation is a top bar of workspaces (no sidebar); the main surface is a plate gallery with a determinations tray under it and a specimen inspector on the right.

## Colors
Source: palette traced to the subject. The table and panel steels are a light table's powder-coated housing (cool, near-black, tone steps not shadows). Cyan `#8DB4E2` is cyanotype, the Prussian-blue print process botanists used for plant sheets (Anna Atkins), lifted to read on dark; it is the one accent (primary action, selection, current tab). Attention `#F2A0AB` on `#2E1A1F` is madder lake, the rose-red of a curator's annotation pencil, used only for "needs determination" and the queue count. `sheet-paper #ECE4CE` and the sheet's greens, strap cream and carmine stamp exist only inside the sheet illustrations. Text `#E7EAED` on `#0E1215` is a near-white on a near-black (no pure black/white pair). Every text pair measures 4.5:1 or better; status never relies on hue alone (icon plus word).

## Typography
Roles, not a reflex set. Libre Caslon Text (OFL): the Linnaean tradition of printed binomials; taxa are always italic, authorities roman in the UI face. Archivo (OFL, variable width and weight): a grotesque with a wide wordmark cut for UI and data; tabular numerals. IBM Plex Mono (OFL): accession numbers and keyboard hints only, like the typed numbers on a label. Compact ramp: 22 display, 14 body and UI, 13 caption and metadata, 12 key hints only.

## Layout
Archetype: dense ops console bent into a gallery workspace (layouts/application.md #4, with #1's list-detail inspector). Regions: 48 px top bar with workspace tabs / main stage (title row, search + filters, active chips, plate gallery, determinations tray) / 400 px inspector with a pinned action foot. Spacing steps 4, 8, 12, 16, 24. In-group gaps are 4 or 8; gaps between groups are 16 or 24. Below 1100 px the inspector narrows to 360 and the third queue card drops; below 760 px everything stacks to one column.

## Elevation & Depth
No shadows on the interface. Surfaces step by tone: table, bar, panel, raised, raised-2. The only drop shadow is the soft lift of pressed plants inside the sheet illustrations.

## Shapes
4 px radius on controls, chips, plates and cards; plates themselves are square-cornered paper. One 24 px circle (the selection mark on a plate).

## Components
Index: button (primary, secondary, ghost, quiet, icon), search field, segment (plate size), chip with remove, plate tile (default, hover, selected, needs-determination, scan-failed), queue card (default, attention), slip (current, superseded), pigeonhole locator, key hint. Targets 28 to 32 px high (24 px floor).

## Motion
Background-colour changes of 90 ms on hover; no entrance motion; reduced-motion removes them. See brief.md.

## Screens
| screen | file | status |
|---|---|---|
| Light table (plates, queue, inspector) | index.html | built |

## Anti-slop ledger
- Signature: the pressed *Gaultheria shallon* sheet, plus fourteen more illustrated sheets, as the lit plates of the gallery; sheets are the only bright, warm objects on a dark housing.
- Rejected defaults (next default): sidebar + table (→ top workspace tabs + plate gallery); light theme (→ dark light-table housing); moss green (→ cyanotype blue, madder rose); Newsreader + Atkinson (→ Libre Caslon, Archivo, Plex Mono); Lucide (→ Phosphor); KPI row (→ counts in tabs).
- Conventions kept: top navigation with `aria-current`, search with `/`, filter chips with clear, selection with persistent inspector, primary action trailing in the title row, native inputs and buttons.
- Tasks: 1 find a specimen (search, filter, plates), 2 settle a determination (queue tray, history, Add determination), 3 record a loan (Mark for loan). Posture: sovereign, compact.

Deliberate exceptions:
- `tight-padding`: .case span — pigeonhole cells are fixed 28 x 24 locator squares with a centred 12 px number (a drawing of a case, not a text box) · brief · 2026-12-12
- `tight-padding`: li.slip — determination slips use 8 px vertical padding in compact density to keep three slips visible without scrolling the inspector · brief · 2026-12-12
- `tight-leading`: p.name — 22 px heading at 26 px leading (1.18); headings may be tighter than body (comfort.md principle 4) · brief · 2026-12-12
- `small-text`: key hints and pigeonhole numbers 12px — mono key caps and locator cells, not running text; above the compact absolute floor of 11 · brief · 2026-12-12
- `tight-padding`: a.tile — the tile is a 4 px hit-area frame around a bright sheet plate (a frame, not a card with text inside); 8 px between plates carries the grouping · brief · 2026-12-12
- `tight-padding`: .chip button — the remove icon button is a 24 px square target (the 24 px web floor) with 4 px padding; the icon is 16 px · brief · 2026-12-12
- `tight-padding`: .btn.sm — 28 px secondary buttons inside queue cards and failed plates keep 4/8 padding, which is the compact control floor · brief · 2026-12-12

## Do's and Don'ts
- Do keep sheets the only warm, bright objects; keep UI chrome cool and dark.
- Do set every taxon in italic Libre Caslon, authorities roman.
- Do separate groups by space (16 to 24 px) and keep in-group gaps at 4 or 8 px.
- Do carry status with an icon and a word, never colour alone.
- Don't add a sidebar, a stat-tile row, or a table back as the main surface.
- Don't use one-sided rules, left stripes or borders as dividers; use tone and space.
- Don't use shadows, glass, gradients or glow on the interface surfaces.
- Don't use the reflex font set or the Lucide default; don't use pure black on pure white.
- Don't put invented proof, avatars or fake urgency in the product.
