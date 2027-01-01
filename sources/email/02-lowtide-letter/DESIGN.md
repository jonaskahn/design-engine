---
version: alpha
name: The Low Tide Letter
description: Monthly newsletter of a volunteer group that looks after six rock ledges, built around how far the sea goes out.
settings:
  status: confirmed 2027-01-01
  targets: [email]
  market: en-GB · suggested
  density: comfortable
  icon-set: none, every action is a worded link
  icons: none
  range: distinct
  borders: strict
  text-direction: ltr
  breakpoints: [480]
  container: 600px
colors:
  surface: "#F6FAF9"
  surface-raised: "#DCE9EA"
  on-surface: "#10282D"
  muted: "#48616A"
  primary: "#B5182B"
  primary-hover: "#8F1020"
  on-primary: "#FFFFFF"
  sea-1: "#9CCDD1"
  sea-2: "#2F7F8B"
  sea-3: "#0C4650"
  on-sea: "#D7EBEC"
  kind-1: "#F2B91D"
  kind-2: "#C3C7BD"
  kind-3: "#6B6616"
  kind-4: "#EBA3B7"
  kind-5: "#8A4A10"
  kind-6: "#561830"
  focus: "#2F7F8B"
  surface-dark: "#0E2429"
  surface-raised-dark: "#1D3F47"
  on-surface-dark: "#EAF3F3"
  muted-dark: "#A9C3C8"
  primary-dark: "#D42A3E"
  link-dark: "#FF9DA6"
typography:
  display:
    fontFamily: Archivo
    fontSize: 46px
    fontWeight: 800
    lineHeight: 1.09
    letterSpacing: -0.5px
  heading:
    fontFamily: Archivo
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1.21
  subheading:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.3
  body:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.59
  label:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.33
rounded:
  none: 0px
  sm: 4px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 36px
  section: 60px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 13px
---

## Overview
Direction: Which ledges come out

The letter answers one question first: how far out does the sea go on each walk? Flat slabs of rock colour step down into the water. Everything else is plain text on a pale ground.

## Colors
Source: direction bundle "Which ledges come out", from the subject; the recommended option, accepted in advance in the brief, 2027-01-01
Jobs: action `primary`, the red of a beadlet anemone · kinds `kind-1` Lichen Steps (yellow lichen), `kind-2` Barnacle Shelf, `kind-3` Wrack Beds, `kind-4` Long Gully (coralline pink), `kind-5` Kelp Edge, `kind-6` Outer Ledge (dulse), always with the name or a sentence beside it · place `sea-1` to `sea-3`, the water on each walk

Text on `kind-1`, `kind-2`, `kind-4` and `sea-1` is `on-surface`; on the other kinds, `sea-2` and `sea-3` it is white. Ledge and sea colours stay the same in dark mode; page, text and links change. Each coloured cell sets its background and its text colour together, so a client that inverts turns both.

Details: inline

## Typography
Archivo (SIL Open Font License). Headings use its widest width at 800: wide, low letters, like slabs. Body uses the normal width. The web font is a bonus: headings fall back to Arial Black, text to Arial; classic Outlook gets Arial. Nothing under 14px.

Details: inline

## Layout
One 600px column, 24px side padding, 16px under 480px. The ledge drawing and the footer run edge to edge. Order: the drawing, walks, counts, field note, help. Within drawing and counts the order is always from the top of the shore down. Tables only, inline styles, a fixed 600px table for classic Outlook.

Details: inline

## Elevation & Depth
Tone only. No shadows, no lines.

Details: inline

## Shapes
Square everywhere, as rock slabs. The button alone has 4px corners.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| ledge drawing | — | index.html | built |
| walk with ledge strip | — | index.html | built |
| count band | — | index.html | built |
| button, text link | — | index.html | built |

- Ledge drawing: one table row per ledge. The right-hand cell is air, or the sea of the walk that stops there. A ledge is dry when its height is above the low water.
- Ledge strip: six cells in shore order. Dry is 28px tall in the ledge colour; covered is 8px of `sea-1` at the bottom. The sentence below gives the same fact in words.
- Count band: this month, then the same month last year. A ledge nobody reached says "Not counted" and why, never 0.
- Links open a mail with subject and questions filled in. Each is 44px tall.

## Screens
| screen | file | source | status |
|---|---|---|---|
| January 2027 issue | — | index.html | built |

## Anti-slop ledger
**Signature:** the shore cut open as six steps, with the sea standing where it stops on each walk, drawn in table cells with live text.

**Rejected defaults:**
- cream page, serif headline, rust accent: that somebody took care → the drawn animals and the counts
- wave or lighthouse header: where this is → the group's own six ledges
- tide curve: when the water is low → low water time in bold, and the ledges it uncovers
- three cards for helping: nothing → three short paragraphs, sorted by time needed

**Conventions:**
- Job: choose a walk · compared: each low tide against the height of six ledges · answers first: which ledges can I stand on? · world: ledges, weed, counting frames, tide heights
- Tasks: ask for a place; see what was counted; offer help
- Posture: occasional · novice
- Use: once a month, a few minutes, often on a phone
- Skeleton: masthead, lead, sections, footer with unsubscribe
- Skin: ledge colours, wide headings, flat animal drawings
- Words: "ledge", not "zone"; "low water" for the time; "walk", not "event"; "count", not "survey"

**Open problems:**
- Pictures are embedded so the file stands alone. Gmail blocks embedded pictures and clips mail at about 102 KB. Before sending, host the nine PNGs; the HTML is then about 36 KB. · index.html · 2027-01-01
- The one-click `List-Unsubscribe` header and the plain-text part belong to the sending tool. · 2027-01-01

## Do's and Don'ts
- Do: keep the ledge order, name and colour together in every issue.
- Do: change the headline to the month's own fact about the sea.
- Do: say "Not counted" when nobody reached a ledge.
- Don't: use red for anything that can't be pressed, outside an animal drawing.
- Don't: put a time, height or count inside a picture.
- Don't: use SVG, scripts or CSS grid in the mail.
- Don't: add a second filled button.
