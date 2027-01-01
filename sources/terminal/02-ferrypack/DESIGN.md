---
version: alpha
name: ferrypack
description: A plain command line tool that moves a PostgreSQL database from one server to another.
settings:
  status: confirmed 2027-01-01
  targets: [terminal]
  look: custom
  look-source: user
  market: global · suggested
  density: compact
  icon-set: none, drawn with terminal characters — plain commands have no icons
  icons: none
  range: distinct
  borders: structural
  text-direction: ltr
colors:
  surface: "#EEF4F1"
  surface-dark: "#10262B"
  surface-raised: "#DBE6E0"
  surface-raised-dark: "#1A363B"
  on-surface: "#17302C"
  on-surface-dark: "#D9E6E1"
  muted: "#4F6661"
  muted-dark: "#8FA8A3"
  primary: "#0A58A6"
  primary-dark: "#6DB6F2"
  success: "#0B7038"
  success-dark: "#63CB8C"
  warning: "#7A5600"
  warning-dark: "#E8BE4A"
  error: "#B3261E"
  error-dark: "#FF8A7A"
  selection: "#BCD9EE"
  selection-dark: "#2B5568"
  deck: "#2B6853"
  deck-dark: "#17453A"
  paint: "#F3F6EE"
  paint-dark: "#E4ECE4"
  on-paint: "#1C4A3A"
  on-paint-dark: "#123A30"
  open-lane: "#F6C927"
  open-lane-dark: "#F0C535"
  on-open-lane: "#17291F"
typography:
  terminal:
    fontFamily: Noto Sans Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.357
  deck-number:
    fontFamily: Big Shoulders Stencil
    fontSize: 29px
    fontWeight: 800
    lineHeight: 1
  deck-label:
    fontFamily: Barlow
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.33
  deck-name:
    fontFamily: Big Shoulders Stencil
    fontSize: 34px
    fontWeight: 800
    lineHeight: 1.06
rounded:
  sm: 4px
  md: 6px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
components:
  lane:
    backgroundColor: "{colors.deck}"
    textColor: "{colors.paint}"
    height: 44px
  lane-open:
    backgroundColor: "{colors.open-lane}"
    textColor: "{colors.on-open-lane}"
  terminal:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 12px
---

## Overview
Direction: shore to shore

Every command prints the same picture: the old server on the left, the new one on the right, the water between them. A table is one crossing. How far its boat got is how much of it arrived, so "stopped halfway" can be seen before a word is read. The words stay plain: copied, waiting, stopped, missing.

The green car deck around the terminal belongs to the showcase. The product is only what stands inside the terminal.

## Colors
Source: option marked Recommended, accepted in advance by the user, 2027-01-01. Built from a ferry's car deck: green floor paint, white lane lines, yellow for the open lane.
Jobs: action `primary` (a command to run next) and rows on their way · states `success` arrived or the same, `warning` look, `error` stopped, blocked or missing · place `deck`, `paint` and `open-lane`, only outside the terminal

Inside a real terminal these are the user's own 16 colors: blue, green, yellow, red, default and dim. The hex values are the two showcase themes. Every state also has a word. With no color, the boat's place, the broken line and the word carry it.

Details: inline

## Typography
The real tool has no typeface: the user's terminal decides. The showcase uses Noto Sans Mono (OFL), because its box drawing and block characters take exactly one cell. It is loaded with `text=`, since the normal web subsets leave those characters out. Big Shoulders Stencil (OFL) is only for the lane numbers and the name, as they are painted on a deck. Barlow (OFL) for labels.

Details: inline

## Layout
Cells of 8.4 × 19 px. Two cells of indent, at most 118 or 78 used. Designed at 80 and 120 columns.

- Crossing: name · rows on cellar · `┤` water `├` · rows on loft · state. Narrower: the water gives way first, then the state loses its time, then a long name is shortened in the middle.
- Order: what is happening, the picture, the verdict, facts, the next command last, just above the prompt.
- Showcase: lanes 232 px at the left, terminal 1032 or 696 px, keys below.

Details: inline

## Elevation & Depth
Tone only, no shadow. Inside the terminal, blank lines separate; there are no boxes.

Details: inline

## Shapes
4 px on switches and keys, 6 px on the terminal. Lanes are square.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| crossing | — | index.html, `crossing` | built |
| check line | — | index.html, `checkLines` | built |
| timetable (dry run) | — | index.html, `dryLines` | built |
| facts block (Arrived, Not sure, Safe) | — | index.html, `facts` | built |
| next command | — | index.html, `next` | built |
| prompt | — | index.html, `paintAsk` | built |
| lane, switch, key | — | index.html | built |

Characters, with the `--ascii` form: boat `▄█▄` `\_/` · wake `━` `=` · same `═` `=` · break `╳` `X` · shores `┤├` `|` · full `█` `#` · rest `░` `.`

Output: results to standard output; progress, warnings and errors to standard error. Piped, or with `--plain`: one record a line, no drawing, no redraw. `--json` for programs. Exit codes 0 done, 2 typed wrong, 3 not ready, 4 stopped halfway, 5 sides differ, 130 Ctrl+C.

## Motion
Level 1. Only the running block is redrawn, ten times a second, and only because data moved. Nothing blinks or spins. A pipe gets plain lines. Reduced motion: the same, since it is progress.

## Screens
| screen | file | source | status |
|---|---|---|---|
| check, ready and blocked | — | index.html, lanes 1 and 5 | built |
| dry run | — | index.html, lane 2 | built |
| copy, running, done, stopped, resumed | — | index.html, lanes 3, 6 and 7 | built |
| verify, same and gap | — | index.html, lanes 4 and 8 | built |
| discard, help, typing errors | — | index.html, typed | built |

## Anti-slop ledger
**Signature:** the crossing. Boats between two shores show what arrived; a gap in the double line shows where rows are missing, at their real place in the table.

**Rejected defaults:**
- spinner and one percent bar: which table is stuck → one crossing for each table
- check marks and emoji: the state → a word, and a line that arrives or breaks
- boxes around every block: nothing → blank lines
- near-black window with one neon accent: nothing → the user's own theme, light and dark shown
- waves, anchors, captain's talk: nothing → plain words, the boat is the only ferry in the output

**Conventions:**
- Job: know that every row arrived, for the person who moves a live database · compared: what is on cellar against what is on loft, before they switch the app · answers first: how much is on the other side? · world: car decks, lanes, two shores
- Tasks: check, try it dry, copy, verify, go on after a stop
- Posture: occasional · expert
- Use: a few times a year, over SSH, under pressure; scripts read the plain form
- Skeleton: subcommands, long options, a next command under each result, typed name before a drop
- Skin: the water between the numbers
- Words: copy, not migrate · stopped, not failed · loft and cellar, not target and source · pack, not batch

**Open problems:**
- The characters `▄█▄` and `━` need a font that has them: `--ascii` is the way out · index.html · 2027-01-01

**Deliberate exceptions:**
- `off-scale-spacing`: 3px — the painted lane line, drawn as the gap between two lanes · brief · 2027-01-01

## Do's and Don'ts
- Do: keep cellar left and loft right in every command.
- Do: say what arrived, what is not sure and what is safe, in this order, after every stop.
- Do: end with one command that can be run as it stands.
- Don't: use color without a word beside it.
- Don't: write over tables that are already on loft.
- Don't: add icons, emoji, boxes or spinners.
- Don't: bring the deck's green and yellow into the terminal.
