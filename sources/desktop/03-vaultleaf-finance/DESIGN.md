---
version: alpha
name: Vaultleaf Finance
description: Local-first desktop personal finance and double-entry ledger application with account envelopes, reconciliation, cash-flow charting, and split-entry inspection.
settings:
  status: confirmed 2026-12-16
  library: docs/designs/
  targets: [macos, windows, gnome]
  look: native
  market: global
  density: regular
  icon-set: platform
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: platform
  container: fluid
colors:
  primary: "#157347"
  secondary: "#64748B"
  neutral: "#6E6E73"
  surface: "#F6F7F6"
  on-surface: "#1B1F1D"
  accent: "#157347"
  error: "#C01C28"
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
    lineHeight: 1.45
  mono:
    fontFamily: "SF Mono", "Cascadia Mono", "Adwaita Mono", ui-monospace, monospace
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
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
  account: "building.columns"
  envelope: "tray.full"
  reconcile: "checkmark.seal"
  chart: "chart.bar"
  entry: "plus"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#FAFAFC"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  ledger-row:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
---

## Overview
Direction: Calm, crisp archival accounting ledger inspired by bound double-entry journals and botanical deep-pine ink (`#157347`), rendered natively across macOS 27 Liquid Glass, Windows 11 WinUI 3 Fluent 2, and GNOME 51 libadwaita 1.10.

Light mode is used across all three desktop targets for daytime bookkeeping legibility, zero-imbalance posting clarity, and paper-like table scannability.

## Colors
Source: Deep pine `#157347` brand accent mapped onto each OS's light surface system, paired with cool slate `#64748B` for expense series.

- `primary` (`#157347`) marks reconciled badges, positive income bars, envelope progress fills, and the single primary `New Entry` CTA.
- Expense series use cool slate `#64748B` and outflow figures use `#991B1B` with explicit `-` prefixes so polarity never relies on color alone.

### Platform mapping
| token | macOS 27 (Light) | Windows 11 26H2 (Light) | GNOME 51 (Light) |
|---|---|---|---|
| `{colors.surface}` | `#FFFFFF` / `#F5F6F5` | `#F3F3F3` (`SolidBackgroundFillColorBase`) | `#FAFAFB` (`--window-bg-color`) |
| Sidebar / Layer | `rgba(241,244,242,0.80)` Liquid Glass | `rgba(255,255,255,0.72)` (`LayerFillColorDefault`) | `#EBEBED` (`--sidebar-bg-color`) / `#FFFFFF` (`--view-bg-color`) |
| `{colors.on-surface}` | `#1B1F1D` (`labelColor`) | `#1A1D1B` (`TextFillColorPrimary`) | `rgba(0,0,6,0.80)` (`--window-fg-color`) |
| `{colors.accent}` | `#157347` (Deep Pine prominent tint) | `#157347` (`AccentFillColorDefault`) | `#157347` (`--accent-bg-color`) |
| Hairline divider | `rgba(0,0,0,0.09)` | `rgba(0,0,0,0.08)` (`DividerStrokeColorDefault`) | `rgba(0,0,6,0.10)` |

Details: inline

## Typography
Native OS system sans-serif for navigation and payees, paired with `tabular-nums` monospace on all Euro balances, split postings, and reconciliation totals.

### Platform mapping
| role | macOS 27 | Windows 11 26H2 | GNOME 51 |
|---|---|---|---|
| UI stack | `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif` | `"Segoe UI Variable Text", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif` | `"Adwaita Sans", Inter, sans-serif` |
| Body | `13px` Regular (`16px` line) | `14px` Regular (`20px` line) | `14.67px` (`11pt`) Regular (`140%` line) |
| Section / Title | `13px` Semibold / `17px` Title 2 | `20px` Subtitle / `28px` Title Semibold | `.heading` `14.67px` 700 / `.title-3` `20px` 700 |
| Currency / Postings | `"SF Mono", ui-monospace, monospace` `12px` | `"Cascadia Mono", Consolas, monospace` `12px` | `"Adwaita Mono", monospace` `12px` |

Details: inline

## Layout
Three-pane accounting workspace inside `1280x800`:
- Leading Accounts & Budget Envelopes sidebar (`220px` macOS, `248px` Windows, `240px` GNOME).
- Center Cash-Flow summary (6-month Income vs Expense SVG bar chart) + Reconciled Double-Entry Transaction Ledger table.
- Trailing Split-Entry Transaction Inspector (`270px` macOS, `286px` Windows/GNOME) displaying balanced Debit/Credit legs and memo notes.

Details: inline

## Elevation & Depth
- macOS: Liquid Glass (`backdrop-filter: blur(24px) saturate(1.6)`) on sidebar, toolbar, and inspector; crisp `#FFFFFF` ledger sheet.
- Windows: Mica base (`#F3F3F3`) extending into the `48px` `TitleBar`, `LayerFillColorDefault` content layer (`8px` top-left corner), `1px` `CardStrokeColorDefault` strokes, Fluent `shadow64`.
- GNOME: Flat Adwaita light layers (`#EBEBED` sidebar, `#FAFAFB` window, `#FFFFFF` cards) with three-layer Adwaita card shadows and zero blur.

Details: inline

## Shapes
- macOS: `14px` outer window, `8px` summary cards, capsule `.prominent` `New Entry` CTA, `6px` controls.
- Windows: `8px` window, `4px` `ControlCornerRadius` on buttons/inputs/cards, `2px` `3x16` NavigationView indicator pill.
- GNOME: `15px` CSD window, `12px` `.card` and `.boxed-list`, `9px` buttons and sidebar rows.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| Income vs Expense Bar Chart | — | `macos.html`, `windows.html`, `gtk.html` | verified |
| Double-Entry Ledger Table | — | `macos.html`, `windows.html`, `gtk.html` | verified |
| Split-Entry Inspector | — | `macos.html`, `windows.html`, `gtk.html` | verified |

Details: inline

## Motion
| token | duration | easing | purpose |
|---|---|---|---|
| Row selection & reconcile | `120ms` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Ledger row highlight and status pill update |
| Toast / InfoBar | `200ms` | `cubic-bezier(0, 0, 0, 1)` | Entry recorded feedback |

Reduced motion (`prefers-reduced-motion: reduce`) disables bar and state transitions.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Double-Entry Ledger (macOS) | — | `macos.html` | verified |
| Double-Entry Ledger (Windows) | — | `windows.html` | verified |
| Double-Entry Ledger (GNOME) | — | `gtk.html` | verified |

## Anti-slop ledger
**Signature:** Balanced double-entry split-posting inspector (`Net Imbalance €0.00`) paired with interactive ledger reconciliation checkboxes and a 6-month Income vs Expense SVG bar chart.

**Rejected defaults:**
- Crypto/fintech dark mode with glowing emerald cards (next default: monochrome spreadsheet) → Local-first archival light accounting journal with deep pine `#157347` accent and explicit Debit/Credit posting legs.
- Generic single-line expense table without double-entry structure → Every transaction opens its balanced multi-leg journal split in the trailing inspector.
- One-sided CSS borders on non-table panels → `<div class="sep-v" role="separator">` / `<div class="sep-h" role="separator">` and full 4-sided card borders (`tr td, tr th` structural separators only inside tables).

**Conventions:**
- Tasks: Reconcile cleared bank entries against envelopes; inspect multi-leg VAT/category splits; track 6-month net cash flow and record new entries.
- Posture: Sovereign local-first financial workspace with regular density.
- Skeleton: Sidebar + chart/ledger center + split-entry inspector; single primary `New Entry` button per window.
- Skin: Deep pine `#157347` envelope bars, grouped 6-month SVG cash-flow chart, and balanced double-entry journal inspector.

**Deliberate exceptions:**
- `backdrop-blur` — native macOS 27 Liquid Glass functional layer (menubar, sidebar, toolbar, inspector) uses blur vibrancy · platform · 2026-12-16
- `font-reflex`: Inter — upstream open fallback for Adwaita Sans in GTK 4 HTML preview · platform · 2026-12-16

## Do's and Don'ts
- Do: Align all currency amounts right in `tabular-nums` monospace with explicit `€` and sign polarity.
- Do: Keep at most one prominent/accent/suggested `New Entry` CTA per view.
- Do: Ensure every reconcile checkbox and search input has an accessible `<label>` or `aria-label`.
- Do: Keep every transaction's split postings balanced to `€0.00` net imbalance.
- Don't: Use one-sided CSS borders outside `tr`/`td`/`th` table structure.
- Don't: Mix macOS traffic lights, Windows caption buttons, or GNOME header bars across OS targets.
- Don't: Add blur or glass effects on Windows main panes or anywhere on GNOME.
- Don't: Use emojis for accounts, envelopes, or status indicators; use OS-authentic SVG glyphs.
