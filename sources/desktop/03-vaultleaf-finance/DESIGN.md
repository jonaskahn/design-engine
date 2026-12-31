---
version: alpha
name: Vaultleaf Finance
description: A local-first household ledger that shows where money is and what it is for as two bars of the same length.
settings:
  status: confirmed 2026-12-31
  targets: [macos, windows, gnome]
  look: native
  look-source: user
  market: global (en-US) · suggested
  density: compact
  icon-set: platform
  icons: balanced
  range: safe
  borders: structural
  text-direction: ltr
  breakpoints: platform
colors:
  surface: "#ffffff"
  surface-dark: "#1f2122"
  surface-raised: "#f5f7f7"
  surface-raised-dark: "#292c2e"
  on-surface: "rgb(0 0 0 / .85)"
  on-surface-dark: "rgb(255 255 255 / .88)"
  muted: "#5f6368"
  muted-dark: "#a6abae"
  border: "rgb(0 0 0 / .1)"
  border-dark: "rgb(255 255 255 / .13)"
  primary: "#0b6470"
  primary-dark: "#17808e"
  on-primary: "#ffffff"
  primary-text: "#0b6470"
  primary-text-dark: "#74ceda"
  place: "#ddeef0"
  place-dark: "#1f3d42"
  account: "#5d6b73"
  account-dark: "#8a9ba5"
  on-account: "#ffffff"
  on-account-dark: "#15130f"
  kind-1: "#4c97d8"
  kind-2: "#c68500"
  kind-3: "#5c9e3a"
  kind-4: "#e0688f"
  kind-5: "#9a83dd"
  on-kind: "#15130f"
  success: "#1a7336"
  success-dark: "#6fce85"
  warning: "#8a5300"
  warning-dark: "#f0b45a"
  error: "#c4221b"
  error-dark: "#ff7b72"
  focus: "{colors.primary-text}"
typography:
  figure:
    fontFamily: Besley
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  figure-small:
    fontFamily: Besley
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
  body:
    fontFamily: "-apple-system, SF Pro Text, system-ui"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 16px
  small:
    fontFamily: "-apple-system, SF Pro Text, system-ui"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
rounded:
  segment: 4px
  control: 7px
  card: 10px
  dialog: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
icons:
  envelopes: "envelope-simple · mail · mail-unread"
  ledger: "list-bullets · text_bullet_list · view-list-bullet"
  reconcile: "columns · layout_column_two · view-dual"
  cash-flow: "chart-bar · data_bar_vertical · network-transmit-receive"
  add: "plus · add · list-add"
  cleared: "check · checkmark · object-select"
  waiting: "clock · clock · document-open-recent"
  differs: "warning · warning · dialog-warning"
  locked: "lock-simple · lock_closed · system-lock-screen"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    padding: 0 11px
    height: 24px
  segment-kind:
    textColor: "{colors.on-kind}"
    rounded: "{rounded.segment}"
    height: 42px
  segment-account:
    backgroundColor: "{colors.account}"
    textColor: "{colors.on-account}"
    rounded: "{rounded.segment}"
    height: 42px
---

## Overview
Direction: Both sides, same length

A household ledger used a few times a week, ten minutes at a time. Double entry says that every amount stands in two places. The app draws exactly that: a slate bar for where the money is or came from, a bar in form-paper colors for what it is for or went to, always the same length. What has no twin shows as a gap. Everything around the bars is the plain system: its window, its menus, its controls, its typeface.

Values in the front matter are the lead target's (macOS). Other targets: Platform mapping below.

Details: inline

## Colors
Source: built for this product. Kinds from the paper colors of multi-part receipt forms, action from bottle-green bank ink. Direction 1, picked by the user on 2026-12-31.
Jobs: action petrol · states system green, amber and red, always with icon and word · kinds kind-1 = Home, kind-2 = Food, kind-3 = Transit, kind-4 = Care, kind-5 = Later, always with the group's name · place petrol tint on the open item and money still free
- Accounts and income are slate, never a kind color.
- Kinds keep the same value in light and dark. Limits: 3.1 to 3.3:1 on white, 3.8 to 5.2:1 on the dark grounds, 2.98 to 3.1:1 on GNOME's #fafafb: bars and dots, never text. On the petrol tint they fall to 2.6:1, so the chosen month gets an outline, not a tint. Dark ink on them is 5.6:1 or more.
- Money that is free or kept is an outlined pale petrol segment: dashed while it waits for a job, solid once it is kept.
- Negative amounts carry a minus sign (U+2212). Red only when an envelope is over.
- Both themes follow the system. No switch in the app.

### Platform mapping

| token | macOS | Windows | GNOME |
|---|---|---|---|
| primary, light / dark | app accent `#0b6470` / `#17808e` | accent override `#0b6470` / `#74ceda` with `#101010` text | `--accent-bg-color` `#0b6470` / `#17808e` |
| surface, light / dark | window `#ffffff` / `#1f2122` | layer `#fafbfb` / `#262a2c` on `#f0f4f5` / `#1d2224` | window `#fafafb` / `#222226` |
| surface-raised, light / dark | `#f5f7f7` / `#292c2e` | card `#ffffff` / `#2d3133` | card `#ffffff` / `#343438` |
| success, light / dark | `#1a7336` / `#6fce85` | `#0f7b0f` / `#6ccb5f` | `#17764a` / `#78e9ab` |
| warning, light / dark | `#8a5300` / `#f0b45a` | `#8a5000` / `#fce100` | `#8a5300` / `#ffc252` |
| error, light / dark | `#c4221b` / `#ff7b72` | `#c42b1c` / `#ff99a4` | `#c30f18` / `#ff938c` |
| selected row | accent fill, white text | 10% accent tint | opens a dialog, no selection |

The user's own system accent replaces `primary` where the system offers it. Kinds never change.

Details: inline

## Typography
Every word is set in the system's own face. One brand face, for amounts that decide something: Besley 600 (SIL OFL), a slab, the familiar choice for a ledger and picked by the user. It marks the one amount that decides. It is used for the lead figure and the amount in the details, nowhere else. Fallback: Georgia.

| style | macOS | Windows | GNOME |
|---|---|---|---|
| family | SF Pro | Segoe UI Variable | Adwaita Sans |
| body | 13/16 | 14/20 | 11pt, 14.67/20 |
| small | 11/14 | 12/16 | 12/17 |
| screen title | 15 bold in the toolbar | 28/36 semibold on the page | the view switcher |
| lead figure | 40 | 40 | 42 |

Columns of numbers use tabular figures, two decimals, end-aligned; the currency stands in the column head.

Details: inline

## Layout
Four views: Envelopes, Ledger, Reconcile, Cash Flow. Each opens with its lead (figure, one sentence, two bars), then the rows behind it. The primary action stands beside the figure.

| part | macOS | Windows | GNOME |
|---|---|---|---|
| views | sidebar 216, with accounts below | NavigationView 248 / 48, Settings last | view switcher in the header bar |
| accounts | sidebar | NavigationView | sidebar 252, in Ledger only |
| details of a row | trailing inspector 270 | card 272 beside the list | dialog |
| rows | table, 24 | table, 32 | boxed lists, 54; envelopes in three columns |
| commands | menu bar, toolbar | command bar with "more" menu | header bar, main menu |
| messages with Undo | status line, Edit › Undo | InfoBar | toast |
| settings | Settings window, ⌘, | page | Preferences dialog |
| forms | labels trailing-aligned, sheet, Cancel then action | labels on top, ContentDialog, action then Cancel | rows with inner titles, actions in the header bar |

Proposed small windows, not drawn yet: macOS 900 × 600 (inspector folds first), Windows 500 wide (navigation goes compact, details go below), GNOME 360 × 294 (switcher moves to the bottom, bars stack their captions).

Details: inline

## Elevation & Depth
Surfaces separate by tone. Shadows belong to the system's floating parts: window, popup, dialog, and the cards of Windows and GNOME. No glass is painted; in a build the system's own material goes behind the macOS sidebar and Mica behind the Windows frame.

Details: inline

## Shapes
Bars are nearly square, so their ends can be compared: segment radius 4 on macOS, 3 on Windows, 6 on GNOME, gap 2. Controls take each system's radius: macOS 7, Windows 4, GNOME 9. Cards 10, 4 and 12. Windows 16, 8 and 15. The macOS radii are approximate; a build uses the system's.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| two sides (paired bars) | — | macos.html, windows.html, gtk.html | verified |
| statement strip | — | all three | verified |
| lead figure | — | all three | verified |
| select | — | all three | verified |
| text field, date field with calendar | — | all three | verified |
| checkbox, switch, slider | — | all three | built |
| segmented choice | — | all three | verified |
| menu | — | all three | verified |
| dialog | — | all three | verified |
| envelope list | — | all three | verified |
| ledger list | — | all three | verified |
| mismatch card | — | all three | verified |
| in and out chart, with table | — | all three | verified |
| message with Undo | — | all three | verified |

- **Two sides:** two rows, one scale, one total. Slate above, kinds below. A segment is a button when it leads somewhere. Its label drops out when it does not fit; tooltip, accessible name and the list below keep it.
- **Statement strip:** one column per statement line, bank above ledger. Filled: agrees. Amber with warning sign: amounts differ. Dashed: the other side has no such line. Clock: the bank is still to come.
- **Select:** one component everywhere, never the browser's own. macOS and Windows lay the list over the field with the chosen row in place; GNOME opens a popover below. Chosen row: check (macOS, GNOME) or pill (Windows). Envelope lists show group, color and what is left.
- **Money moves** show both envelopes before and after, before the button is pressed.
- **Locked entries** can't be edited or deleted. A mistake gets a correction as a new entry.

Details: inline

## Motion
Operating, met many times: level 1, feedback only.

| moment | trigger | pattern | timing | reduced motion |
|---|---|---|---|---|
| money moves | Move Money, Undo | segments slide to their new length | 240 ms, `cubic-bezier(.2,0,0,1)` | instant |
| list, menu, calendar | press | short fade and 4 px travel | 120 ms | instant |
| dialog | press | short fade and 8 px travel | 180 ms | instant |
| switch | press | knob travels | 167 ms | instant |

In a build the system's own transitions replace the last three. Amounts never count up.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Envelopes | — | macos.html opens here | verified |
| Reconcile | — | windows.html opens here | verified |
| Cash Flow | — | gtk.html opens here | verified |
| Ledger | — | all three | verified |
| Settings | — | all three | built |
| First run, import of a statement | — | — | planned |

Every file holds all four main screens; `#env`, `#ledger`, `#recon` and `#flow` open one directly.

## Anti-slop ledger
**Signature:** two bars of the same length, slate for where, paper colors for what for; a gap is money or a line without a twin.

**Rejected defaults:**
- green as the color of money: nothing → petrol for actions only
- ruled cream ledger page with a serif: that the numbers are kept with care → both sides drawn at one length, tabular figures, one slab for the deciding amount
- row of key-figure cards with arrows: how the month went → one figure and its two bars
- donut of spending: what share went where → paired bars and stacked columns

**Conventions:**
- Job: see what is really free and get the ledger to agree with the bank, for a household · compared: the money in the accounts against what it is promised to (Envelopes), the ledger against the bank (Reconcile), one month against the others (Cash Flow) · answers first: what is still free? · what does not match? · how much was kept? · world: multi-part forms, envelopes, statements
- Tasks: cover and fill envelopes · enter and check entries · settle a statement
- Posture: sovereign, intermediate
- Use: a few times a week, ten minutes; the statement once a month; two people, one computer, no connection needed
- Skeleton: each system's own navigation, dialogs, button order and settings that count at once
- Skin: the bars, the kind colors, the lead figure, the app icon
- Words: "envelope", not "budget" or "category" · "entry", not "transaction" · "to assign", not "unallocated" · "waiting", not "pending" · "cleared" · "locked", not "reconciled entry" · "apart", not "discrepancy"
- Capitals: header case on macOS and GNOME, sentence case on Windows. Names of the user's own envelopes stay as typed

**Open problems:**
- Small windows are described, not drawn · Layout · 2026-12-31
- Amounts in segments under about 45 px show only in the tooltip and the list · two sides · 2026-12-31

**Deliberate exceptions:**
- `font-reflex`: Inter — fallback name only, the upstream of Adwaita Sans and the stand-in when a system face is missing · platform · 2026-12-31
- `one-sided-divider` — the split-view, status-line and dialog separators each system draws · platform · 2026-12-31
- `cream-terracotta` — the pale yellow is each system's caution background, used only behind a warning · platform · 2026-12-31
- `icon-missing` — the search field carries its search icon, the scanner reads only the input · brief · 2026-12-31
- `off-scale-spacing` — controls take each system's own padding (WinUI 11/5, GNOME 6 px grid, macOS 24 px rows); the spacing tokens cover the space between parts · platform · 2026-12-31

## Do's and Don'ts
- Do: keep both bars on one scale and print the same total at both ends.
- Do: name every state in a word beside its icon.
- Do: show both sides of a change before it counts, and offer Undo after it.
- Do: draw each system's own window parts, icons and control shapes.
- Don't: use a kind color for an action, a state or an account.
- Don't: set Besley on labels, tables or buttons.
- Don't: show key-figure cards, donuts, gauges or trend arrows.
- Don't: put a stripe on one side of a card or row.
- Don't: show traffic lights on Windows, a menu bar on GNOME, or minimize and maximize on GNOME.
- Don't: say "reconciled" while a line is still open; waiting lines are named.
- Don't: compare a month that isn't over with a full one.
