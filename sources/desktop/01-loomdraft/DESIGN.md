---
version: alpha
name: Loomdraft
description: A desktop editor where hand weavers draw a draft, see the cloth it makes and find floats that are too long.
settings:
  status: confirmed 2027-01-01
  targets: [macos, windows, gnome]
  look: mixed
  look-source: user
  look-scope: [content]
  market: global · suggested
  density: compact
  icon-set: platform
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: platform
colors:
  surface: "#DDE4EA"
  surface-dark: "#333A44"
  on-surface: "#171C2B"
  on-surface-dark: "#F0F3F8"
  muted: "#5B6069"
  muted-dark: "#A9AEB8"
  border: "#9DAAB8"
  border-dark: "#6B7685"
  primary: "#0064D8"
  primary-dark: "#0A6BE0"
  on-primary: "#FFFFFF"
  error: "#E5002B"
  error-dark: "#FF2D4B"
  error-text: "#B80022"
  success: "#0C6B34"
  focus: "#0064D8"
  focus-dark: "#5CB8FF"
typography:
  display:
    fontFamily: system-ui
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.02em
  body:
    fontFamily: system-ui
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.23
  draft-number:
    fontFamily: system-ui
    fontSize: 11px
    fontWeight: 400
    fontFeature: tnum
rounded:
  strand: 99px
  bobbin: 2.5px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
---

## Overview
Direction: "Follow the thread" [user: the recommended option]. Distinct range, inside each system's own window.

The draft is drawn as a loom, not as a spreadsheet of squares. Every warp end runs unbroken from its bobbin through a heddle eye on its shaft into the cloth. Every pick runs out of the cloth to its treadle. Shaft and treadle lines cross at the tie-up, where a knot joins them. The yarn is the color of the screen; the app around it stays quiet.

Directions not picked: "the swatch in the hand" (cloth first, draft in a drawer) and "the squared-paper draft" (the familiar one, black squares on a grid).

## Colors
Source: derived from the subject; system values from each platform profile.
Jobs: action `primary` · state `error` = the part of a float past the limit, `success` = checked and clear · kinds: none, yarn is content · place: the cloth.

- Yarn colors belong to the draft, never to the app. They carry names and can be any color, so a mark on the cloth always has a white and a dark edge as well.
- `primary` is each system's own blue, darkened until a white label passes 4.5:1. `border` is for drawn lines only, never text.
- Dark mode follows the system: the ground turns slate, heddle eyes and knots turn light, yarn keeps its color.

## Platform mapping
| brand token | macOS | Windows | GNOME |
|---|---|---|---|
| primary | #0064D8, dark #0A6BE0 | #005FB8, dark #60CDFF with black label | #1C71D8 |
| surface (canvas) | #DDE4EA | #E4E9EE | #E3E8EC |
| error | #E5002B | #E0002D | #E0112B |
| panel | #ECEEF1 inspector | #F8F9FB side pane | #EBEBED sidebar |

Details: inline

## Typography
The system face everywhere: SF Pro 13, Segoe UI Variable 14, Adwaita Sans 11 pt (Inter where it is missing). The one display size is the longest float, 44 px. Draft numbers are 11 px tabular.

| | macOS | Windows | GNOME |
|---|---|---|---|
| body | 13/16 | 14/20 | 14.67/20 |
| small | 11/14 | 12/16 | 12/17 |

Details: inline

## Layout
Canvas and one trailing panel (284, 308, 332 px). The thread size is computed so the whole repeat fits; zoom scrolls. Panel order: what is wrong, the float to scale, the fix, the list, the limits.

| | macOS | Windows | GNOME |
|---|---|---|---|
| documents | one window each, File menu | tabs in the title bar | Open menu in the header bar |
| commands | menu bar, toolbar, Fill menu | command bar with three menus | bottom toolbar, main menu |
| feedback | status line with Undo | message with Undo | toast with Undo |
| side checks | checkboxes | checkboxes | switch rows |
| dialog order | Cancel, then action | action, then Cancel | Cancel, then action |

Details: inline

## Elevation & Depth
Only system surfaces cast shadows. On the cloth one thing is lifted: the chosen float, with a dark cast shadow.

Details: inline

## Shapes
A float is always one unbroken strand with round ends, as long as the threads it crosses. Controls keep each system's radius.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| draft canvas | — | macos.html, windows.html, gtk.html | built |
| float gauge | — | same | built |
| float list | — | same | built |
| fix button | — | same | built |
| yarn list and dye swatches | — | same | built |
| select, slider, checkbox, switch, text field | — | same | built |
| menu, dialog, message | — | same | built |

- **Float mark:** yarn color up to the limit, `error` past it, a cut line at the limit. Chosen: larger, two white pins where it is tied down.
- **Lead line:** from the chosen float along its treadle to the one knot that would tie it down. It is the same knot the fix button names.
- **Fix button:** tries every knot under the float and offers the one that leaves the fewest long floats, with the count before and after. None helps: it says so.
- **Select and menu:** one list part per system, same height, radius, check mark and focus as that system's menus.

## Motion
Level 1, feedback only. Menus, dialogs and messages fade in 100 to 150 ms; a GNOME switch moves in 200 ms. Reduced motion: no fades. Cloth redraws at once.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Editor, macOS | — | macos.html | built |
| Editor, Windows | — | windows.html | built |
| Editor, GNOME | — | gtk.html | built |

## Anti-slop ledger
**Signature:** the long float drawn as a strand lying on the cloth, cut at the limit, with its rest in red.

**Rejected defaults:**
- cream paper, serif title, rust accent: that somebody took care → the drawn yarn
- black squares on a grid: which thread is which → threads that run through
- color strip above the draft: where a color goes → bobbins at the thread ends
- card with a count of problems: where the problem is → the mark on the cloth

**Conventions:**
- Job: find out before warping the loom whether the cloth looks right and nothing will catch · compared: the longest float against the limit, the cloth against the idea · answers first: which threads are too long, and what ties them down? · world: heddles, shafts, treadles, bobbins, fringe
- Tasks: change threading, tie-up or treadling; check floats; choose yarn
- Posture: sovereign, intermediate to expert
- Use: long visits, a few times a week, mouse and keyboard [suggested]
- Skeleton: threading on top, tie-up at the top right, treadling at the right, rising shed; settings apply at once; undo for every change
- Skin: canvas and float gauge
- Words: end, not warp thread; pick, not row; shaft, not harness; float, not skip; knot, for one tie in the tie-up

**Open problems:**
- icons are drawn stand-ins, the three system sets could not be loaded · all three files · 2027-01-01
- fixed 1280 × 800 stage, narrow windows not drawn · all three files · 2027-01-01

**Deliberate exceptions:**
- `one-sided-divider` — the 1px lines each system draws between panes and toolbars · platform · 2027-01-01
- `off-scale-spacing` — control and menu padding follows each system's own metrics · platform · 2027-01-01
- `font-reflex`: Inter — the family Adwaita Sans is made from, fallback on GNOME only · platform · 2027-01-01
- `icon-missing` — threading, tie-up and treadling menus: no shared glyph exists, the word is clearer · brief · 2027-01-01

## Do's and Don'ts
- Do: keep a float one strand, at its true length, in every drawing.
- Do: say the count before and after on any suggested change.
- Do: give every mark on the cloth a light and a dark edge.
- Don't: use a yarn color for a control, or `error` for anything but a broken limit.
- Don't: give one system another's menus, switches or window buttons.
- Don't: show 0 when nothing has been measured.
