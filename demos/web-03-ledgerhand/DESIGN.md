---
version: alpha
name: Ledgerhand
description: Ask-the-books assistant for small-firm bookkeepers; every answer is a worksheet with ledger-folio source references.
colors:
  primary: "#8cc4f4"
  accent: "#83bef0"
  accent-tint: "#193043"
  accent-ink: "#091018"
  surface: "#161513"
  surface-rail: "#0f0e0c"
  surface-panel: "#1b1917"
  surface-raised: "#211f1c"
  surface-band: "#282522"
  surface-hover: "#2e2b28"
  on-surface: "#eeede8"
  on-surface-2: "#d0cdca"
  muted: "#aeaaa5"
  border: "#433f3b"
  border-strong: "#837f7b"
  error: "#f97676"
  error-tint: "#451819"
  error-line: "#d95256"
typography:
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  answer:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
  title:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 17px
    fontWeight: 700
    lineHeight: 24px
  figure:
    fontFamily: Atkinson Hyperlegible Mono
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    fontFeature: "tnum, zero"
rounded:
  sm: 4px
  md: 6px
  lg: 8px
spacing:
  hair: 2px
  xs: 4px
  s2: 6px
  sm: 8px
  s3: 10px
  md: 12px
  s4: 14px
  lg: 16px
  s5: 20px
  s6: 24px
  xl: 28px
  s7: 32px
  s8: 36px
  s9: 40px
  s10: 44px
  s11: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.md}"
    height: 36px
  folio:
    textColor: "{colors.accent}"
    rounded: "{rounded.sm}"
  folio-focused:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.accent-ink}"
  worksheet-row:
    backgroundColor: "{colors.surface-raised}"
    height: 34px
  worksheet-row-open:
    backgroundColor: "{colors.error-tint}"
    textColor: "{colors.on-surface}"
---

## Overview
Library: none (demo) · Status: draft · Direction: "The reconciliation worksheet"

Dark graphite working surface for all-day use. The assistant's answer is a worksheet: a tick-mark column, folio references (`f.1`, `f.2`) and Dr/Cr columns in tabular figures. One accent (blue pencil) marks everything the bookkeeper checks or follows; red pencil marks only what is unresolved.

## Colors
Source: derived in OKLCH from the subject: graphite (hue 70, chroma 0.004 to 0.008) for pencil lead on tracing paper; the blue pencil (hue 245) used by accountants to tick and cross-reference; the red pencil (hue 22) used for queries and variances. Picked by owner delegation (decide-everything mode), direction 3 of 3. Dark is the default and the only theme in this render; elevation is a lighter graphite step, not shadow.

Contrast (computed): text on canvas 15.6, muted on raised 7.1, accent on raised 8.3, red on red-tint 5.6, accent-ink on primary 10.3, border-strong on canvas 4.6.

## Typography
Atkinson Hyperlegible Next (UI and prose, OFL, fontsource) and Atkinson Hyperlegible Mono (all figures, folios, ids; zero slashed, tabular). Details: inline.

## Layout
Compact 2 px-step scale for a dense expert tool. 1440 grid: 272 rail, flexible conversation (about 808), 360 sources. Compact-to-comfortable: 32 px rows, 34 px worksheet rows, 15 px answer text.

## Elevation & Depth
Tonal steps only: rail, canvas, panel, raised, band. No shadows, no blur.

## Shapes
4 px for tags and folios, 6 px for controls and rows, 8 px for the composer. Stamps use a 2 px double border.

## Components
Worksheet table (tick, folio, date, item, Dr, Cr, difference), folio tag, source row (ref id, date, amount, Open in ledger), stamp (`RECONCILED` / `NOT RECONCILED`), composer with scope and file chip, icon buttons with named tooltip.

## Motion
Hover and selection colour changes at 120 ms. Nothing animates at rest. Folio hover/focus highlights its sources (instant state change). Reduced motion: transitions removed.

## Screens
| screen | file | status |
|---|---|---|
| Answer with sources, folio f.3 focused | index.html | built |

## Anti-slop ledger
**Signature:** the answer is a worksheet. A tick-mark column of pencilled ticks (with one ringed query) and boxed folio references `f.N` that link the sentence, the table row and the Sources panel.

**Rejected defaults:**
- Sparkle or gradient assistant avatar -> a plain wordmark glyph (a folio corner with a tick).
- Neon-on-black, purple, teal or emerald accent -> graphite neutrals with one blue-pencil accent and a red-pencil status colour.
- Generic suggestion chips -> three concrete next actions as a numbered list drawn from the answer.
- Bubble chat with a markdown table -> a ruled worksheet with Dr/Cr columns inside the message.
- Footnote superscripts and source cards with favicons -> ledger folio tags and row ids (GL, BK, DOC).
- Inter / free-font reflex set -> Atkinson Hyperlegible pair, chosen for numerals that cannot be misread.
- Left-stripe highlight for cited rows -> full border, tint and a text tag ("Cited").

**Conventions:** Tasks: 1) find why a reconciliation is off, 2) check a claim against its source lines, 3) follow up or act on next steps. Posture: sovereign, expert (decided from core). Skeleton kept: left history rail with client switcher, conversation centre with composer at the bottom, Enter sends and Shift+Enter inserts a newline, Cmd/Ctrl+K jump, sources beside the answer, stop and regenerate adjacent to the answer.

**Deliberate exceptions:**
(none)

## Do's and Don'ts
- Do put every figure in the mono face with tabular, slashed-zero numerals; right-align money.
- Do pair every colour state with a text or shape cue (tick vs ringed query, "Cited", "Not matched").
- Do keep the accent for things the user can follow or check; keep red for unresolved items only.
- Do keep every cited number traceable to a row in Sources.
- Don't add a sparkle icon, gradient avatar, gradient border or glass.
- Don't use one-sided borders or stripes; use full borders and tonal surfaces.
- Don't show suggestion chips that are not drawn from the answer.
- Don't render uncertainty as a colour only; always say what was not matched and why.
- Don't use 01/02/03 decoration, emoji icons, invented proof, or fake urgency.
