---
version: alpha
name: Birdsong
description: Identify the bird singing right now from a live sonogram, save it to a life list. Dark, field-first, offline.
colors:
  primary: "#eb9c6a"          # rufous: the female / juvenile Eurasian Blackcap cap, used for the one action + the identified phrase
  on-primary: "#241005"
  primary-container: "#542c13"
  on-primary-container: "#eee6e0"
  surface: "#11181c"
  surface-dim: "#090f13"
  surface-raised: "#1b2327"
  surface-high: "#272f34"
  surface-highest: "#313b40"
  on-surface: "#ecf1f4"
  on-surface-muted: "#b7bfc4"
  on-surface-faint: "#98a0a5"
  outline: "#7c8890"
  outline-variant: "#363e44"
  info-slate: "#99a7af"       # non-selected candidate bars
  tape: "#050c13"             # sonogram floor (ramp 0)
  tape-mid: "#4f6f7f"
  tape-hot: "#fff2af"         # sonogram peak (ramp 1)
  plumage-black: "#16181b"
  plumage-ash: "#8e949b"
  plumage-pale: "#c9ccce"
typography:
  ios-body:      { fontFamily: "-apple-system (SF Pro)", fontSize: 17px, fontWeight: 400, lineHeight: 22px }
  ios-large:     { fontFamily: "-apple-system (SF Pro)", fontSize: 34px, fontWeight: 700, lineHeight: 41px }
  android-title: { fontFamily: "Roboto Flex", fontSize: 22px, fontWeight: 500, lineHeight: 28px }
  android-body:  { fontFamily: "Roboto Flex", fontSize: 14px, fontWeight: 400, lineHeight: 20px }
  latin-name:    { fontFamily: "Literata", fontStyle: italic, fontSize: 14px, fontWeight: 420, lineHeight: 20px }
rounded:
  ios-card: 26px
  ios-capsule: 999px
  android-card: 28px
  android-button: 20px
  sonogram: 14px
spacing:
  2: 2px
  4: 4px
  6: 6px
  8: 8px
  10: 10px
  12: 12px
  14: 14px
  16: 16px
  20: 20px
  24: 24px
  28: 28px
  44: 44px
  54: 54px
components:
  button-save:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.ios-capsule}"
    height: 50px
  phrase-tag:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: 7px
    height: 24px
---

## Overview
Library: none (demo set) · Status: draft · Direction: "the tape label" (recorder's field sonogram, rufous trace annotation)

Birdsong is a field instrument first and a notebook second. The sonogram is the interface: the identified phrase is outlined on the trace itself and named there, with its confidence as text plus a bar. Dark only (dawn chorus, glare-free in the field). Platform chrome is native per target; only the brand layer is shared.

## Colors
Source: derived in OKLCH (`tools/palette.mjs`). Neutrals tinted toward hue 235 (pre-dawn sky). Accent hue 52 is the rufous cap of the female and juvenile Eurasian Blackcap. Sonogram ramp (`tools/color.mjs`): dusk slate to ash-blue to bone, OKLab lightness strictly increasing (0.15 to 0.96), so heat order survives grayscale.
Platform mapping: iOS app tint = primary; Android seed = primary (tonal surfaces mapped to `surface-*`; dynamic colour off for brand continuity, offered on in a real build).
Contrast (measured): text on surface 15.8:1, muted 9.6:1, faint 6.8:1, primary on surface 8.1:1, on-primary on primary 8.3:1, on-primary-container on primary-container 9.8:1, outline on surface 4.9:1.

## Typography
iOS and iPadOS: system face (SF Pro) via `-apple-system`, text-style sizes. Android: Roboto Flex (variable, OFL, saved in `assets/fonts/`). Latin names: Literata Italic (OFL), the field-guide voice, used only for binomials.

## Layout
Phone: sonogram card first (one tap from launch, the Listen control is in the first viewport), best match below with Save. Tablet: sonogram is the large hero in the detail pane; candidates sit in a list pane (iPad: sidebar + list + detail; Android: rail + list-detail with 24 dp pane spacing).

## Elevation & Depth
Tone, not shadow. Liquid Glass imitation only on the iOS functional layer (tab bar, toolbar button, iPad sidebar). Content cards are opaque. Android uses tonal containers; FAB and snackbar are the only shadows.

## Shapes
iOS: concentric large radii, capsule controls. Android M3E: 28 dp cards, 20 dp buttons, 16 dp tonal pill indicators. Sonogram plot 14 to 16 px.

## Components
| component | file | source | status |
|---|---|---|---|
| sonogram + phrase tag | n/a | common.css | built |
| confidence meter (bar + number) | n/a | common.css | built |
| plumage swatch | n/a | common.css | built |

## Motion
iOS: system springs `.smooth`, glass morph on tab selection, sheet detents. Android: `MotionScheme.standard()` on this operating screen (expressive only on the FAB morph). Reduced motion: sonogram stops scrolling and updates per second; candidate bars change without animation.

## Screens
| screen | file | source | status |
|---|---|---|---|
| Listen, iPhone | ios.html | demo | built |
| Listen, Android phone | android.html | demo | built |
| Listen, iPad landscape | ipad.html | demo | built |
| Listen + saved, Android tablet | android-tablet.html | demo | built |

## Anti-slop ledger
**Signature:** the sonogram is the interface: a real harmonic spectrogram with kHz and seconds axes, the identified phrase outlined and tagged with the species name and its confidence directly on the trace.

**Rejected defaults:**
- purple/indigo gradient audio-waveform app (next: teal/cyan "nature" accent) → rufous from a real plumage
- big pulsing mic circle with concentric ripples (next: a waveform bar visualiser) → real sonogram, quiet progress arc
- bird mascot or rough SVG bird (next: leaf/feather icons) → plumage swatch + sonogram + Latin name
- gradient heat map (viridis/inferno reflex) → bespoke OKLab ramp dusk slate to bone
- cream paper + terracotta field-guide look (next: serif-on-cream) → dark slate neutrals; Literata only for binomials
- 4 identical tab icons with colour-only selection → selected tab carries fill + weight + label

**Conventions:**
- Tasks: identify what is singing now (one tap from launch) · save it · browse the life list
- Posture: transient, novice to intermediate, outdoor, one hand [stub]
- iOS: floating tab bar, large title, no FAB, sidebar-adaptable on iPad. Android: top app bar, navigation bar to rail, FAB, snackbar Undo.

**Deliberate exceptions:**
- `backdrop-blur` — Liquid Glass imitation on the iOS/iPadOS functional layer only (tab bar, toolbar button, sidebar), never on content; native build uses system glass · platform · 2026-12-12

## Do's and Don'ts
- Do show confidence as a number plus a bar; never colour alone.
- Do outline and name the identified phrase on the trace.
- Do keep targets at 44 pt (Apple) and 48 dp (Android).
- Don't draw birds; use the sonogram, the name and the plumage swatch.
- Don't put glass on content, a FAB on iOS, or iOS sheets/chevron-back on Android.
- Don't use a purple, teal or cream-terracotta palette; don't use gradients as heat maps.
- Don't carry state by colour alone (selected candidate has fill, border, and a badge).
