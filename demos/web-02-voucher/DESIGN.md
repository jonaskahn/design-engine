---
version: alpha
name: Voucher
description: Specimen catalogue for the Alder Ridge University Herbarium (sample product, sample data).
colors:
  primary: "#3B5929"
  primary-ink: "#263B1A"
  primary-tint: "#D7E5C9"
  primary-wash: "#EAF1E1"
  surface: "#FFFFFF"
  surface-band: "#F4F6F8"
  surface-nav: "#E8ECF0"
  surface-panel: "#F1F4F7"
  surface-panel-deep: "#E4E9EE"
  border: "#C3CCD5"
  on-surface: "#17202A"
  muted: "#4D5A68"
  attention-ink: "#6A4300"
  attention-bg: "#FAEBC2"
  attention-line: "#B58208"
  focus: "#1F5AA6"
  sheet-paper: "#EDE5CF"
typography:
  display:
    fontFamily: Newsreader
    fontSize: 26px
    fontWeight: 600
    lineHeight: 30px
  binomial:
    fontFamily: Newsreader
    fontSize: 16px
    fontWeight: 500
    lineHeight: 18px
    fontFeature: italic
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  label-slip:
    fontFamily: Courier Prime
    fontSize: 4px
    fontWeight: 400
rounded:
  sm: 4px
  md: 6px
spacing:
  sm: 8px
  md: 12px
  lg: 16px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    height: 34px
  row-selected:
    backgroundColor: "{colors.primary-tint}"
    height: 46px
  status-needs-determination:
    backgroundColor: "{colors.attention-bg}"
    textColor: "{colors.attention-ink}"
    rounded: "{rounded.sm}"
---

## Overview
Library: none (demo) · Status: draft · Direction: "The determination slip"

A sovereign curator's tool: compact rows, keyboard paths, cool slate chrome. The only warm, textured object on screen is the herbarium sheet in the detail panel, so the eye goes to the specimen.

## Colors
Source: palette traced to the subject. Moss `#3B5929` is chlorophyll in a pressed leaf (the sheet's own greens), `attention-bg` ochre is the yellowed edge of a determination slip, `sheet-paper` is archival rag paper. UI neutrals are cool slate on purpose so the sheet is the warm object. Contrast checked in-page: every text/background pair at 4.5:1 or better.

## Typography
Newsreader (OFL, italic + roman) for taxon names and headings: binomials are set italic, authority abbreviations roman in the UI face. Atkinson Hyperlegible Next (OFL) for the UI, chosen for letterform clarity at 14 px in dense tables; tabular numerals on. Courier Prime (OFL) appears only inside the sheet illustration (typed labels and the accession stamp).

## Layout
Three regions: left navigation 196 px, table fluid, fixed detail panel 384 px. Row height 46 px (two-line cells). Spacing from 4/8/12/16.

## Elevation & Depth
Tonal steps only: nav `#E8ECF0`, panel `#F1F4F7`, panel foot `#E4E9EE`, table on white with a full 1 px border. No shadows except the sheet's own paper edge.

## Shapes
4 px (badges, kbd) and 6 px (buttons, inputs, nav pills, table frame).

## Components
Table with sort headers, row checkbox, selected row (tint + full 2 px outline + bold accession), status cells with icon + text, filter chips with remove buttons and a "Clear all filters" link, kbd hints, tooltip with shortcut, determination slips list, pigeonhole diagram.

## Motion
Background colour change 90 ms on hover; nothing else moves. Reduced motion: no transitions (guarded by `prefers-reduced-motion: no-preference`).

## Screens
- `index.html` — Specimens, ARU 0047921 selected. Render: `assets/demo/web-02-voucher.png`.

## Anti-slop ledger

**Signature:** the herbarium sheet itself, drawn in SVG in the fixed detail panel (pressed Gaultheria shallon, gummed straps, typed collector label, two determination slips, accession stamp, barcode, colour card, fruit packet), paired with the table's italic-binomial taxon column with authority abbreviations.

**Rejected defaults (next default it slides to, and what replaced it):**
- KPI card row over the table (→ stat tiles): counts live in the header line and nav.
- Sidebar of identical icon rows (→ icon rows under one heading): two labelled groups, a nested "Specimens" sub-list, a count badge on the queue only.
- Cream and terracotta archive look (wave 2): paper warmth confined to the sheet; UI is cool slate.
- Inter / Geist / Fraunces / Instrument Serif reflex: Atkinson Hyperlegible Next + Newsreader + Courier Prime, each by role.
- Stock photo of a plant (→ placeholder gradient box): hand-built SVG sheet.
- Active-nav left stripe or underline (→ top stripe): tonal pill.
- Status by colour dot only (→ coloured text): icon + text on every status.

**Conventions:** Tasks: 1 find a specimen, 2 confirm or revise a determination, 3 record a loan. Posture: sovereign, expert, compact (brief). Skeleton kept: persistent left navigation with `aria-current`, search + filters in a top row, sortable table, list-detail with a fixed right panel, primary action trailing in the group, explicit buttons. Skin slots: type, the sheet, palette, binomial typography.

**Deliberate exceptions:**
- `one-sided-divider`: none used.

## Do's and Don'ts
Do:
- Set Latin binomials in italic serif, authority in the roman UI face.
- Carry every status with icon + text; keep the ochre slip colour for "needs attention" only.
- Show shortcut hints (`/`, `N`, `D`, `L`, `P`, `Z`) beside actions and in tooltips.
- Keep UI neutrals cool; let the sheet be the only warm object.

Don't:
- Add KPI tiles, sparklines, or decorative charts above the table.
- Mark the current nav item with a stripe or underline; use the tonal pill.
- Use one-sided borders, emoji icons, invented people, or stock photography.
- Use cream plus terracotta chrome, or the Inter/Geist/Fraunces reflex faces.
- Put essential information only in a tooltip.
