---
version: alpha
name: Kiln Git
description: Native cross-platform desktop Git client featuring a visual multi-lane commit DAG graph, branch/tag/stash sidebar, and hunk-level unified diff staging.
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
  primary: "#1E6EF4"
  secondary: "#0D9488"
  neutral: "#6E6E73"
  surface: "#F5F5F7"
  on-surface: "#1D1D1F"
  accent: "#1E6EF4"
  error: "#DC2626"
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
    fontWeight: 400
    lineHeight: 1.45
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
  nine: 9px
  ten: 10px
  lg: 12px
  fourteen: 14px
  xl: 16px
  seventeen: 17px
  eighteen: 18px
  twenty: 20px
  xxl: 24px
icons:
  branch: "arrow.triangle.branch"
  tag: "tag"
  stash: "tray"
  commit: "checkmark.circle"
  diff: "doc.text.magnifyingglass"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#FAFAFB"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  diff-hunk:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "12px"
---

## Overview
Direction: Daylight-first engineering workbench modeled on clean paper diff sheets and railway-track commit graphs, wrapped natively in macOS 27 Liquid Glass, Windows 11 WinUI 3 Fluent 2, and GNOME 51 libadwaita 1.10 chrome.

Light mode is used across all three targets so syntax-tinted Rust unified diff lines, commit lane curves, and hash metadata maintain high contrast during prolonged code review.

## Colors
Source: Platform-native blue accent per desktop OS paired with crisp light surfaces and semantic diff green/red tints.

- Commit DAG lanes map `main` to each OS's native blue, `feat/wire-protocol` to teal (`#0D9488`), and `fix/wal-fsync` to amber (`#D97706`).
- Diff additions use soft tint `#ECFDF5` with `#166534` text; deletions use `#FEF2F2` with `#991B1B` text so both remain accessible and colorblind-differentiated by leading `+` / `-` markers.

### Platform mapping
| token | macOS 27 (Light) | Windows 11 26H2 (Light) | GNOME 51 (Light) |
|---|---|---|---|
| `{colors.surface}` | `#FFFFFF` / `#F5F5F7` | `#F3F3F3` (`SolidBackgroundFillColorBase`) | `#FAFAFB` (`--window-bg-color`) |
| Sidebar / Layer | `rgba(242,242,247,0.78)` Liquid Glass | `rgba(255,255,255,0.50)` (`LayerFillColorDefault`) | `#EBEBED` (`--sidebar-bg-color`) / `#FFFFFF` (`--view-bg-color`) |
| `{colors.on-surface}` | `#1D1D1F` (`labelColor`) | `#1A1A1C` (`TextFillColorPrimary`) | `rgba(0,0,6,0.80)` (`--window-fg-color`) |
| `{colors.accent}` | `#1E6EF4` (icLight Blue) | `#005FB8` (`SystemAccentColorDark1`) | `#3584E4` (`--accent-blue`) |
| Hairline divider | `rgba(0,0,0,0.09)` | `rgba(0,0,0,0.06)` (`DividerStrokeColorDefault`) | `rgba(0,0,0,0.10)` |

Details: inline

## Typography
System UI sans per OS paired with native monospace fonts for SHA hashes, branch refs, and line-numbered unified diff hunks.

### Platform mapping
| role | macOS 27 | Windows 11 26H2 | GNOME 51 |
|---|---|---|---|
| UI stack | `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif` | `"Segoe UI Variable Text", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif` | `"Adwaita Sans", Inter, sans-serif` |
| Body | `13px` Regular (`16px` line) | `14px` Regular (`20px` line) | `14.67px` (`11pt`) Regular (`140%` line) |
| Section / Title | `13px` Semibold / `17px` Title 2 | `20px` Subtitle / `28px` Title Semibold | `.heading` `14.67px` 700 / `.title-3` `20px` 700 |
| Hashes & Diff | `"SF Mono", ui-monospace, monospace` `12px` | `"Cascadia Mono", Consolas, monospace` `12px` | `"Adwaita Mono", monospace` `12px` |

Details: inline

## Layout
Three-pane Git workbench inside `1280x800`:
- Leading repository sidebar (`220px` macOS, `248px` Windows, `240px` GNOME) listing Branches, Tags, and Stashes.
- Center-top visual Commit DAG Graph + scrollable commit rows (`Working Tree` + 6 commits).
- Bottom/right Hunk-Level Unified Diff Viewer (`src/engine/wal_writer.rs`) paired with the Commit Composer.

Details: inline

## Elevation & Depth
- macOS: Liquid Glass (`backdrop-filter: blur(24px) saturate(1.6)`) on leading sidebar and unified `52px` toolbar; crisp `#FFFFFF` diff paper sheets.
- Windows: Mica base (`#F3F3F3`) extending into the `48px` `TitleBar`, `LayerFillColorDefault` content pane (`8px` top-left corner), `1px` `CardStrokeColorDefault` strokes, Fluent `shadow64`.
- GNOME: Flat Adwaita light layers (`#EBEBED` sidebar, `#FAFAFB` window, `#FFFFFF` view & cards) with three-layer Adwaita card shadows and zero blur.

Details: inline

## Shapes
- macOS: `14px` outer window, `8px` diff cards, capsule `.prominent` Commit CTA, `6px` toolbar/hunk buttons.
- Windows: `8px` window, `4px` `ControlCornerRadius` on buttons/tabs/inputs, `2px` `3x16` NavigationView pill.
- GNOME: `15px` CSD window, `12px` `.card` and `.boxed-list`, `9px` buttons and sidebar rows, `6px` `AdwToggleGroup` segments.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| Visual Commit DAG Graph | — | `macos.html`, `windows.html`, `gtk.html` | verified |
| Hunk-Level Diff Viewer | — | `macos.html`, `windows.html`, `gtk.html` | verified |
| Commit Composer | — | `macos.html`, `windows.html`, `gtk.html` | verified |

Details: inline

## Motion
| token | duration | easing | purpose |
|---|---|---|---|
| Row & hunk selection | `120ms` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Commit row highlight and stage button feedback |
| Notice / Toast | `200ms` | `cubic-bezier(0, 0, 0, 1)` | Commit created confirmation banner |

Reduced motion (`prefers-reduced-motion: reduce`) removes transition durations.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Repository Workbench (macOS) | — | `macos.html` | verified |
| Repository Workbench (Windows) | — | `windows.html` | verified |
| Repository Workbench (GNOME) | — | `gtk.html` | verified |

## Anti-slop ledger
**Signature:** Multi-lane SVG Commit DAG synchronized with clickable commit rows, per-hunk Stage/Discard actions on `src/engine/wal_writer.rs`, and live commit creation.

**Rejected defaults:**
- Dark-by-reflex developer dashboard with purple gradients (next default: monochrome gray table) → Daylight-first paper diff clarity with OS-specific blue accents (`#1E6EF4` / `#005FB8` / `#3584E4`) and semantic branch/diff hues.
- Fake terminal window chrome (next default: uniform Electron header) → Authentic macOS 27, Windows 11 WinUI 3, and GNOME 51 libadwaita shells.
- One-sided CSS borders for split panes and diff headers → `<div class="sep-v" role="separator">` / `<div class="sep-h" role="separator">` and full 4-sided card borders.

**Conventions:**
- Tasks: Inspect branch history and merge topology; review and stage/discard individual diff hunks; author and commit staged changes.
- Posture: Sovereign all-day engineering workbench with compact density.
- Skeleton: Sidebar + Commit DAG list + Diff hunk inspector/composer; single primary Commit button per window.
- Skin: Multi-lane Bezier SVG commit graph and line-numbered unified diff viewer.

**Deliberate exceptions:**
- `backdrop-blur` — native macOS 27 Liquid Glass functional layer (menubar, sidebar, toolbar) uses blur vibrancy · platform · 2026-12-16
- `font-reflex`: Inter — upstream open fallback for Adwaita Sans in GTK 4 HTML preview · platform · 2026-12-16

## Do's and Don'ts
- Do: Keep commit SHAs, line numbers, and hunk headers in `tabular-nums` monospace.
- Do: Ensure every diff hunk has working `Stage Hunk` / `Unstage` and `Discard` buttons.
- Do: Keep at most one prominent/accent/suggested Commit button per view.
- Do: Provide `aria-label` and `title` on every icon-only toolbar and window button.
- Don't: Use one-sided CSS borders (`border-top`, `border-bottom`, `border-left`, `border-right`).
- Don't: Mix macOS traffic lights, Windows caption buttons, or GNOME header bars across OS targets.
- Don't: Add blur or glass effects on Windows main panes or anywhere on GNOME.
- Don't: Use emojis for branch, tag, or stash icons; use OS-authentic SVG glyphs.
