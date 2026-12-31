---
version: alpha
name: Kiln Git
description: A native desktop Git client where the next commit is drawn as an open node at the tip of the graph, and fills as you stage hunks.
settings:
  status: confirmed 2026-12-31
  targets: [macos, windows, gnome]
  look: native
  look-source: user
  market: global · suggested
  density: compact
  icon-set: platform
  icons: balanced
  range: safe
  borders: structural
  text-direction: ltr
  breakpoints: platform
colors:
  # light values as drawn on macOS; the other systems: Platform mapping, below
  surface: "#ffffff"
  surface-raised: "#eceff2"
  on-surface: "#262626"
  muted: "#666666"
  border: "#e6e6e6"
  primary: "#c55300"
  on-primary: "#ffffff"
  accent: "#e2660a"
  staged: "#fdeadd"
  on-staged: "#a04300"
  success: "#00692a"
  error: "#c4102b"
  info: "#1e6ef4"
  diff-added: "#e1f7e6"
  diff-added-word: "#a8e6b8"
  diff-removed: "#ffebeb"
  diff-removed-word: "#f7c8c9"
  kind-1: "#474d56"
  kind-2: "#b02fc2"
  kind-3: "#008198"
  kind-4: "#1e6ef4"
  kind-5: "#564ade"
  kind-6: "#008575"
  kind-gone: "#8e8e93"
  focus: "#e2660a"
  surface-dark: "#1d1f22"
  surface-raised-dark: "#292d32"
  on-surface-dark: "#e4e4e4"
  muted-dark: "#a9aaab"
  border-dark: "#36383a"
  primary-dark: "#c55300"
  on-primary-dark: "#ffffff"
  accent-dark: "#ff9230"
  staged-dark: "#46301f"
  on-staged-dark: "#ffb27a"
  success-dark: "#4ad968"
  error-dark: "#ff8587"
  info-dark: "#5cb8ff"
  kind-1-dark: "#c3c8d0"
  kind-2-dark: "#ea8dff"
  kind-3-dark: "#3bddec"
  kind-4-dark: "#5cb8ff"
  kind-5-dark: "#a7aaff"
  kind-6-dark: "#54dfcb"
  kind-gone-dark: "#7f8288"
typography:
  # macOS ramp; the other systems use their own ramp and face
  lead:
    fontFamily: SF Pro
    fontSize: 22px
    fontWeight: 700
    lineHeight: 26px
  title:
    fontFamily: SF Pro
    fontSize: 17px
    fontWeight: 700
    lineHeight: 22px
  body:
    fontFamily: SF Pro
    fontSize: 13px
    fontWeight: 400
    lineHeight: 16px
  small:
    fontFamily: SF Pro
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
  code:
    fontFamily: SF Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  # drawn values for the macOS preview; a native build takes the system's
  check: 5px
  chip: 6px
  control: 7px
  menu: 12px
  window: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    height: 26px
    padding: 14px
  hunk-header:
    backgroundColor: "#f3f4f6"
    textColor: "{colors.on-surface}"
    height: 28px
  hunk-header-staged:
    backgroundColor: "{colors.staged}"
    textColor: "{colors.on-staged}"
    height: 28px
  commit-row:
    textColor: "{colors.on-surface}"
    height: 28px
  branch-label:
    textColor: "{colors.on-surface}"
    rounded: "{rounded.chip}"
    height: 18px
---

## Overview
Direction: The one still open

A tool used all day by people who know Git. It answers one question before anything else: what goes into the next commit, and where will it land? The next commit is a ring on the lane of the branch you are on. The ring has one segment for each open hunk. Staging a hunk fills its segment. The count, the summary and the Commit button sit beside the ring, and a dashed line joins it to the last commit. Committing turns the ring into a solid node and a new row, in the same place.

Everything around that is the system's own: window, toolbar, sidebar, menus, dialogs, type and icons. One product, three frames.

## Colors
Source: built from the color jobs, picked with bundle 1 on 2026-12-31. Values start from each system's own color table: macOS system orange (Increase Contrast), the Windows orange family as an accent override, Adwaita `--accent-orange` darkened under labels.
Jobs: action `primary` · states `success` (added), `error` (removed, failed), `info` · kinds: `kind-1` main, `kind-2` to `kind-6` one per live branch in the order it was made, `kind-gone` a branch that no longer exists · place `accent`, the ring and dashed line of the next commit

- Ember is the only warm hue in the window. It means "this goes into the next commit": ring, dashed line, ticked checkboxes, staged hunk headers, Commit. Branch lanes are all cool, so nothing competes with it.
- A lane color always has a second sign: the branch name in the label and in the sidebar. `main` is also thicker than the others.
- Lane hues are each system's own cool colors, dealt out in the order the branches were made. `kind-2` is the system purple: the first one after gray that stays apart from ember and from the green and red of a diff. It has no meaning of its own.
- Added and removed lines carry `+` and `−` beside the tint.
- Dark: own neutral ramp, layers by lighter tone, lanes and ember one step brighter. The app follows the system setting and has no switch of its own.
- Limits, macOS light / dark: `accent` is 3.4:1 / 7.4:1 on `surface`: ring and line, never text and never under a white label; labels stand on `primary` (4.6:1). Open ring segments are 1.6:1 / 2.2:1: pale on purpose, so that staged ones differ in grayscale too; the count beside the ring carries the value. `kind-gone` is 3.3:1 on light: lines, never text. `kind-3`, `kind-4` and `kind-6` are 4.6:1 on light: no paler step under text.

Platform mapping (light / dark):

| token | macOS | Windows | GNOME |
|---|---|---|---|
| `primary` (under a label) | #c55300 / #c55300 | #b34700 / #ff9d5c with black text | #b84600 / #b84600 |
| `accent` (ring, line) | #e2660a / #ff9230 | #e2660a / #ff9d5c | #e2600a / #ff9c5b |
| `surface` (graph) | #ffffff / #1d1f22 | #fafbfc / #272b2f | #ffffff / #1d1d20 |
| `surface-raised` (sidebar, window) | #eceff2 / #292d32 | #eef1f4 / #1f2327 (Mica) | #ebebed / #2e2e32 |
| `success` | #00692a / #4ad968 | #0f7b0f / #6ccb5f | #136b41 / #78e9ab |
| `error` | #c4102b / #ff8587 | #c42b1c / #ff99a4 | #c01c28 / #ff938c |
| `kind-1` main | #474d56 / #c3c8d0 | #454c55 / #c5cad1 | #4c4b55 / #c9c9d1 |
| `kind-2` | #b02fc2 / #ea8dff | #8b3fb5 / #cf94ee | #9141ac / #d59bea |
| `kind-3` | #008198 / #3bddec | #038387 / #4fd1d5 | #1b7d8e / #5fcfe0 |
| `kind-4` | #1e6ef4 / #5cb8ff | #0067c0 / #60cdff | #2a73cc / #81bfff |

In a native build these are the app's accent slot (`AccentColor`, accent resource override, `--accent-bg-color`). A person's own accent choice wins where the system says so; the ring then takes that accent.

Details: inline

## Typography
The system face on every target; no brand face. Code is the system's monospace. Numbers that change in place are tabular.

| role | macOS | Windows | GNOME |
|---|---|---|---|
| lead ("3 of 7 hunks") | SF Pro 22/26 bold | Segoe UI Variable 24/30 semibold | Adwaita Sans `.title-1` 26.5 extra bold |
| commit title | 17/22 bold | Subtitle 20/28 semibold | `.title-2` 20 extra bold |
| body | 13/16 | Body 14/20 | Body 11 pt (14.67 px) |
| small | 11/14 | Caption 12/16 | `.caption` 12 |
| code | SF Mono 12 | Cascadia Mono 12 | Adwaita Mono 13 |

Code size is a setting, 11 to 16. SF and Segoe fonts are named in the stack and never shipped. Web previews of the GNOME version load Inter and Iosevka Charon Mono (both OFL) as stand-ins.

Details: inline

## Layout
Three columns: sidebar (branches, origin, tags, stashes), graph, diff. The next commit is pinned on top of the graph column, the history scrolls under it. The divider between graph and diff can be dragged or moved with the arrow keys; neither side goes under 360 px (graph) or 420 px (diff).

The title is what people read in the list, so it gets the width first. While the graph column is under 590 px (macOS), 620 px (Windows) or 560 px (GNOME), labels say only what is new and the author is two plain initials (GNOME keeps the full name in its second line); from that width on, labels are full and the author is a first name. The start width is set so that a title of 45 to 50 characters fits next to a short label. To pay for it, the line numbers in the diff are only as wide as the file's longest number.

| | macOS | Windows | GNOME |
|---|---|---|---|
| sidebar / graph / diff | 212 / 482 / rest | 228 / 510 / rest | 232 / 456 / rest |
| commit row | 28, one line with author and time | 32, one line with author and time | 50, two lines: title, then author and time |
| lane step | 14 | 14 | 16 |
| commands | menu bar with everything, unified toolbar, search field at the end | title bar with centered search, command bar with labels, overflow | three header bars, primary menu, search under the sidebar header |
| filter for hunks | pop-up button | combo box | toggle group in the header bar |
| diff files | full-width sections | expander cards, radius 4 | `.card`, radius 12 |
| settings | separate window, applies at once | page in the navigation pane | preferences dialog with boxed lists |
| Amend | checkbox beside Commit and in the Commit menu | checkbox beside Commit | main menu; the checkbox appears while it is on |

Lanes: `main` is always the first lane. Every other branch takes the first free lane for as long as it lives, so lanes are used again.

Details: inline

## Elevation & Depth
Tone separates the regions: sidebar, graph, diff. One hairline between graph and diff, drawn by the split view. Shadows only on the system's floating parts: window, menu, sheet or dialog, notice, and GNOME cards.

Details: inline

## Shapes
Each system's own scale. macOS: concentric with the container, values here are for the preview only. Windows: 8 for windows and overlays, 4 for controls and cards. GNOME: 9 for controls, 12 for cards, 15 for popovers and the window, 18 for alerts. The ring and nodes are the only circles besides system parts.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| next-commit (ring, count, summary, Commit) | — | macos.html, windows.html, gtk.html | built |
| commit-graph and commit-row | — | same | built |
| branch-label | — | same | built |
| diff file, hunk, line | — | same | built |
| sidebar row | — | same | built |
| select, menu, menu bar | — | same | built |
| text field, checkbox, switch, slider | — | same | built |
| dialog (sheet, ContentDialog, AdwDialog, AdwAlertDialog) | — | same | built |
| notice (floating bar, InfoBar, toast, banner) | — | same | built |

- **Next commit.** Ring: one segment per hunk up to 14, then one arc. Zero staged: all segments gray, Commit is off and says why. No changes: a plain ring and "No changes". Commit names its effect: "Commit 3 hunks".
- **Branch label.** Dot and pale tint: a local branch. Check mark and bold: the branch you are on. Outline and cloud (GNOME: server) glyph: only on origin. A cloud inside a tinted label: the same commit here and on origin. Neutral outline: a tag. In a narrow list (Layout): the branch you are on is the check mark alone, since its name stands in the line under the count, just above; its place on origin reads "origin"; other branches keep the name in their tint, without dot and cloud. The commit's own page always shows the full label.
- **Hunk.** The header is the checkbox. Staged: pale ember header and the word "Staged". Not staged: gray header and Discard.
- **Select.** Closed and open belong to the system: pop-up button with ticks, combo box with the item pill, combo row with a popover.
- **Notice.** Success leaves after 7 seconds unless the pointer or focus is on it, and always offers Undo when there is something to undo. A failure stays until it is closed or solved.

## Motion
Level 1, feedback only. Tokens: segment fill 160 ms linear · new commit row 220 ms `cubic-bezier(.2,.7,.3,1)`, 12 px · node from ember to its lane color 420 ms linear.
Reduced motion: the row and node appear at once, the spinner turns slowly.

Main window — operating · high repetition · desktop pointer and keyboard → level 1

| moment | trigger | pattern | source | reduced motion |
|---|---|---|---|---|
| stage a hunk | checkbox, Space | its ring segment changes color | tune | instant |
| commit | Commit, Ctrl or ⌘ + Enter | the row lands under the ring, the node cools from ember to the lane color | compose, the one signature moment | instant |
| open a commit | row click, arrow keys | detail changes in place | inherit | instant |
| fetch, pull, push | toolbar | the button's own glyph becomes a spinner | inherit | slow spinner |

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Main window, macOS | — | macos.html | built |
| Main window, Windows 11 | — | windows.html | built |
| Main window, GNOME | — | gtk.html | built |
| Settings, New Branch, alerts, shortcuts, About | — | inside each file | built |

## Anti-slop ledger
**Signature:** the next commit as an open, segmented ring on your branch's lane, with the form that closes it beside it.

**Rejected defaults:**
- The railway-map graph with thick colored lines: which line is which branch → thin lanes in quiet cool colors, the name in the label, one warm node
- A commit panel in the bottom corner: where to write the message → the commit is written where it will land
- Avatar circles in every row: who wrote it → the author's first name, or two plain letters in a narrow list
- Dark only, "for developers": nothing → both themes, following the system
- One accent for links, icons and selection: what can be pressed → the system's own controls; ember only for the next commit

**Conventions:**
- Job: decide what goes into the next commit, for a developer after a day of mixed edits · compared: the staged hunks against the one change they mean to commit · answers first: what goes into the next commit, and on which branch? · world: commits, branches, hunks
- Tasks: stage hunks and commit; see where branches stand; read an old change
- Posture: sovereign · expert
- Use: all day, many short visits, interrupted by reviews and builds; remembers the draft summary
- Skeleton: sidebar, list, detail; dialogs and button order as each system has them; settings apply at once
- Skin: the ring, lane colors, branch labels, the ember tint of staged work
- Words: "changes" for what is not committed; "hunk", not "chunk"; "stage", not "add"; "origin" for the remote; "stash", not "shelf"; "discard", not "revert", for throwing a hunk away
- Departures: gray glyphs in the macOS sidebar, not the accent, because ember is kept for the next commit. Ember is the color the name suggests; it stays because lanes, added and removed lines leave only this hue free
- Remote: the origin group says when it was last fetched. After a fetch, Undo still works; after a pull or a push it doesn't, and the message says so

**Deliberate exceptions:**
- `one-sided-divider` — toolbar, pane and list edges: the split view, header bar and boxed list draw these lines themselves · platform · 2026-12-31
- `off-scale-spacing` — paddings and heights are each system's own control metrics, not one shared scale · platform · 2026-12-31
- `font-reflex`: Inter — upstream of Adwaita Sans, only a web stand-in in the GNOME preview · platform · 2026-12-31
- `icon-missing` — the search field carries its search icon, the scanner reads only the input · platform · 2026-12-31

## Do's and Don'ts
- Do: keep ember for what goes into the next commit.
- Do: show the branch name wherever its color appears; the branch you are on may be named by the check mark and the line under the count.
- Do: give every action an Undo until it has left the machine.
- Do: say what the button will do with a number: "Commit 3 hunks".
- Don't: use one-sided accent borders on cards, hunks, rows or tabs.
- Don't: put a menu bar on GNOME, traffic lights on Windows, or minimize and maximize buttons in the GNOME header bar.
- Don't: use one icon set on all three systems.
- Don't: thicken lanes into a transit map, or make the graph glow on black.
- Don't: add avatars, streaks or commit statistics to the graph.
- Don't: hide why Commit is off.
- Don't: use a web-style modal on macOS instead of a sheet.
- Don't: tint sidebar icons or selections with ember.
