---
version: alpha
name: Stratum Audio
description: A desktop mastering app for podcasters that shows how far every voice sits from the loudness target.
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
  # macOS is the lead target. The other systems: Platform mapping, below.
  surface: "#ffffff"
  surface-raised: "#ffffff"
  surface-pane: "#f4f6f7"
  surface-sidebar: "#e9eef0"
  on-surface: "#1d1f20"
  muted: "#5b6165"
  border: "#e8ebec"
  primary: "#008198"
  on-primary: "#ffffff"
  success: "#008932"
  warning: "#c55300"
  error: "#e9152d"
  kind-1: "#1e6ef4"
  kind-2: "#b02fc2"
  kind-3: "#956d51"
  kind-4: "#56595c"
  kind-5: "#8b8f93"
  kind-1-pale: "#b4cefb"
  kind-2-pale: "#e5bcec"
  kind-3-pale: "#dccabd"
  kind-4-pale: "#c8cbcd"
  kind-5-pale: "#dcdfe1"
  target-line: "#1d1f20"
  focus: "#008198"
  surface-dark: "#1e2021"
  surface-raised-dark: "#34383a"
  surface-pane-dark: "#25282a"
  surface-sidebar-dark: "#2a2e30"
  on-surface-dark: "#e9ecec"
  muted-dark: "#a6adb0"
  border-dark: "#303435"
  primary-dark: "#00818f"
  on-primary-dark: "#ffffff"
  success-dark: "#4ad968"
  warning-dark: "#ffa056"
  error-dark: "#ff6165"
  kind-1-dark: "#5fa9ff"
  kind-2-dark: "#dc7ff2"
  kind-3-dark: "#d09c70"
  kind-4-dark: "#c2c6c8"
  kind-5-dark: "#878d91"
  target-line-dark: "#f2f5f5"
  focus-dark: "#3bddec"
typography:
  reading:
    fontFamily: -apple-system
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: -apple-system
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.23
  small:
    fontFamily: -apple-system
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.27
rounded:
  mark: 3px
  control: 6px
  group: 9px
  window: 14px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: 16px
    height: 32px
  flag:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.control}"
    height: 22px
---

## Overview
Direction: How far each voice sits from the line

For podcasters who are not sound engineers. The target loudness is one straight line across the window. Everything the app knows hangs from it: each stretch of the episode is a bar in the speaker's color, above or below the line, with the original recording pale behind the mastered one. The big reading rides at its own height and lands on the line when the episode is on target. Chrome is the system's own and stays gray, so the voices are the only strong color.

## Colors
Source: direction bundle 1, built from the platform system colors · confirmed by user, 2026-12-31. Kind hues are each system's own blue, purple, brown and grays. Purple is the guest because it stays apart from the host's blue and from the amber of a warning, not for its mood.
Jobs: action primary (Export, selection, sliders, switches) · states success, warning, error, each with its own icon and words · kinds kind-1 = host, kind-2 = guest, kind-3 = third voice, kind-4 = place recording, kind-5 = music, each with its track name · place: the loudness chart and the waveforms
Both themes follow the system. In the loudness chart the pale step is the original recording and the full step the mastered one. In the waveforms the pale shape is the peaks and the full shape the average level. Color covers a part of the window: chart, waveforms and meters.
Limits, macOS light / dark: pale steps are 1.3 to 1.7:1 / 1.6 to 2.0:1 on `surface` (Windows 1.3 to 1.9, GNOME 1.4 to 2.1): only behind a full bar, never the only place a value stands. `kind-5` is 3.3:1 on light: marks, never text. `primary-dark` is 3.5:1 on `surface-dark`: fills under white labels (4.6:1), never text. `border` is 1.2:1: hairlines only.

| token | macOS light / dark | Windows light / dark | GNOME light / dark |
|---|---|---|---|
| primary, under a label | #008198 / #00818f | #006b7a / #62cfde, black label | #1a7384 / #1a7384 |
| primary, no label (switch, slider) | the same | the same | #2190a4, Adwaita teal |
| surface | #ffffff / #1e2021 | #fbfcfc on Mica #e3ebed / #272d2f on #1d2426 | #ffffff / #1d1d20 |
| kind-1 | #1e6ef4 / #5fa9ff | #2b62d3 / #7aa7ff | #3584e4 / #78aeed |
| kind-2 | #b02fc2 / #dc7ff2 | #9c3ba6 / #db8ce4 | #9141ac / #cf8ae0 |
| kind-3 | #956d51 / #d09c70 | #8a6a4f / #cfa582 | #986a44 / #cdab8f |
| kind-4 | #56595c / #c2c6c8 | #54595c / #ccd1d3 | #5e5c64 / #cfced2 |
| kind-5 | #8b8f93 / #878d91 | #858c90 / #939a9d | #8b8991 / #918f97 |
| warning | #c55300 / #ffa056 | #9d5d00 / #fce100 | #a65d00 / #ffc252 |

In a real build primary is the app's accent; a user who set a system accent gets theirs.

Details: inline

## Typography
The system face on every target, never bundled. Tabular figures everywhere. The integrated reading is the only large type; no other number may match it.

| role | macOS | Windows | GNOME |
|---|---|---|---|
| family | -apple-system (SF Pro) | "Segoe UI Variable Text" | "Adwaita Sans", Inter |
| reading | 26/34 bold | 28/36 semibold | 26.5/34, 800 |
| body | 13/16 | 14/20 | 14.67/20 |
| small | 11/14 | 12/16 | 12/17 |
| axis | 10/13 | 12/16 | 12/16 |

macOS and GNOME: title case on buttons and menus. Windows: sentence case.

Details: inline

## Layout
Message row, loudness chart, ruler and tracks share one time axis; the playhead runs through all of them. Columns: track head, plot, meter. The mastering chain is always at the right end. Below the tracks: transport or zoom, and the scrollbar, under the plot it scrolls.

| part | macOS | Windows | GNOME |
|---|---|---|---|
| window | menu bar, unified toolbar 52 | tabs in a 48 title bar, command bar 52 | two header bars 47 |
| episodes | sidebar 188 | document tabs | popover from the header bar |
| chain | inspector 270: list, details below | pane 336 of expanders, one open | pane 316: list, then a page with Back |
| message | row above the chart | InfoBar | banner, plus a toast with Undo |
| Export | tinted toolbar button | accent button in the command bar | pill under the chain |
| transport | toolbar | bottom bar | bottom toolbar |
| export form | sheet, labels trailing | dialog, labels above, action first | dialog, boxed list, action in its header bar |

Chart: 4 px per bar with 1 px gap, 14 px (macOS) or 13 px per LU, from +4 to -11 LU.

Details: inline

## Elevation & Depth
Tone separates panes; hairlines separate tracks and list rows. Shadows only for the window, menus, popovers, dialogs and native control edges. No blur is drawn: where the system gives glass or Mica, the build uses the system's.

Details: inline

## Shapes
Each system's own radii. macOS values here are for the preview only, Apple publishes none. Windows: 8 for window and flyouts, 4 for controls. GNOME: 15 window and popover, 12 card, 9 control. Chart bars have square ends so that their length can be read.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| level line chart | — | macos.html, windows.html, gtk.html | built |
| flag and its popover | — | the same | built |
| track row (name, M, S, gain, waveform, level) | — | the same | built |
| meter, momentary and short-term | — | the same | built |
| chain step and its settings | — | the same | built |
| pop-up button, menu | — | the same | built |
| slider, number field, checkbox, switch | — | the same | built |
| export dialog | — | the same | built |

- Every pop-up button opens the app's own list in the system's shape: over the button with a leading check (macOS), over it with the accent pill (Windows), below it with a trailing check (GNOME).
- A number always has a slider and a field. The field takes "-18,5 dB" as well as "−18.5"; a value out of range stays in place with the allowed range below it.
- A slider with a negative side fills from its middle.
- The message row holds one sentence and the one step that helps. Order: peaks over the limit, off target, flagged passages, ready.
- Every step says what it changes as before → after.

## Motion
| token | value | for |
|---|---|---|
| settle | 220 ms, cubic ease-out | bars and the reading move to their new height after a change |
| switch | 167 ms (Windows), 200 ms (GNOME) | switch knob |
| all else | instant, or the system's own | menus, dialogs, selection |

Editor: operating, high repetition, pointer and keyboard, level 1. The settling bars are the one signature moment: they show what the change did. Reduced motion: every change is instant; playhead and meters keep running.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| episode editor, macOS | — | macos.html | built |
| episode editor, Windows | — | windows.html | built |
| episode editor, GNOME | — | gtk.html | built |

## Anti-slop ledger
**Signature:** the level line: target as a line, voices as bars that hang from it, the reading at its own height on the same scale.

**Rejected defaults:**
- near-black studio window with a neon accent: nothing → the system's own light and dark themes, color only in the voices
- round gauges and drawn knobs: how far a value is from its limit → plain bars on the chart's own scale
- row of number cards: the four technical values → one reading on the line, four quiet values below
- purple waveform gradients: whose voice it is → one flat color per voice, with the name beside it

**Conventions:**
- Job: get an episode even and on target before it goes out, for a podcaster · compared: each voice's loudness against the target line · answers first: which passages still stand in the way? · world: tape, faders, level meters, a workshop show
- Hard part: the average can be right while one voice is still too quiet, and the average hides it
- Tasks: see what is uneven and fix it; compare original and mastered; export for a platform
- Posture: sovereign · intermediate
- Use: about weekly, an hour at a time, alone, often offline `[suggested]`
- Skeleton: each system's own window, menus, dialog button order and undo; settings apply at once; no Save, the work saves itself
- Skin: the chart, the voice colors, the app icon
- Words: "episode", not "project" · "passage", not "region" · "original" and "mastered", not "dry" and "wet" · "the line", the target loudness · "chain" and "step", not "plug-in"

**Open problems:**
- The window does not adapt below 1232 px; narrow layouts are not designed · all screens · 2026-12-31
- The chain can be reordered by menu and keyboard, not by dragging · all screens · 2026-12-31

**Deliberate exceptions:**
- `font-reflex`: Inter — only a fallback name behind the system faces; Adwaita Sans is made from it · platform · 2026-12-31
- `one-sided-divider` — WinUI draws this line between an expander or dialog body and its next part · platform · 2026-12-31
- `cream-terracotta` — the pale yellow is WinUI's caution background, used only behind a warning · platform · 2026-12-31
- `off-scale-spacing` — control paddings and gaps follow each system's own control sizes, not one shared scale · platform · 2026-12-31

## Do's and Don'ts
- Do: put every loudness value on the same line and scale.
- Do: give a voice its color everywhere: chart, waveform, meter, lists.
- Do: say each problem in one sentence with the voice's name and the number.
- Don't: use primary for a voice, or a voice color for an action.
- Don't: draw knobs, needles, glows or a dark studio look.
- Don't: put accent stripes on cards, rows or messages.
- Don't: show one system's window parts, icons or menus on another.
- Don't: show a flag by color alone; it has an icon, a name and a value.
- Don't: call an episode ready while a passage is flagged.
