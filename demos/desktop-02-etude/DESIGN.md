---
name: Etude
description: Practice companion for musicians in the macOS menu bar and Windows tray. Maelzel-scale tempo display, practice timer, quick log, weekly Practice Log.
colors:
  desktop: "#1a1613"
  window: "#211d1a"
  raised: "#2b2723"
  raised-2: "#352f2b"
  sunk: "#161310"
  popover: "#26221e"
  edge-strong: "#857e75"
  text: "#eeebe5"
  text-2: "#bfbab2"
  text-3: "#9f9b93"
  brass: "#dfb861"
  brass-hi: "#ecce7e"
  brass-lo: "#a67f38"
  on-brass: "#1c1508"
  brass-tint: "#3a3224"
  varnish: "#ed756a"
  bone: "#e7e1cf"
typography:
  ui-macos: { fontFamily: "-apple-system (SF Pro)", fontSize: 13px }
  ui-windows: { fontFamily: "Selawik (stand-in for Segoe UI Variable)", fontSize: 14px, lineHeight: 20px }
  piece-title: { fontFamily: "EB Garamond", fontWeight: 500, fontSize: 16-28px }
  metronome-mark: { fontFamily: "Bravura Text (SMuFL)" }
rounded:
  macos-window: platform
  macos-control: 8px
  winui-control: 4px
  winui-overlay: 8px
spacing: { unit: 4px, s1: 4px, s2: 8px, s3: 12px, s4: 16px, s5: 24px, s6: 32px }
---

# Etude design

## Overview

Etude: demo product, direction A "the metronome", macOS popover + Practice Log and Windows flyout + Practice Log.
Market: global · Density: compact · Icon set: Lucide stroke (macOS), Fluent UI System Icons (Windows), open licences · Text direction: ltr

Source: palette traced to the subject (ebony and rosin neutrals, the brass weight, cello varnish, bone nut), built in OKLCH, contrast measured (see brief.md). Dark theme only in the render; a light theme would be derived, not inverted.

## Layout

Density: compact on both platforms (the Practice Log is an occasional but data-led review surface; the popover stays a glance utility, made tighter, not smaller than native sizes). One spacing scale, defined once in `etude.css` and used for every padding, margin and gap in `macos.css` and `windows.css`: `--s0` 0 · `--s1` 4 · `--s2` 8 · `--s3` 12 · `--s4` 16 · `--s5` 24 · `--s6` 32 px. In-group gaps are s1-s2, gaps between groups s3-s4 (metronome and quick-log blocks are separated by 16, their contents by 8), panel insets s3, region gaps s3-s5. Native control sizes are kept (macOS small/compact: 28 px controls, 24 px chips and popup buttons, 28 px table rows; WinUI: 32 px controls, 32 px rows, 28 px chips), nothing below 24 px.

## Colors

Source: brief, option A "the metronome". Roles: brass is the action and the weight; bone marks tempo reached; varnish marks the target; text ramp is bone. Measured: text on window 14.1:1, text-2 8.7, text-3 6.0, brass on window 8.9, varnish on raised 5.2, on-brass on brass 9.6, control edge on raised 3.7.

## Anti-slop ledger

- Signature: the tempo display is a Maelzel metronome scale (marks spaced by pendulum period, 60 to 144), a brass weight at the current tempo, a bone diamond at the reached tempo, a varnish flag at the target. Largest object in the popover.
- Rejected defaults: teal / neon accent on black (next: acid green on black); clip-art swinging pendulum (next: pulsing ring); giant gradient ring timer (next: segmented donut); KPI cards with green arrows; streaks, badges, confetti; decorative sparklines.
- Conventions: macOS status item + popover with arrow, titled window with traffic lights and toolbar, Settings on Cmd+, ; Windows tray flyout above the taskbar, Mica title bar with caption buttons, command bar, Fluent controls. Settings apply instantly on both.
- Tasks: 1 start / stop practice, 2 set / nudge tempo, 3 log a note after.
- Posture: popover transient, novice-to-intermediate, comfortable; Practice Log occasional, compact.

### Deliberate exceptions

- `group-gap`: `main.window` (rendered measure) — the toolbar/title bar and the content area are adjacent window regions told apart by a tonal surface step, not by space; that is how both OS window chrome work, and the gap between the content groups themselves is 12-16 px against 4-8 px inside them · platform · 2026-12-12
- `group-gap`: `section.detail` (macOS, rendered measure) — the note heading and its Edit / Delete buttons sit at opposite ends of one header row; the measure reads that horizontal span as in-group space. Vertical gaps inside the detail panel are 8 px (in-group) against 12 px between panels · measure artefact · 2026-12-12
- `tight-padding`: `.tgroup` (macOS segmented week control, 0 padding on the container) — a segmented control: the container draws the capsule and the 26 px segments inside it own the padding (4 px vertical, 8-12 px horizontal) · platform · 2026-12-12
- `off-scale`: 1 px (`padding: 1px` of the progress tracks, `.prog` and `.bar`) — a track inset so the fill clears the border, a hairline, not spacing; `margin-right: .12em` on the Bravura metronome glyph (optical kerning in em, not layout) · brand · 2026-12-12

- `backdrop-blur` — macOS menu bar and popover, system chrome material on Apple targets, never on content layers; popover content sits on solid raised surfaces · platform · 2026-12-12
- `glow-blob` — false positive: it is the popover's `backdrop-filter`, not a decorative blob · platform · 2026-12-12
- `font-reflex`: EB Garamond — set only for titles of musical works, as in printed program notes and critical editions · brief · 2026-12-12

## Do's and Don'ts

- Do keep the scale the single bold element; reached = diamond + number, target = flag + number, weight = trapezoid + number (never colour alone).
- Do use platform type and controls: SF on macOS, Selawik/Segoe ramp on Windows; 4 px controls and 8 px overlays on Windows.
- Do keep the global shortcut visible beside Start/Stop (Ctrl+Option P on Mac, Ctrl+Alt+P on Windows) and Space for the click.
- Don't add streaks, badges, celebration or invented progress; the week has a goal and a remaining figure.
- Don't use teal, acid green, cream with terracotta, gradients, one-sided borders or stripes, emoji, or glass on content.
- Don't use traffic lights or centered titles on Windows, or a taskbar/caption idiom on macOS; don't hand-order dialog buttons.
- Don't draw decorative charts: every chart keeps axes, units and direct labels.
