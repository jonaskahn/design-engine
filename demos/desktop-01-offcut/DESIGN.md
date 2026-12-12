---
version: alpha
name: Offcut
description: Cut-list optimiser for woodworkers and cabinet makers; the cutting layout is drawn as a shop drawing on real plywood tone inside native OS chrome.
colors:
  primary: "#2a5ba8"
  chalk-ink: "#1f4785"
  surface: "#f6f8fa"
  on-surface: "#1b2028"
  muted: "#4a5461"
  ply-sheet: "#ecdab6"
  ply-part: "#dfbd86"
  ply-grain: "#9a7236"
  ink: "#232830"
  paper: "#fbf8f0"
  keep: "#2a6a4b"
  warning-fill: "#fff2d1"
  warning-edge: "#c8911a"
  warning-ink: "#5c3c00"
typography:
  dimension:
    fontFamily: Osifont
    fontSize: 14px
    fontWeight: 400
  ui-macos:
    fontFamily: "-apple-system, system-ui"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 16px
  ui-windows:
    fontFamily: Selawik
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
rounded:
  win-control: 4px
  win-overlay: 8px
  mac-control: 6px
  mac-card: 10px
spacing:
  s2: 2px
  s3: 3px
  s4: 4px
  s5: 5px
  s6: 6px
  s7: 7px
  s8: 8px
  s9: 9px
  s10: 10px
  s12: 12px
  s14: 14px
  s16: 16px
  s18: 18px
  s20: 20px
  s24: 24px
  s28: 28px
  s32: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.win-control}"
    height: 32px
---

## Overview

Offcut nests parts onto sheet stock and shows the saw-cut order and the offcut worth keeping. Posture: sovereign, intermediate-to-expert, compact density. The cutting layout is drawn like a shop drawing; chrome is cool and neutral so the plywood is the one warm object. Light theme in both renders. Details: brief.md.

## Colors

Plywood tones come from a Baltic birch face veneer; ink from a carpenter's pencil; the action blue from builder's chalk line. Chrome neutrals are cool greys. Mapping: `primary` is the macOS accent slot and the WinUI accent override.
Details: inline.

## Typography

Chrome uses each platform's own face (SF system stack on macOS; Selawik standing in for Segoe UI Variable on Windows). Dimension text on the canvas only uses Osifont (ISO 3098 drafting face).
Details: inline.

## Layout

Sidebar or navigation pane, central sheet canvas, right inspector (296 px macOS, 324 px Windows). Windows follows a 4 px grid.

## Elevation & Depth

macOS: Liquid Glass on the menu bar and toolbar groups only. Windows: Mica title area, solid elsewhere. Content layers are never glass.

## Shapes

macOS window radius is the system's (drawn 22 px here, not a spec value); controls 6 px. Windows: 4 px controls, 8 px window and cards.

## Components

Toolbar and command bar with Optimise, kerf field, mm/in toggle, Undo/Redo, Export; sheet pager "Sheet 2 of 3"; warning notice (macOS) or InfoBar (Windows) with action; inspector cards; sheet summary.

## Motion

Feedback-level only (hover, press, selection fill 83-167 ms on Windows, 150 ms on macOS); no render depends on motion.

## Screens

| screen | file | status |
|---|---|---|
| Sheet 2 of 3, macOS | macos.html | built |
| Sheet 2 of 3, Windows | windows.html | built |

## Anti-slop ledger

**Signature:** the sheet drawn as a shop drawing: birch ply with grain, to-scale 3.2 mm kerf, numbered pencil cut marks, drafting-face dimension chains, and the kept offcut tagged like a stock sticker.

**Rejected defaults:**
- Dark IDE-style CAD workspace with neon accent (next default: near-black plus acid accent) -> light shop-drawing sheet on cool chrome.
- Inter/Roboto in a native window (next: Geist, Space Grotesk) -> platform faces; Osifont for dimensions only.
- Cream paper and terracotta "craft" look (wave 2) -> warm tone only on the plywood, everything else cool.
- Grid-paper canvas background -> plain canvas; the drawing carries the structure.
- KPI card row of waste stats -> a plain summary list in the inspector.
- Sparkle icon on Optimise -> puzzle-piece (nesting) icon.

**Conventions:**
- Tasks: 1 enter parts and stock and run Optimise; 2 read the layout and cut order sheet by sheet; 3 fix unplaceable parts and keep offcuts.
- Posture: sovereign, intermediate-to-expert, compact.
- macOS: full menu bar with shortcuts, source-list sidebar, inspector, settings apply instantly, Cmd+Z. Windows: NavigationView-style pane, command bar, InfoBar, Ctrl+Z, dialog order primary first.

**Deliberate exceptions:**
- `backdrop-blur` — Liquid Glass on the macOS menu bar and toolbar groups is the platform material; never used on content · platform · 2026-12-12
