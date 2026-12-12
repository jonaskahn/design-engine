---
version: alpha
name: Proofsheet
description: Contact-sheet photo culling for working photographers, dark neutral so the frames carry the colour.
colors:
  surface: "#151515"
  surface-raised: "#222222"
  surface-sunken: "#0e0e0e"
  rebate: "#0b0b0b"
  on-surface: "#f0f0f0"
  muted: "#c2c2c2"
  subtle: "#a0a0a0"
  border: "#424242"
  pick: "#f2cd4b"
  on-pick: "#1a1500"
  reject: "#ff7261"
  selection: "#f5f5f5"
typography:
  ui-mac:
    fontFamily: "-apple-system, system-ui"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 16px
  ui-win:
    fontFamily: Selawik
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  caption:
    fontFamily: "-apple-system, Selawik"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  rebate:
    fontFamily: Barlow Condensed
    fontSize: 14px
    fontWeight: 600
    letterSpacing: 0.06em
rounded:
  mac-control: 8px
  win-control: 4px
  win-overlay: 8px
  frame: 0px
spacing:
  sp-1: 4px
  sp-2: 8px
  sp-3: 12px
  sp-4: 16px
  sp-5: 20px
  sp-6: 24px
  sp-8: 32px
components:
  contact-cell:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.muted}"
    rounded: "{rounded.frame}"
    width: 112px
    height: 95px
  rebate-strip:
    backgroundColor: "{colors.rebate}"
    textColor: "{colors.on-surface}"
    typography: "{typography.rebate}"
    height: 20px
  export-selects:
    backgroundColor: "{colors.pick}"
    textColor: "{colors.on-pick}"
    rounded: "{rounded.mac-control}"
    height: 28px
---

## Overview
Library: none (demo) · Status: draft · Direction: The proofing table · Density: compact

A sovereign, keyboard-first culling tool for photographers sitting with several hundred frames. The chrome is a true neutral grey ramp (R = G = B) so it never tints the photographs. Colour belongs to the frames; the only chrome colour is chinagraph yellow for picks and the one primary action, and chinagraph red for rejects, each always paired with a shape and a word.

## Colors
Source: derived from the subject, a proofing table. Neutral ramp is the grey card and the light table surround; yellow is a yellow chinagraph pencil circling a keeper on a contact sheet; red is the red cross on a reject. Contrast on `#151515`: on-surface 16.0:1, muted 10.3:1, subtle 7.0:1, pick 11.8:1, reject 6.8:1. `on-pick` on `pick` 11.8:1.
Platform mapping: `pick` is the app tint on macOS (system accent is respected elsewhere) and the AccentFillColor override on Windows; neutrals stay fixed so the frames are judged on neutral.
Details: inline

## Typography
macOS uses the system face (SF) at 13 pt body, 12 pt caption. Windows uses Segoe UI Variable in production; renders use Selawik (OFL) as a stand-in. Frame numbers and rebate data use Barlow Condensed (OFL), a condensed numeric face that reads like edge markings, only on frame numbers, stack and loupe captions.
Details: inline

## Layout
Sidebar of shoots, in-shoot filters, collections and keywords (232 / 236 px) · contact sheet · compare stage below it · inspector (300 px). Compact density: sidebar rows 24 px on macOS (small control size) and 28 px on Windows, toolbar 44 px / CommandBar 40 px with 28 / 32 px controls, inspector controls 24 px on macOS and 28 px on Windows, status and filter bars 28 px, every target at or above 24 px, text at or above 12 px (scanner compact floor 11). The contact sheet is a fixed 8-column grid of 112 px (macOS) / 116 px (Windows) prints on a 20 px rebate strip, four rows, so frame numbers line up like a printed sheet and 32 frames are visible.
Spacing: one 4 / 8 scale as custom properties in shared.css (`--sp-1` 4, `--sp-2` 8, `--sp-3` 12, `--sp-4` 16, `--sp-5` 20, `--sp-6` 24, `--sp-8` 32) used for every padding, margin and gap in all three stylesheets. In-group space 4 / 8 (rows, label to value, icon to label), region padding 12 / 16, between groups 12 / 16 (inspector sections 16 against 8 under a heading; sheet rows 12 against columns 8; sidebar group heads 16 against 8).
Details: inline

## Elevation & Depth
Depth is tone, not shadow: each region steps one grey up from the sheet. Only transient menus and the window itself carry a shadow. No glass on content; macOS glass is limited to system chrome (menu bar, menu), Windows Mica is a flat tonal imitation.
Details: inline

## Shapes
Frames are square-cornered like prints. macOS controls 8 px, windows follow the system radius. Windows controls 4 px, overlays 8 px. Grease-pencil marks are hand-jittered paths, not a perfect ellipse.
Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| contact cell + rebate strip | inline | demos/desktop-03-proofsheet/shared.css | built |
| compare stage with loupe | inline | demos/desktop-03-proofsheet/shared.css | built |
| inspector | inline | macos.css, windows.css | built |

## Motion
Desktop feedback-level only: selection and flag changes 83–167 ms, the loupe follows the pointer with no easing, mark drawing on Pick is a single 150 ms stroke. Nothing animates at rest; reduced motion shows the mark instantly.
Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Cull · Compare (macOS) | macos.html | assets/demo/desktop-03-proofsheet-macos.png | built |
| Cull · Compare (Windows) | windows.html | assets/demo/desktop-03-proofsheet-windows.png | built |

## Anti-slop ledger
**Signature:** the contact sheet itself: every frame sits over a film-rebate strip with its frame number, rating and flag, and picks and rejects are grease-pencil marks drawn over the frame (a circle, a cross), each backed by an icon and a word in the strip.

**Rejected defaults:**
- Photo-app dark UI with a blue accent and a card grid with soft rounded thumbnails (next default: teal or purple selection ring) → square prints on a rebate strip, selection by white outline plus an A/B letter badge.
- Star rating as five yellow dots under each thumbnail (next default: heart/like) → stars as shapes with the number, in the rebate strip.
- Neon pick/reject green and red badges (next default: colour dots) → chinagraph circle and cross plus the words Pick and Reject.
- Glass toolbar over the photographs (next default: blurred sidebar) → flat tonal chrome; glass only where macOS draws it.
- Inter / Geist for the UI (next default: Space Grotesk numerals) → system face on macOS, Selawik stand-in on Windows, a condensed edge-marking face for frame numbers only.
- Invented photographers, stock photos, hero numbers → generated abstract frames, no faces, no people.

**Conventions:**
- Tasks: cull a shoot fast. (1) Rate and flag frames with the keyboard, (2) compare near-duplicates and keep one, (3) export the selects.
- Posture: sovereign · expert (decided; brief).
- Skeleton: macOS source-list sidebar + content + inspector, unified toolbar, full menu bar with shortcuts, instant-apply inspector; Windows NavigationView-style pane, CommandBar, ContentDialog order primary first, InfoBar with Undo, Ctrl accelerators.
- Skin: rebate strips, grease-pencil marks, neutral grey ramp, chinagraph yellow and red.

**Deliberate exceptions:**
- `tight-padding` — `.stack` (burst tray) 4 px: the tray is a print mat, 4 px round the three prints so the prints stay on the sheet's column grid and the tray reads as one outlined group; a 12 px mat would push the prints off the 8-column grid · locked · 2026-12-12
- `cream-terracotta` — found inside the generated harbour photographs (lamp and sunset colours), subject imagery and not UI palette, which is a neutral grey ramp with chinagraph yellow and red · brief · 2026-12-12

## Do's and Don'ts
- Do: keep every state carried by a shape and a word as well as a colour (circle + Pick, cross + Reject, letter badge A/B).
- Do: keep the grey ramp R = G = B so the chrome never tints the frames.
- Do: take every padding, margin and gap from the `--sp-*` ladder (4 / 8 / 12 / 16 / 20 / 24 / 32); only 1 px hairline gaps between regions and bar segments are off it.
- Do: show a shortcut for every frequent command in the menu and the hint bar.
- Don't: use glass, blur or shadows on the sheet or the frames; glass only on macOS system chrome.
- Don't: use red for anything except rejects, or yellow for anything except picks and Export Selects.
- Don't: use stock photos, faces, avatars, star-rating claims or fabricated customer numbers.
- Don't: draw one-sided stripes or underlines; use a tonal fill and a full outline for selection.
- Don't: hard-code radii on macOS windows or use macOS traffic lights on Windows.
