---
version: alpha
name: Socratic Workbench
description: Citation-linked AI contract review workspace pairing a live redline clause viewer with a structured legal risk assistant.
settings:
  status: confirmed 2026-12-16
  library: docs/designs/
  targets: [web]
  market: global
  density: regular
  icon-set: Phosphor-style inline SVG, 1.5px stroke, MIT/custom — scales, document, and clause glyphs without sparkle tropes
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: [640, 1024, 1280]
  container: 1440px
colors:
  primary: "#1F4E79"
  secondary: "#2C3E50"
  neutral: "#555963"
  surface: "#F6F6F3"
  surface-elevated: "#FFFFFF"
  surface-tonal: "#EDECE6"
  on-surface: "#181A1F"
  accent: "#1F4E79"
  error: "#9B2C2C"
  warning: "#9A5B13"
  success: "#1B6535"
  hairline: "#D9D8D0"
typography:
  display:
    fontFamily: Source Serif 4
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.015em
  clause:
    fontFamily: Source Serif 4
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 4px
  md: 6px
  lg: 8px
spacing:
  xxs: 4px
  xs: 6px
  sm: 8px
  sm-md: 12px
  md: 16px
  md-lg: 20px
  lg: 24px
  xl: 32px
icons:
  scales: "scales-1.5px"
  document: "file-text-1.5px"
  diff: "git-diff-1.5px"
  alert: "warning-triangle-1.5px"
  check: "check-circle-1.5px"
  send: "paper-plane-1.5px"
  stop: "stop-square-1.5px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface-elevated}"
    rounded: "{rounded.md}"
    padding: 8px 16px
  clause-card:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 20px 24px
  citation-pill:
    backgroundColor: "{colors.surface-tonal}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
---

## Overview
Direction: Legal Scholar & Counsel Workbench

Socratic Workbench is an editorial-precision contract review workspace for corporate counsel and legal operations teams. It pairs a high-legibility `Source Serif 4` clause viewer on the left with a structured, citation-linked review assistant on the right so every risk claim jumps directly to the governing contract text.

## Colors
Source: Brief palette specification confirmed 2026-12-16.

Cool linen `#F6F6F3` forms the primary canvas, white `#FFFFFF` carries editable/readable clause cards and assistant surfaces, and warm stone `#EDECE6` grounds secondary panels and citation chips. Oxford blue `#1F4E79` marks interactive focus and citations; muted burgundy `#9B2C2C`, amber `#9A5B13`, and forest green `#1B6535` encode clause risk paired with explicit icons and text labels.

Details: inline

## Typography
Clause bodies render in `Source Serif 4` at `16px` (`line-height: 1.65`) for sustained legal reading. Interface controls, risk summaries, and chat responses use `IBM Plex Sans` (`14px` base, `line-height: 1.5`). Section identifiers (`§ 7.4`), citation pills, and delta counts use `IBM Plex Mono` (`12px`–`13px`) with tabular numerals.

Details: inline

## Layout
A single-screen sovereign workspace (`1440px` max container) anchored by a compact top document bar and a `56% / 44%` two-column split pane below `1024px` collapsing to a pane-switched mobile layout (`Clauses` | `Review Thread`) so no horizontal overflow occurs at `390px`.

Details: inline

## Elevation & Depth
Surfaces separate strictly via tonal shifts (`#F6F6F3` → `#EDECE6` → `#FFFFFF`) and full four-sided `1px solid #D9D8D0` hairlines. Active clauses elevate via a `2px solid #1F4E79` full perimeter border and subtle `#F0F5FA` highlight fill rather than drop shadows.

Details: inline

## Shapes
Sharp architectural radii: `4px` on citation pills and inline diff chips, `6px` on buttons and form inputs, and `8px` on clause cards and summary containers.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| workspace-bar | — | index.html | built |
| clause-card | — | index.html | built |
| risk-summary-card | — | index.html | built |
| citation-pill | — | index.html | built |
| assistant-composer | — | index.html | built |

Sheet: inline · synced 2026-12-16

Every interactive control uses native `<button type="button">` or `<a href>`, maintains at least `32px` hit height (`44px` on coarse pointers), and pairs color with an icon and text label.

## Motion
| token | value | usage |
|---|---|---|
| duration-fast | 120ms | button hover, pill selection |
| duration-base | 200ms | clause active ring, view mode transition |
| easing | cubic-bezier(0.2, 0.8, 0.2, 1) | scroll-to-clause highlight pulse |

Reduced motion: `@media (prefers-reduced-motion: reduce)` disables smooth scroll and highlight transitions.

## Screens
| screen | file | source | status |
|---|---|---|---|
| Contract Review Workbench | — | index.html | built |

## Anti-slop ledger
**Signature:** Citation pills (`[§ 8.2]`) embedded directly in counsel analysis responses that synchronously scroll, activate, and compare baseline vs counterparty redline diffs in the adjacent clause pane.

**Rejected defaults:**
- Sparkle AI icons and purple-indigo chat gradients → Phosphor-style scales/document SVGs with Oxford blue `#1F4E79`
- One-sided accent stripes on clause cards and chat callouts → Full 4-sided perimeter borders and tonal surface steps
- Floating chat widget over a document → Sovereign 56/44 split-pane workbench with persistent document bar

**Conventions:**
- Tasks: Review counterparty redlines against playbook; jump from risk finding to governing clause; draft fallback language for escalated clauses.
- Posture: sovereign · expert corporate counsel
- Skeleton: Top workspace bar, split document/assistant panes, mobile pane switcher, visible label composer with Stop control.
- Skin: `Source Serif 4` legal typography, semantic `<del>`/`<ins>` redline comparison, Oxford blue citation pills.

**Deliberate exceptions:**
- None required.

## Do's and Don'ts
- Do: Keep every clause status backed by an icon + text badge (`High Risk`, `Needs Review`, `Cleared`).
- Do: Use full 4-sided borders or tonal shifts to separate clauses and assistant cards.
- Do: Provide a visible Stop control whenever the assistant is streaming a response.
- Don't: Use sparkle icons, purple gradients, `backdrop-filter: blur`, or one-sided CSS borders (`border-left`, `border-bottom`, etc.).
- Don't: Use pure `#000000` on `#FFFFFF` or rely on color alone for redline additions/deletions.
