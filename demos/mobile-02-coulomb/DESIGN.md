---
version: alpha
name: Coulomb
description: An EV driver's companion for a live DC charging session and for finding the next stop, in four native renders that share one brand layer.
colors:
  primary: "#A53E00"
  accent: "#DE6200"
  accent-container: "#FFDFC6"
  on-accent-container: "#561F02"
  canvas: "#EDEFF2"
  surface: "#F9FAFC"
  container: "#E5E8EC"
  container-high: "#D8DDE2"
  on-surface: "#13161C"
  on-surface-muted: "#494D55"
  on-surface-subtle: "#5F646B"
  outline: "#81878D"
  outline-soft: "#C7CBD0"
  bay-paint: "#FDDB72"
  on-bay-paint: "#3C2B02"
  available: "#13684B"
  available-container: "#CFEDDC"
  destructive: "#B7191C"
  destructive-container: "#FEDBD7"
  backdrop: "#D5D8DB"
typography:
  numerals:
    fontFamily: Barlow Semi Condensed
    fontSize: 80px
    fontWeight: 600
    lineHeight: 1.05
    fontFeature: "tnum, lnum"
  display-figure:
    fontFamily: Barlow Semi Condensed
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    fontFeature: "tnum, lnum"
  bay-label:
    fontFamily: Saira Stencil One
    fontSize: 15px
    fontWeight: 400
    letterSpacing: 0.06em
  ios-body:
    fontFamily: SF Pro (system)
    fontSize: 17px
    fontWeight: 400
    lineHeight: 22px
  android-body:
    fontFamily: Roboto Flex
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
rounded:
  ios-card: 26px
  ios-control: 26px
  m3-card: 24px
  m3-small: 8px
  m3-dialog: 28px
spacing:
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-5: 24px
  s-6: 32px
  bezel-android-phone: 10px
  bezel-iphone: 12px
  bezel-ipad: 18px
  bezel-android-tablet: 20px
components:
  button-stop:
    backgroundColor: "{colors.destructive-container}"
    textColor: "{colors.destructive}"
    height: 52px
  tab-active:
    backgroundColor: "{colors.accent-container}"
    textColor: "{colors.on-accent-container}"
  bay-chip:
    backgroundColor: "{colors.bay-paint}"
    textColor: "{colors.on-bay-paint}"
    rounded: 6px
---

## Overview
Library: none (demo set) · Status: draft · Direction: the charger bay
Market: global default (sample data in en-GB: £, kWh, km, 24 h clock) · Density: regular · Icon set: Lucide stroke (ISC) on iOS and iPadOS, Material Symbols Rounded (Apache-2.0) on Android, the platform sets · Text direction: ltr

Coulomb is a transient, glance-first tool used standing at a charger or in a car park. The first viewport is the live charge curve: power in kW against clock time on real axes, a solid trace to "now", the 80% knee annotated where power tapers, and a dashed continuation to the 90% limit. Numerals are large, tabular and condensed so they read in glare. Everything else is tonal surfaces on a cool tarmac neutral; the one chromatic voice is high-voltage cable orange. Light theme only, by decision: daylight car-park readability.

## Colors
Source: traced to the subject's own world, picked by the builder (owner delegated) on 2026-12-12. Accent is the orange sheath of DC high-voltage cable (HV orange), deepened to `#A53E00` for text and fills (6.1:1 on surface) with `#DE6200` only for the chart trace and the now-dot (non-text, 3:1 against the surface). Idle-fee zone is bay-marking yellow, the paint that outlines a bay. Green is bay "available" only; red is the destructive Stop only. Neutrals are tinted cool, like wet tarmac and concrete, so orange has room. Platform mapping: iOS app tint = `primary`; Android seed = `accent`, dynamic color off, with a fixed scheme from the roles above (the app stops following wallpaper colors; the cost of keeping cable orange identifiable).

## Typography
Numerals: Barlow Semi Condensed 500 to 700 with `tnum`, derived from the highway-and-bay-sign tradition, so 106 kW and 14:31 do not jitter as they tick. Bay labels: Saira Stencil One, the stencilled number on the tarmac, used only for "BAY 14" and nothing else. Interface text is the platform face: SF Pro on iOS and iPadOS (system font, not bundled), Roboto Flex on Android (Google Fonts file, OFL).

## Layout
Phone: one screen, no card nesting beyond one level, order = state, curve, energy and cost, leave-by and the idle-fee rule, actions. Tablet: three zones, navigation, session and chargers (iPad: sidebar, session pane 456 pt, map and a chargers table with bays free, arrival charge and price columns; Android: rail, chargers list and route map with a trip summary, session as the supporting pane 480 dp).

### Spacing and density (Revision 2)
One scale, defined once as CSS custom properties in `shared.css` and used by every sheet: `--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32. Roles: in-group gap `--gap-in` (8, 4 inside a label and value stack); gap between groups `--gap-between` (16), so groups are separated by 2x the in-group gap; region gap `--gap-region` (24); card padding `--pad-card` (16 on every side); chip padding `--pad-chip` (4 / 12); inset-note padding `--pad-note` (8 / 12). Density is `regular` on phones and tablets: native density governs (iOS 44 pt rows and controls, Android 48 dp targets), tablets add panes and data columns rather than larger cards. Running text uses leading 1.5 (`--lh-text`); display figures use their own ramp (see exceptions). Text floors: nothing under 12 px (iOS tab labels raised from 11 to 12, the Caption 1 step of the iOS ramp; chart annotations raised from 11 to 12).

## Elevation & Depth
Tone, not shadow: canvas, surface, container. Liquid Glass appears only on the iOS and iPadOS bars and floating controls (functional layer), never on content. Android uses tonal containers; the extended FAB is the only elevated element.

## Shapes
iOS: concentric rounded cards (26 px) and capsule controls. Android: M3E corner scale, 24 dp cards, 8 dp chips, 28 dp dialog, connected button group with pressed-state morph to full round.

## Components
| component | file | source | status |
|---|---|---|---|
| charge curve | chart.mjs | generated SVG | built |
| bay chip | shared.css | `.bay` | built |

## Motion
Operating, high repetition, phone touch: level 1, standard (no overshoot). Live values (kW, kWh, cost, minutes) tick in place with a numeric content transition, never a count-up from zero. The "now" cursor advances along the curve; the dashed projection recomputes with a crossfade. Reduced motion: values swap instantly, cursor jumps.

## Screens
| screen | file | source | status |
|---|---|---|---|
| Charging now, iPhone | ios.html | demos/mobile-02-coulomb | designed |
| Stop confirmation, iPhone | ios-stop.html | action sheet | designed |
| Charging now, Android phone | android.html | demos/mobile-02-coulomb | designed |
| Stop confirmation, Android | android-stop.html | M3 dialog | designed |
| Charging now, iPad landscape | ipados.html | split view | designed |
| Charging now, Android tablet | android-tablet.html | rail, list-detail, supporting pane | designed |

## Anti-slop ledger
**Signature:** the live charge curve (kW against clock time, real axes, solid trace to a "now" cursor, annotated 80% knee, dashed projection to the 90% limit, the idle-fee zone drawn on the axis before it applies) is the first viewport; the big kWh, cost and time numerals are tabular condensed figures beside it.

**Rejected defaults:**
- battery-with-lightning-bolt hero (next default: a ring gauge with a percentage) → the charge curve itself
- electric blue / teal / neon green accent (next default: emerald "eco") → HV cable orange
- gradient hero card with a donut (next default: glass card) → tonal surfaces and a plotted curve
- hidden fees revealed at stop (next default: a footnote) → the idle-fee rule stated on the screen and drawn on the chart before it applies
- Inter or Roboto everywhere (next default: Space Grotesk or Geist) → platform faces for UI, Barlow Semi Condensed for numerals, a stencil for bay numbers only
- KPI row of cards with green arrows (next default: sparklines) → three numbers each tied to the curve

**Conventions:**
- Tasks: see whether the session is on track at a glance; stop or extend it; find the next charger. Ranked by frequency in that order.
- Posture: transient, novice to intermediate, one hand, glare [request].
- Skeleton kept: iOS floating tab bar with four tabs, large title, confirmation dialog with Cancel, destructive role; Android navigation bar (rail on tablet), top app bar, M3 dialog with the confirming action last, extended FAB for the one forward action; settings apply immediately.
- Skin slots: the curve, numerals, the bay chip, the idle-fee zone, orange tint.

**Deliberate exceptions:**
- `backdrop-blur`: blur(18px) saturate(1.6) — Liquid Glass imitation on Apple bars and floating controls, functional layer only; a real build uses system bars · platform · 2026-12-12
- `backdrop-blur`: blur(22px) saturate(1.7) — floating tab bar and sidebar, Apple functional layer · platform · 2026-12-12
- `backdrop-blur`: blur(22px) saturate(1.6) — iPad floating sidebar, Apple functional layer · platform · 2026-12-12
- `backdrop-blur`: blur(24px) saturate(1.6) — iOS confirmation dialog sheet, system material · platform · 2026-12-12
- `backdrop-blur`: blur(18px) — iPad map control, Apple functional layer · platform · 2026-12-12
- `off-scale-spacing`: — only device hardware uses off-scale values (bezel padding, status-bar insets, home indicator and gesture handle offsets, the 2 px gap inside a Material connected button group and the 2 px gap between a tab icon and label, both from the component specs); every layout padding, margin and gap uses the `--s-1` to `--s-6` scale · hardware and platform spec · 2026-12-12
- `tight-leading`: .fig-m, .fig-l, .eta dd — display figures: condensed tabular digits at 30 to 80 px, digits only so no descenders, set at 1.2 (28 to 40 px) and 1.05 (44 px and up) so the numeral stays attached to its label; a 1.5 line box would push the figure 8 to 20 px away from it and cost the phone screen about 40 px. Running text everywhere keeps 1.5 · display type · 2026-12-12
- `tight-padding`: .rule, .veh, .err — inset notes inside a card (idle-fee rule, vehicle line, offline error), not cards: they use the cell floor (8 / 12) because the card around them already carries 16 · inset note · 2026-12-12

## Do's and Don'ts
Do:
- Draw the charge curve on real axes, with "now", the 80% knee and the dashed projection; keep every number derived from one model.
- State the tariff per kWh and the idle-fee rule (rate, start time, cap) before it applies.
- Pair every status with an icon and text (On track, 4 of 6 free, Busy).
- Name the cost in the Stop confirmation; keep Cancel / "Keep charging" present.
- Use each platform's own chrome, dialog order and type.

Don't:
- Use a battery-with-bolt hero, a ring gauge as the hero, or a gradient anywhere.
- Use blue, teal or neon green as the accent; green means "available", red means "stop".
- Put glass on cards or list rows, or draw glass on Android.
- Put a FAB on iOS, centered titles or iOS chevrons on Android, or bottom tabs on the iPad sidebar layout.
- Use one-sided borders or stripes, emoji, invented proof, or numbered 01/02/03 decoration.
- Hide a fee, a deadline or an idle-fee rule until it applies.
