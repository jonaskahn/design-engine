---
version: alpha
name: Stratum Audio
description: Cross-platform desktop podcast mastering studio with multi-track waveforms, LUFS loudness metering, and mastering chain DSP controls.
settings:
  status: confirmed 2026-12-16
  library: docs/designs/
  targets: [macos, windows, gnome]
  look: native
  market: global
  density: compact
  icon-set: platform
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: platform
  container: fluid
colors:
  primary: "#EA580C"
  secondary: "#38BDF8"
  neutral: "#8E8E93"
  surface: "#1C1C1E"
  on-surface: "#F4F4F6"
  accent: "#F97316"
  error: "#FF453A"
typography:
  display:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable Text", "Adwaita Sans", system-ui, sans-serif
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.012em
  body:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable Text", "Adwaita Sans", system-ui, sans-serif
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: "SF Mono", "Cascadia Mono", "Adwaita Mono", ui-monospace, monospace
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.35
rounded:
  xs: 2px
  sm: 4px
  md: 8px
  lg: 12px
  window: 14px
  pill: 9999px
spacing:
  xxs: 2px
  xs: 3px
  sm: 4px
  five: 5px
  md: 6px
  base: 8px
  ten: 10px
  lg: 12px
  fourteen: 14px
  xl: 16px
  seventeen: 17px
  eighteen: 18px
  twenty: 20px
  xxl: 24px
icons:
  play: "play.fill"
  solo: "headphones"
  mute: "speaker.slash"
  meter: "waveform.path.ecg"
  export: "square.and.arrow.up"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#141416"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  meter-bar:
    backgroundColor: "#242428"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xs}"
    padding: "4px 8px"
---

## Overview
Direction: Dark studio mastering console grounded in broadcast LUFS metering and physical console hardware, rendered natively inside macOS 27 Liquid Glass, Windows 11 WinUI 3 Fluent 2, and GNOME 51 libadwaita 1.10 window chrome.

Dark mode is locked across all three desktop targets so waveform traces, peak hold bars, and amber-orange mastering indicators stay legible during long editing sessions without monitor glare.

## Colors
Source: Brief accent `#EA580C` / `#F97316` paired with each platform's native dark surface system.

- `primary` (`#EA580C`) and `accent` (`#F97316`) drive active transport indicators, playhead, prominent export CTA, and active DSP toggles.
- Track stem differentiation uses colorblind-safe studio lanes: Host Mic (`#F97316`), Guest Remote (`#38BDF8`), Field Ambience (`#34D399`), Music Bed (`#EAB308`).
- Broadcast metering strictly reserves `#30D158` (nominal below `-12 dB`), `#FFD60A` (headroom `-12` to `-3 dB`), and `#FF453A` (true peak clip warning above `-1.5 dBTP`).

### Platform mapping
| token | macOS 27 (Dark) | Windows 11 26H2 (Dark) | GNOME 51 (Dark) |
|---|---|---|---|
| `{colors.surface}` | `#1C1C1E` (`windowBackgroundColor`) | `#202020` (`SolidBackgroundFillColorBase`) | `#222226` (`--window-bg-color`) |
| Elevated surface | `#262629` + Liquid Glass sidebar | `#2C2C2E` (`LayerFillColorDefault`) | `#2E2E32` (`--sidebar-bg-color` / `--card-bg-color`) |
| `{colors.on-surface}` | `#F4F4F6` (`labelColor`) | `#FFFFFF` (`TextFillColorPrimary`) | `#FFFFFF` (`--window-fg-color`) |
| `{colors.accent}` | `#F97316` (prominent action & sidebar tint) | `#FB923C` / `#EA580C` (`AccentFillColorDefault`) | `#EA580C` (`--accent-bg-color`) |
| Hairline divider | `rgba(255,255,255,0.10)` | `rgba(255,255,255,0.08)` (`DividerStrokeColorDefault`) | `rgba(255,255,255,0.10)` |

Details: inline

## Typography
System UI fonts per OS with tabular monospace numerals (`font-variant-numeric: tabular-nums`) on all timecodes, dB levels, LUFS readouts, and DSP parameter values.

### Platform mapping
| role | macOS 27 | Windows 11 26H2 | GNOME 51 |
|---|---|---|---|
| UI stack | `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif` | `"Segoe UI Variable Text", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif` | `"Adwaita Sans", Inter, sans-serif` |
| Body | `13px` Regular (`16px` line) | `14px` Regular (`20px` line) | `14.67px` (`11pt`) Regular (`140%` line) |
| Section / Title | `13px` Semibold / `17px` Title 2 | `20px` Subtitle / `28px` Title Semibold | `.heading` `14.67px` 700 / `.title-3` `20px` 700 |
| Timecode / dB | `"SF Mono", ui-monospace, monospace` `12px` | `"Cascadia Mono", Consolas, monospace` `12px` | `"Adwaita Mono", monospace` `12px` |

Details: inline

## Layout
Three-region mastering studio inside a `1280x800` desktop viewport:
- Leading bin & stem browser (`220px` macOS, `248px` Windows, `240px` GNOME).
- Center multi-track timeline (`4` stacked stereo waveform lanes + transport bar + marker ruler + loudness meter strip).
- Trailing mastering chain rack (`270px` macOS inspector, `290px` Windows/GNOME side rack) holding High-Pass, De-Esser, Bus Compressor, and True Peak Limiter modules.

Details: inline

## Elevation & Depth
- macOS: Liquid Glass (`backdrop-filter: blur(24px) saturate(1.6)`) on the leading sidebar and integrated toolbar; solid studio canvas `#161618` for waveforms and meters.
- Windows: Mica base extending into the `48px` `TitleBar`, `LayerFillColorDefault` card surface (`8px` top-left corner), `1px` `CardStrokeColorDefault` outlines, `shadow64` window shadow.
- GNOME: Flat tonal Adwaita surfaces (`#222226` window, `#2E2E32` sidebar, `#ffffff14` cards) with three-layer Adwaita card shadows and zero blur.

Details: inline

## Shapes
- macOS: `14px` outer window, concentric `8px` cards, capsule `.prominent` export button, rounded-rectangle `6px` small push controls.
- Windows: `8px` window and overlay corners, `4px` `ControlCornerRadius` on buttons/sliders/search, `2px` `3x16` NavigationView selection pill.
- GNOME: `15px` CSD window corners, `12px` `.card` and `.boxed-list`, `9px` buttons and sidebar rows, `6px` toggle segments inside `AdwToggleGroup`.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| Track Waveform Lane | — | `macos.html`, `windows.html`, `gtk.html` | verified |
| Loudness Meter Strip | — | `macos.html`, `windows.html`, `gtk.html` | verified |
| Mastering Chain Rack | — | `macos.html`, `windows.html`, `gtk.html` | verified |

Details: inline

## Motion
| token | duration | easing | purpose |
|---|---|---|---|
| Control hover/toggle | `120ms` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Solo/Mute/Bypass switches and row selection |
| Meter bar decay | `83ms` | `linear` | Smooth peak & LUFS bar response during playback |
| Toast / InfoBar | `200ms` | `cubic-bezier(0, 0, 0, 1)` | Export confirmation banner |

Reduced motion (`prefers-reduced-motion: reduce`) disables playhead interpolation transitions and snaps meter bars immediately.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Mastering Studio (macOS) | — | `macos.html` | verified |
| Mastering Studio (Windows) | — | `windows.html` | verified |
| Mastering Studio (GNOME) | — | `gtk.html` | verified |

## Anti-slop ledger
**Signature:** Scrubbable 4-track acoustic waveform timeline coupled with live-recalculated `-16.0 LUFS` / `-1.2 dBTP` broadcast metering and interactive DSP chain bypasses.

**Rejected defaults:**
- Neon cyan/violet dark DAW clichés (next default: flat gray-on-black sliders) → Burnt amber-orange `#EA580C`/`#F97316` studio accent on OS-native dark surfaces with distinct stem lane hues.
- Shared custom Electron-style dark window frame across OSes (next default: traffic lights on all OSes) → Strict OS-native chrome per target (macOS 24px menu bar + Liquid Glass; Windows 48px Mica TitleBar + caption buttons; GNOME 46px AdwHeaderBar + close-only pill).
- One-sided CSS borders for panel dividers (next default: inset border shadows) → Full 4-sided borders, tonal surface elevation, and `<div class="sep" role="separator">` flex lines.

**Conventions:**
- Tasks: Audition multi-track episode stems; verify `-16.0 LUFS` podcast loudness compliance; dial in High-Pass/De-Esser/Compressor/Limiter chain and print master.
- Posture: Sovereign all-day creative/technical studio tool with compact density.
- Skeleton: Sidebar + timeline workspace + trailing inspector; OS-native primary export button; instant-apply DSP controls.
- Skin: Multi-track SVG acoustic waveforms, stereo L/R dBFS ladders, and DSP module cards.

**Deliberate exceptions:**
- `backdrop-blur` — native macOS 27 Liquid Glass functional layer (menubar, sidebar, toolbar, inspector) uses blur vibrancy · platform · 2026-12-16
- `font-reflex`: Inter — upstream open fallback for Adwaita Sans in GTK 4 HTML preview · platform · 2026-12-16

## Do's and Don'ts
- Do: Keep all timecodes, dB values, and LUFS readings in `tabular-nums` monospace.
- Do: Keep at most one prominent/accent/suggested action (`Export Master`) per window.
- Do: Provide `aria-label` and `title` on every icon-only transport, solo, mute, and window button.
- Do: Pair every `<input type="range">` and search `<input>` with an accessible label.
- Don't: Use one-sided CSS borders (`border-top`, `border-bottom`, `border-left`, `border-right`) or single-side inset shadows.
- Don't: Leak macOS traffic lights, menu bars, or Liquid Glass blur onto Windows or GNOME previews.
- Don't: Place minimize/maximize buttons or a menubar in the GNOME GTK preview.
- Don't: Use emoji characters anywhere in the interface; use OS-authentic inline SVG glyphs.
