---
version: alpha
name: Kilnshare
description: Kiln-load planner and booking app for a community pottery studio; the primary canvas is a kiln cross-section with a shelf plan and a pyrometric firing curve.
colors:
  primary: "#B02E17"
  primary-dark: "#8A2410"
  canvas: "#E6E7E3"
  surface: "#F7F7F4"
  surface-sunk: "#ECECE8"
  on-surface: "#22262A"
  muted: "#565C61"
  line: "#C6C8C2"
  line-strong: "#8E928D"
  shelf-slab: "#3A3F43"
  kiln-wash-tag: "#FBFBF9"
  brick: "#D9D5CA"
  jacket: "#A9A79F"
  ember-tint: "#F5DDD5"
  cone: "#D8A58A"
  cone-shade: "#BE8468"
  warning-fill: "#F8E6B8"
  warning-edge: "#A97400"
  warning-ink: "#5A3C00"
  ready: "#2C6A44"
  ready-fill: "#DCEADF"
  glaze-dot: "#C77700"
  bisque-dot: "#B4521A"
typography:
  ui:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  ui-strong:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: 650
    lineHeight: 1.45
  note:
    fontFamily: Hanken Grotesk
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
  tag:
    fontFamily: Big Shoulders Display
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.02em
rounded:
  sm: 4px
  md: 8px
spacing:
  s0: 2px
  s1: 4px
  s2: 8px
  s3: 12px
  s4: 16px
  s5: 20px
  s6: 24px
  s7: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    height: 44px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 36px
  firing-tab:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 12px
  warning-block:
    backgroundColor: "{colors.warning-fill}"
    textColor: "{colors.warning-ink}"
    rounded: "{rounded.md}"
    padding: 16px
---

## Overview

Library: none (demo) · Status: draft · Direction: the kiln plan (a kiln drawn in section, shelf by shelf, with the booking written onto it like a loading sheet).
Market: global default (US English, USD, °F and inches, as US studios fire) · Density: regular · Icon set: Lucide, stroke 2, ISC, only for piece status and two actions · Text direction: ltr

Kilnshare lets members of a shared studio put their pieces into the next kiln firing, see how full each shelf is and what it costs, and follow their pieces from booked to ready. Posture: occasional-to-weekly members on a laptop, plus the manager. The canvas is the kiln itself; chrome stays pale and neutral so the shelf, the wash-white booking tags and the ember red of the elements carry the screen. Details: brief.md.

## Colors

Source: traced to the studio, not to a trend. Kiln-wash white (`kiln-wash-tag`) is the batch tag on every booking; silicon-carbide shelf grey (`shelf-slab`) is the ink for shelves and the fill of progress; insulating brick and kiln jacket are the neutral canvas; the element coil gives `primary` (ember) which is used for the one action and the user's own draft; the pyrometric cone gives `cone`. Amber is the warning role; moss is "ready". State always has a word or icon next to it.
Details: inline.

## Typography

Hanken Grotesk (OFL, variable) carries all UI and figures. Big Shoulders Display (OFL, variable) is used only for kiln-tag marks: firing codes (G-48), shelf levels (L1 to L4) and the wordmark, as on a stamped shelf tag. Both are self-hosted under assets/fonts. Body 14 px, notes 13 px, chart annotations 13 px.
Details: inline.

## Layout

One viewport, no page scroll at 1440 x 900: firing tabs (99 px) over a kiln-and-shelf canvas row (412 px) over a firing-curve and my-pieces row; a 340 px reservation inspector on the right. Spacing scale 4/8/12/16/20/24/32. Group gaps 12 px between panels against 4 to 8 inside. Below 1400 px the layout stacks; below 1100 px canvas panels stack; below 640 px the firing curve scrolls sideways in its own region. The tracker list scrolls inside its panel; its cut-off row is intentional.

## Elevation & Depth

Tone only: canvas, surface, sunk. No shadows, no blur, no glass. Selection is a 2 px full border (tab) and a 2 px ring (kiln level).

## Shapes

4 px controls and tags, 8 px panels and buttons. Booking segments in the kiln section are chamfered polygons, like a stamped tag.

## Components

Firing tab with a four-part load meter (one segment per level, sized by capacity); kiln section with four selectable levels; shelf plan (top view of the 22 in round shelf, bookings as parallel lanes sized by area); ledger table with cu in and price; firing curve with witness cones; piece tracker with a stage chip and five pips; reservation inspector with live fit check.

## Motion

Feedback only: 120 ms background change on hover. Nothing depends on motion; reduced-motion users get none.

## Screens

| screen | file | status |
|---|---|---|
| Firings: G-48 level 3 selected, reservation draft | index.html | built |

## Anti-slop ledger

**Signature:** the kiln in section as the primary canvas: four shelf levels with wash-white booking tags sized to their cubic inches, your own draft drawn as a hatched ember tag, a top-view shelf plan, and a firing curve with the witness cones for cone 5, 6 and 7 on their plaque.

**Rejected defaults:**
- Calendar plus data table with a KPI card row (next default: bento stat tiles) -> firing tabs with a load meter, and the kiln drawn as the canvas.
- Cream paper and terracotta "craft" palette (wave 2) -> cool brick-grey and graphite with ember red used once for action; cone tan only in drawings.
- Reflex fonts Inter, Space Grotesk, Fraunces -> Hanken Grotesk for UI, Big Shoulders Display for kiln tags only.
- Purple or teal accent, gradient hero -> ember red from the heating element.
- Stock icons (Sparkles, Zap) -> Lucide flame, snowflake, package, check, calendar-clock for the piece stages only.
- Left-stripe callouts -> a full-border amber block with a warning icon and text.

**Conventions:**
- Tasks: 1 reserve space for my pieces in the next firing; 2 see how full each shelf and firing is and what it costs; 3 check where my pieces are (booked, loaded, firing, cooling, ready).
- Posture: occasional-to-weekly member, intermediate, laptop and pointer; the manager also uses it. Regular density.
- Skeleton: top navigation with the product name and current page, firing tabs, an inspector form on the right with one primary action, undo by free cancellation until the cut-off, no dialog needed in this view.
- Skin: the kiln drawing, the tag type, ember used once.

**Deliberate exceptions:**
- none. Scanner clean at floor 0, hard 0, soft 0 with no waivers.

## Do's and Don'ts

- Do: show volume, price and free space as numbers that add up (cu in x $0.04 or $0.03); keep ember red for the primary action and the member's own draft.
- Do: pair every state with a word or icon (Ready, Cooling, Firing, Loaded, Booked), never colour alone.
- Do: keep kiln-tag type (Big Shoulders Display) to codes, levels and the wordmark.
- Don't: add a KPI card row, donut charts, sparklines or green up-arrows.
- Don't: use one-sided border stripes for status or selection; use full borders and tonal fills.
- Don't: add avatars, ratings or customer proof; names are first name and initial only, tags are initials.
- Don't: use cream and terracotta, purple gradients, glass, or Sparkles/Zap icons.
- Don't: show a deadline or scarcity that is not a real studio rule.
