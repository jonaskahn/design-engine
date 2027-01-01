---
version: alpha
name: Marginalia
description: A browser side panel that keeps your notes beside the passages they belong to and exports them with sources.
settings:
  status: confirmed 2027-01-01
  targets: [web]
  market: en-GB · suggested
  density: regular
  icon-set: Tabler, outline 2 px, MIT — plain round-capped strokes sit well beside Alegreya Sans
  icons: essential
  range: distinct
  borders: structural
  text-direction: ltr
  viewports: [1280]
  container: 400px
colors:
  surface: "#cbe7f3"
  surface-dark: "#0f2136"
  surface-raised: "#f6fbfd"
  surface-raised-dark: "#1a314b"
  surface-hover: "#b3dbec"
  surface-hover-dark: "#26425f"
  on-surface: "#0c2340"
  on-surface-dark: "#e6f1f8"
  muted: "#3a5470"
  muted-dark: "#a6bdd0"
  border: "#55779a"
  border-dark: "#7592ad"
  primary: "#c41f14"
  primary-dark: "#cf3226"
  primary-hover: "#a3170d"
  primary-hover-dark: "#b3261b"
  on-primary: "#ffffff"
  now: "#cf2318"
  now-dark: "#ff8273"
  kept: "#1a4fc4"
  kept-dark: "#82b1ff"
  kept-fill: "#1a4fc4"
  kept-fill-dark: "#2f6be0"
  mark-now: "#fddcd8"
  mark-now-dark: "#5c2420"
  mark-kept: "#dbe7fd"
  mark-kept-dark: "#1d3767"
  mark-kept-on: "#b4cdfb"
  mark-kept-on-dark: "#2b529a"
  warning: "#ffe59a"
  warning-dark: "#4a3a08"
  on-warning: "#4a3500"
  on-warning-dark: "#ffe59a"
  focus: "#0c2340"
  focus-dark: "#ffffff"
typography:
  note:
    fontFamily: Alegreya Sans
    fontSize: 19px
    fontWeight: 500
    lineHeight: 1.21
  title:
    fontFamily: Alegreya Sans
    fontSize: 21px
    fontWeight: 800
    lineHeight: 1.24
  body:
    fontFamily: Alegreya Sans
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.3
  meta:
    fontFamily: Alegreya Sans
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.27
  quote:
    fontFamily: Literata
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  control: 6px
  pop: 10px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
icons:
  more: "dots"
  expand: "chevron-down"
  selected: "check"
  close: "x"
  warning: "alert-triangle"
  above: "arrow-up"
  below: "arrow-down"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    height: 38px
    padding: 16px
  field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.control}"
    height: 38px
    padding: 12px
---

## Overview
Direction: the panel is the page's margin.

Each note stands level with its passage and moves with the page. A large brace, as tall as the passage, ties the two together. Notes lie straight on the blue, without cards.

Details: inline

## Colors
Source: built-in, from the two-ended red and blue pencil of proofreaders and the pale blue of layout pencils. Chosen as Recommended; the brief's user accepts every Recommended option.
Jobs: action and the passage being marked now `primary`, `now` · kept passages and chosen options `kept` · states `warning` with icon and words · place the whole panel, `surface`
Dark uses its own navy ramp; raised parts are lighter. `now` on `surface` is 4.2:1: braces and lines, never text. Browser and article stay neutral grey and white; they are not Marginalia's tokens.

Details: inline

## Typography
Your words are in Alegreya Sans, the page's words in Literata. Both are on Google Fonts under the Open Font License. Alegreya Sans has a small x-height, so its sizes run about 2 px larger than usual. Short notes may use tighter leading.

Details: inline

## Layout
Panel 400 px wide in a 1280 × 800 stage: view switch 48, margin, status line 36, project and export. Note text starts at 48 px, braces stand in the 48 px before it. Crowded notes move apart; a thin line leads back to the brace. The project view groups passages under their source with a mirrored brace.

Details: inline

## Elevation & Depth
Flat. Only menus and lists that open over content have a shadow. Sheets cover the panel, never the page.

Details: inline

## Shapes
6 px on controls, 10 px on menus. The brace is the only drawn shape.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| passage brace | — | index.html | built |
| margin note, composer | — | index.html | built |
| select, menu | — | index.html | built |
| text field, checkbox, radio, button | — | index.html | built |
| status line with Undo | — | index.html | built |
| sheet: export, source, project | — | index.html | built |

Select and menu share one popup: raised surface, 1.5 px border, 36 px rows, tick for the chosen one. The select is a button with a listbox, full keyboard support, so it looks the same open in every browser.

## Motion
Operating screen, level 1.

| moment | pattern | time | reduced motion |
|---|---|---|---|
| menu or list opens | scale .97 to 1 and fade | 150 ms | none |
| hover, mark lights up | color | 100 ms | instant |
| go to a note further up or down | smooth page scroll | browser | jump |

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| This page | — | index.html | built |
| Project | — | index.html | built |
| Export with sources | — | index.html | built |

## Anti-slop ledger
**Signature:** braces as tall as their passages. With all words covered you still see where the page is marked and how much.

**Rejected defaults:**
- stack of white note cards: what belongs together → height and brace
- yellow highlighter: that it is marked → pencil underline with a pale tint
- cream paper and handwriting: nothing
- search and tags: not asked for; missed only with a far larger collection

**Conventions:**
- Job: save a passage with a note while reading · compared: this page against what was marked here before · answers first: what did I mark here already? · world: proof pencils, braces, margins
- Tasks: save a passage with a note; see earlier notes on this page; export with sources
- Posture: transient, intermediate · suggested
- Use: many short visits while reading · suggested
- Skeleton: two tabs, project select, export sheet; the browser draws the title and close
- Skin: braces, blue ground, two voices of type
- Words: passage, not highlight or clip; note, not comment; source, not reference; project, not folder

**Open problems:**
- Nothing is stored after a reload in this demo.
- Not tried inside a real browser's extension panel.

**Deliberate exceptions:**
- `tight-leading`: 1.21 to 1.36 — one- to three-line notes with a small x-height · brief · 2027-01-01
- `fixed-wide-width`: 1280px, 600px, 400px — the brief asks for a fixed stage · user · 2027-01-01
- `off-scale-spacing`: 2px, 6px, 10px, 14px and article spacing — mostly the drawn browser and article, which keep their own rhythm; in the panel only small optical offsets · brief · 2027-01-01

## Do's and Don'ts
- Do: keep a note level with its passage; move notes apart before you cut them.
- Do: use red only for what is happening now, blue for what is kept.
- Do: say when a source has no author or date.
- Don't: put notes in cards, color a whole note, or repeat the article in the page view.
- Don't: show the product name inside the panel; the browser already does.
