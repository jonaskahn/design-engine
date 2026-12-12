---
version: alpha
name: Ledgerhand
description: Ask-the-books assistant for small-firm bookkeepers; every answer is a worksheet with ledger-folio source references.
colors:
  desk: "#d3dfcf"
  pad: "#e8efe4"
  paper: "#f7faf4"
  band: "#dde8d9"
  rule: "#b4c6b0"
  border-strong: "#6f8a74"
  ink: "#15251b"
  ink-2: "#33473b"
  muted: "#485c4f"
  primary: "#1d5c39"
  primary-hover: "#174a2e"
  primary-tint: "#d9eadb"
  query: "#a3271b"
  query-tint: "#f6e1da"
  highlight: "#f4e68a"
typography:
  body:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  answer:
    fontFamily: Public Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 26px
  title:
    fontFamily: Public Sans
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
  figure:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    fontFeature: "tnum, lnum"
  folio:
    fontFamily: Red Hat Mono
    fontSize: 14px
    fontWeight: 600
    lineHeight: 22px
rounded:
  sm: 4px
  md: 8px
spacing:
  s1: 4px
  s2: 8px
  s3: 12px
  s4: 16px
  s5: 24px
  s6: 32px
  s7: 48px
components:
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: 44px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    height: 44px
  folio:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    height: 28px
  folio-open:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
  worksheet-row:
    backgroundColor: "{colors.paper}"
    height: 44px
  worksheet-row-selected:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.ink}"
  cannot-answer:
    backgroundColor: "{colors.query-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
---

## Overview
Library: none (demo) · Status: draft · Direction: "Audit trail on the analysis pad" (revision 2, full redesign)
Density: regular · Market: US English · Icon set: Lucide (ISC), plus hand-drawn pencil marks

A light, paper-first workspace. The worksheet is the primary surface (right, wide); the conversation is a narrow thread beside it (left). The folio chip `f.N` in a sentence selects the worksheet row and the ledger page rows it cites, so an answer is always read next to its evidence.

## Colors
Source: the pale green columnar analysis pad (the 14-column "green sheet" bookkeepers rule worksheets on), the checking pencil (green ticks), the query pencil (red rings) and a yellow highlighter. Derived in OKLCH-minded steps by hand; neutrals are tinted toward the paper's green (hue about 140, chroma under 0.02), not warm cream. One action colour (checking green `#1d5c39`), one status colour (query red `#a3271b`, unresolved only), one selection colour (highlighter `#f4e68a`, the open folio's rows). Light theme only in this render; no dark ramp is shipped.

Contrast (computed): ink on paper 15.2, ink on pad 13.6, muted on paper 6.8, muted on desk 5.2, primary on paper 7.6, primary on primary-tint 6.3, paper on primary 7.6, query on paper 7.0, query on query-tint 5.8, ink on highlight 12.6, primary on highlight 6.3. Control borders `#6f8a74` 3.6:1 on paper. Table rules (`#b4c6b0`) are decorative separators, not the only carrier of any state.

## Typography
Roles: Public Sans (OFL, USWDS; variable 100-900) for interface and prose, with `tnum` and lining figures switched on for every money cell, so columns align to the digit and right-align at a shared edge. Red Hat Mono (OFL; variable 300-700) for folios, ledger refs (J-2297, 0314-11), counters and key hints only. Sizes: 14 body and table, 15/26 answer prose, 20/28 worksheet title; display weights 700-800 for the title and wordmark only.

## Layout
1440 grid: 52 top bar, 48 sheet-tab strip, then thread 368 + canvas 1072. Spacing 4/8 scale (4, 8, 12, 16, 24, 32). In-group 16, between groups 32 in the thread; sheet to pages 24. Money columns are fixed width and right-aligned with a 32 px gutter for footing marks. Below 1180 px the ledger pages stack; below 860 px the page is one column (tabs, thread, worksheet) and tables scroll inside their own region.

## Elevation & Depth
Tonal: desk (outer), pad (thread, tabs), paper (worksheet, pages, composer). Borders are full 1 px boxes. No shadows, no blur.

## Shapes
4 px for chips, buttons, tables and notes; 8 px for the composer. Stamps use a 3 px double border (the rubber stamp).

## Components
Worksheet (two tick columns Ledger and Bank, folio, date, item, Dr, Cr, running difference, a footed and cross-footed totals row, a tick legend), folio chip (selects the row and the ledger pages), ledger page and bank page (running balance, cross-reference line), sheet tab (one per question, with a stamp), cannot-answer note (ring icon, title, reason), composer (attach, Stop, Queue, limits).

## Motion
Hover colour 120 ms; nothing animates at rest. Streaming is text appended at a caret; the caret is static in the render. Reduced motion removes transitions.

## Screens
| screen | file | status |
|---|---|---|
| Worksheet answer, f.3 open on both ledger pages, one finished answer, one cannot-answer, one streaming | index.html | built |

## Anti-slop ledger
**Signature:** the audit-trail worksheet. Two tick columns (agreed to ledger, agreed to bank) in green pencil, a red ringed query where nothing was found, foot and cross-foot marks (`F`, `CF`) on the totals, a running difference that walks to 0.00, and the cited ledger and bank pages opened beside the answer with the folio's rows highlighted.

**Rejected defaults:**
- Left rail plus one centred chat column -> top bar and sheet tabs, a narrow thread, and the worksheet as the main canvas.
- Dark graphite theme with a light-blue accent -> pale green analysis-pad paper with checking-pencil green.
- Atkinson Hyperlegible and the reflex free-font set -> Public Sans with tabular lining figures and Red Hat Mono for refs.
- Sources side panel of cards -> the real ledger and bank pages opened as tables beside the answer.
- Sparkle or gradient avatar -> a hand-drawn folio-corner-with-tick mark next to the name; the user has no avatar.
- Suggestion chips -> none; the only follow-up is the composer.
- Colour-only status -> ticks, ring icon, "Unmatched", "Repeat", stamp text.
- Left-stripe highlight for cited rows -> full-row highlighter tint plus a bold item and a filled folio chip.

**Conventions:** Tasks: 1) find why a reconciliation is off, 2) check a cited figure against its ledger or bank line, 3) ask a follow-up or act on the result. Posture: sovereign, expert. Kept: Enter queues or sends, Cmd/Ctrl+K jump (shown on the control), visible Stop during generation next to the composer, inline citations that are real links, buttons that look like buttons, client switcher in the top bar.

**Deliberate exceptions:**
(none)

## Do's and Don'ts
- Do show money in tabular lining figures, right-aligned, with negatives in parentheses.
- Do keep green for what the user can follow or has checked, and red for unresolved items only.
- Do pair every colour with a mark or a word (tick, ring, "Unmatched", "Repeat", stamp text).
- Do keep every shown figure derivable from the rows shown: totals foot, the running difference reaches 0.00.
- Don't add a sparkle, gradient border, glass, or an invented avatar.
- Don't use one-sided borders or stripes; use full borders, tints and marks.
- Don't answer outside the books: say "Cannot answer from these books" and name what is missing.
- Don't use 01/02/03 decoration, emoji icons, invented proof, or fake urgency.
