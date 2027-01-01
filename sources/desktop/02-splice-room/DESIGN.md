---
version: alpha
name: Splice Room
description: A desktop tool for oral history archives. Read an interview back against its tape, and cut out what the speaker asked to keep closed.
settings:
  status: confirmed 2027-01-01
  targets: [macos, windows, gnome]
  look: native
  look-source: user
  market: en-GB · suggested
  density: compact
  icon-set: platform
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: platform
colors:
  primary: "#1c4f9c"
  primary-dark: "#8fc0f0"
  on-primary: "#ffffff"
  on-primary-dark: "#0c2136"
  surface-bench: "#bcd7ee"
  surface-bench-dark: "#2c5172"
  on-bench: "#14263a"
  on-bench-dark: "#eef5fb"
  tape: "#4b2529"
  leader: "#f7c92e"
  on-leader: "#2b2000"
  closed: "#fdf0c2"
  closed-dark: "#4a3c10"
  on-closed: "#3b2c00"
  on-closed-dark: "#fdf0c2"
  current-line: "#e6eff9"
  current-line-dark: "#24384c"
  warning: "#8a4b00"
  error: "#b3261e"
  kind-1: "#f7e8cf"
  kind-2: "#a5dcae"
  kind-3: "#8fc8f5"
  head-leader: "#2f8f5b"
  tail-leader: "#c8402f"
  focus: "#1c4f9c"
typography:
  display:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 46px
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: -0.02em
  spoken:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  spoken-current:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 20px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  closed-passage:
    backgroundColor: "{colors.closed}"
    textColor: "{colors.on-closed}"
---

## Overview
Direction: the promise and the tape. The whole side lies on the bench. What the speaker asked to keep closed is cut out on the slant, lifted off, and yellow leader fills the gap. It feels like a workbench: one big object, plain tools around it.

Details: inline

## Colors
Source: built from the subject. Oxide brown tape, pale blue splicing tape, yellow leader, green leader at the head and red at the tail. Direction picked by the user as the option marked Recommended, 2027-01-01.
Jobs: action `primary` · states `warning`, `error` · closed `leader` and `closed`, always with a lock and the word · kinds = voices: `kind-1` narrator, `kind-2` third voice, `kind-3` interviewer, always with their own track · place `surface-bench`.
Both themes follow the system. The tape keeps its colors in both. The leaders at the two ends are a tape convention, not states.

Details: inline

## Typography
The system face draws every control, menu and label. Atkinson Hyperlegible Next (SIL OFL 1.1) draws what was said, and the time that goes out: its letters are hard to mix up, which is what proofreading needs.

Details: inline

## Platform mapping
| token | macOS | Windows | GNOME |
|---|---|---|---|
| primary | app accent | accent fill | `--accent-bg-color` |
| UI face | SF Pro 13 | Segoe UI Variable 14 | Adwaita Sans 11pt |
| closing a passage | sheet, Cancel then action | ContentDialog, action first | AdwDialog, buttons in the header bar |
| Side A and B | segmented tabs in the toolbar | tabs in the title bar | toggle group in the header bar |
| playing | toolbar group | command bar | bottom bar |
| all commands | menu bar | More menu | main menu |
| message with Undo | panel in the window | InfoBar | toast |

## Layout
One window: bar, bench across the full width, transcript, side panel of 308px. The bench always shows the whole side, so nothing closed is off screen. Checked lines at the start fold into one row.

Details: inline

## Elevation & Depth
Only the lifted pieces of tape cast a shadow inside the window. Everything else is separated by tone.

Details: inline

## Shapes
Each system's own radii on controls. The slanted cut belongs to tape and closed passages only.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| tape bench | — | macos.html, windows.html, gtk.html | built |
| transcript line | — | same | built |
| closed passage | — | same | built |
| request list | — | same | built |
| select, menu, slider, field, switch, dialog | — | same, one skin per system | built |

## Motion
| moment | pattern | reduced motion |
|---|---|---|
| passage closed | its piece lifts 24px off the tape, 280 ms, decelerating | already lifted |
| dialog opens | fade and 8px travel, 180 ms | instant |
| playing | the playhead follows the sound | the same, it carries information |

## Screens
| screen | file | source | status |
|---|---|---|---|
| Interview, macOS | — | macos.html | built |
| Interview, Windows | — | windows.html | built |
| Interview, GNOME | — | gtk.html | built |

## Anti-slop ledger
**Signature:** closed passages are cut out of the tape and lifted. Cover the numbers, and you still see how much is held back and where.

**Rejected defaults:**
- dark audio editor with neon waveforms: nothing → the tape on a pale blue bench
- cream paper with a serif: the feeling of an archive → the tape and the speaker's own words
- padlock list of restrictions: how much is missing → the gaps in the tape
- avatars for speakers: who is talking → a track each

**Conventions:**
- Job: an archivist makes a copy that can go out · compared: what the speaker asked for, against what is cut · answers first: how much goes out, and which request is still open · world: tape, leader, splices, release form
- Tasks: correct a line against its sound · close a passage · mark speaker and place
- Posture: sovereign · intermediate [suggested]
- Use: hours at a time, several visits per tape [suggested]
- Skeleton: each system's own window, menus, dialogs and shortcuts
- Skin: the bench, closed passages, the typeface of the spoken words
- Words: passage, not clip · closed, not redacted · open copy, not public version · request, not restriction

**Open problems:**
- Icons stand in for SF Symbols, Segoe Fluent Icons and Adwaita symbolic icons · all three previews · 2027-01-01
- Drawn radii and control heights on macOS are approximate; Apple publishes none · macos.html · 2027-01-01
- The preview keeps nothing after a reload; the app must save every line · all three · 2027-01-01
- A focused text field on Windows is ringed on all sides; WinUI draws a line under it · windows.html · 2027-01-01

**Deliberate exceptions:**
- none

## Do's and Don'ts
- Do: show a closed passage as a gap, in every copy and at every size.
- Do: keep the speaker's request in their own words beside the cut that answers it.
- Don't: use yellow for anything that is not closed, asked to be closed, or uncertain.
- Don't: let an open copy out while a request has no passage.
- Don't: use the slanted cut on buttons or cards.
