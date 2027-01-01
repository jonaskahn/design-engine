---
version: alpha
name: Courtside
description: A Telegram mini app for a neighbourhood badminton club, drawn as the hall floor seen from above.
settings:
  status: confirmed 2027-01-01
  targets: [web]
  market: en-GB · suggested
  density: regular
  icon-set: Tabler, outline 2 px, MIT — rounded 2 px strokes match the painted court lines
  icons: essential
  range: distinct
  borders: structural
  text-direction: ltr
  viewports: [402]
  container: fluid
colors:
  surface: "#ffffff"
  surface-dark: "#16191b"
  surface-raised: "#eceef1"
  surface-raised-dark: "#25292d"
  on-surface: "#17191c"
  on-surface-dark: "#eef0f1"
  muted: "#5d636b"
  muted-dark: "#a5acb3"
  border: "#858b93"
  border-dark: "#7b838b"
  primary: "#ffd21f"
  primary-hover: "#ffdb4d"
  on-primary: "#1d1a0c"
  error: "#b3261e"
  error-dark: "#ffb0a6"
  focus: "#17191c"
  focus-dark: "#eef0f1"
  kind-1: "#1a7350"
  kind-1-dark: "#17654a"
  on-kind-1: "#fbfffc"
  kind-1-deep: "#0c4430"
  kind-2: "#dba463"
  kind-2-dark: "#cf9657"
  on-kind-2: "#243064"
  bench: "#efc78d"
  on-bench: "#33210c"
  free: "#ffffff"
  free-dark: "#f4f6f5"
typography:
  value:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 76px
    fontWeight: 800
    lineHeight: 0.9
  title:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 30px
    fontWeight: 800
    lineHeight: 1
  name:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: Sofia Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.42
  small:
    fontFamily: Sofia Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.3
rounded:
  court: 2px
  bench: 5px
  tag: 7px
  control: 12px
  sheet: 18px
  stage: 28px
spacing:
  s1: 2px
  s2: 4px
  s3: 6px
  s4: 8px
  s5: 10px
  s6: 12px
  s7: 14px
  s8: 16px
  s9: 18px
  s10: 20px
  s11: 24px
icons:
  back: "chevron-left"
  close: "x"
  more: "dots"
  take: "plus"
  chosen: "check"
  error: "alert-circle"
components:
  button-main:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    height: 50px
  button-quiet:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.control}"
    height: 50px
  place-free:
    backgroundColor: "{colors.free}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.court}"
  place-you:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.court}"
---

## Overview
Direction: "Who is still missing on court". A doubles court is full at four, so a court seen from above is the club's own counter: one service box, one place. The host's calm surfaces carry the words; the full-width hall floors carry the picture.

## Colors
Source: built from the subject, direction bundle 1, taken as Recommended by the user's standing answer.
Jobs: action and "you" `primary` (your box, your line, your next step) · states `error` · kinds kind-1 = school hall, green lino; kind-2 = sports centre, maple boards; always with the hall's name · place the floors.
White boxes are free places and nothing else. Surfaces, text, hint and error come from `--tg-theme-*` with these values as fallback; the floors are ours and get a little darker in dark. `primary` is 1.5:1 on `surface`: a fill under dark text, never text or a line. `on-kind-2` on `kind-2` is 5.6:1. Amber, red and blue lines under the green floor are the basketball, handball and volleyball lines of a shared hall: scenery, never data.

Details: inline

## Typography
Sofia Sans and Sofia Sans Extra Condensed (SIL Open Font License), fallback `system-ui` and Arial Narrow. The condensed cut is for what would be painted on a floor or a scoreboard: days, values, names, court numbers. Sentences stay in the normal width.

Details: inline

## Layout
Spacing runs in steps of 2 px. One column, 16 px at the sides, floors run edge to edge. Two tabs; a session is one level down with the host's Back. Week: one strip per session, courts from the left, bench always at the right edge. Session: two courts in a row. The host's buttons stay at the foot and name the next step.

Details: inline

## Elevation & Depth
Flat. Tone separates; the sheet has a scrim; only the host's menu has an outline.

Details: inline

## Shapes
Painted things have almost square corners, things you press in the host have 12 px.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| session strip | — | index.html `strip()` | built |
| court with places | — | index.html `detail()` | built |
| bench | — | index.html `detail()` | built |
| shuttle measure | — | index.html `birds()` | built |
| tube | — | index.html `tube()` | built |
| choice row | — | index.html `.opt` | built |
| amount field | — | index.html `.inp` | built |
| sheet, undo message, host buttons | — | index.html | built |

Choices stand open as rows, never in a pop-up list: the box is too small for one. The tick box is a service box: white when free, yellow when yours. One drawn shuttle is always £2.20, the last one cut to scale.

## Motion
| token | value | use |
|---|---|---|
| land | 200 ms ease-out, scale 0.9 to 1 | your box after you take it |
| rise | 200 ms ease-out, 16 px | sheet |

Reduced motion: both off, the state changes at once.

## Screens
| screen | file | source | status |
|---|---|---|---|
| This week | — | index.html | built |
| Session | — | index.html | built |
| Shuttles | — | index.html | built |

## Anti-slop ledger
**Signature:** courts from above, one box per player; the white boxes are the places left.

**Rejected defaults:**
- progress bar "9 / 12": nothing → the boxes
- a row of avatar photos: who plays → names standing in their box
- calendar grid: which day → three strips in order
- the host's blue as accent: nothing → yellow means you
- table of debts alone: who owes more → shuttles drawn to scale

**Conventions:**
- Job: see whether there is a place for me and take it · compared: players against four to a court · answers first: where is a place left? · world: lino, maple boards, painted lines, bench, feather shuttles, tube of twelve
- Tasks: take or give up a place; join the waiting list; see and settle shuttle money
- Posture: transient, novice to intermediate
- Use: two or three visits a week, under a minute, from a group chat · suggested
- Skeleton: host header with Back or Close, two tabs, host buttons at the foot, Undo; a question first only when somebody else gets your place
- Skin: floors, condensed lettering, shuttles
- Words: place, not slot; bench or waiting list, not queue; shuttle, not birdie; give up, not cancel

**Open problems:**
- none known

**Deliberate exceptions:**
- `tight-leading`: 1.1 — one-line names and host title · brief · 2027-01-01

## Do's and Don'ts
- Do: show a limit as boxes, and a debt as shuttles.
- Do: say "waiting for Dagmar to confirm" until Dagmar has confirmed; the total stays until then.
- Don't: use yellow for anything that is not you or your next step.
- Don't: use white boxes on a floor for anything but a free place.
- Don't: draw Back, Close or the app's name again inside the page.
- Don't: open a pop-up list; show the choices.
- Don't: put text on the other sports' lines.
