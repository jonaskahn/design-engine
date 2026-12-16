# Web profile

Verified as of: 2026-12-11. Standards: WCAG 2.2 AA operative; WCAG 3 is a Working Draft (2026-09-10), not a compliance target; W3C Design Tokens 2025.10 stable; Google Labs DESIGN.md open-sourced 2026-04-21 (alpha).
Sources: https://www.w3.org/TR/WCAG22/ · https://www.w3.org/WAI/ARIA/apg/ · https://web.dev/baseline · https://developer.mozilla.org/ · https://www.designtokens.org/ · https://github.com/google-labs-code/design.md

Surfaces: `apps/web/surfaces/<surface>.md`. Page structure: `apps/web/archetypes.md`. Device set, per-screen responsive plan, patterns and checks: `apps/web/responsive.md`. Tells: `apps/tells.md`. The reference page of every component in the locked look: `apps/web/component-sheet.md`.

## Default

Semantic HTML and native elements first (`<button>`, `<dialog>`, `popover`, `<select>`, `<details>`), progressive enhancement, tokens as CSS custom properties, component-level responsiveness, designed and checked on every device of the device set (`apps/web/responsive.md`). Check each modern feature's Baseline status at build time; give older browsers a working fallback.

Deviate when the target browser matrix forbids a feature. Name the fallback.

## Modern CSS

- Container queries (`@container`, `cqi`): default for cards, nav, toolbars instead of viewport media queries.
- `:has()`: parent and state styling (`form:has(:user-invalid)`).
- View transitions: same-document `document.startViewTransition()`, cross-document `@view-transition { navigation: auto }`.
- Anchor positioning (`anchor-name`, `position-anchor`, `position-try`): tooltips and menus without positioning libraries.
- `popover` and `<dialog>.showModal()`: top layer, light dismiss, focus handling. Prefer over div modals.
- `@scope`: component-scoped styles.
- `oklch()`, `color-mix()`, relative color: tonal ramps and states (`color-mix(in oklch, var(--accent) 88%, black)`). Author tokens in OKLCH.
- `light-dark()` with `color-scheme`: one-line theme pairs.
- Scroll-driven animations (`animation-timeline: scroll()/view()`), always inside `@media (prefers-reduced-motion: no-preference)`.
- Customizable `<select>` (`appearance: base-select`, `::picker(select)`): progressive-enhance; never rebuild selects in divs.

**Support, December 2026.** All three engines ship: anchor positioning (Firefox 147), scroll-driven animations (Firefox 159), cross-document view transitions (Firefox 162), `@starting-style` (Firefox doesn't animate `display` on exit by default), container style queries on custom properties (range syntax Chromium-only). Sub-features still differ: re-check MDN compat data before relying on one.

## Accessibility bar

WCAG 2.2 AA, component-relevant: 2.5.8 target size (`craft/ux-rules.md` → Floor, UX-F1) · 2.4.11 focus not obscured by sticky headers, cookie banners, FABs · 2.5.7 single-pointer alternative to every drag · 3.3.7 redundant entry · 3.3.8 accessible authentication (paste and password managers allowed, no cognitive tests) · 3.2.6 consistent help · 1.4.3 text contrast 4.5:1 / 3:1 large · 1.4.11 non-text contrast 3:1 · 1.4.10 reflow at 320 CSS px · 2.4.7 focus visible.

The European Accessibility Act applies since 2025-06-28 to covered products and services (e-commerce, banking, e-books, transport ticketing, communications), assessed against EN 301 549 (WCAG AA). Never ship APCA-only contrast checks as compliance.

## Tokens

DESIGN.md plus, when useful, a DTCG 2025.10 `tokens.json` (plain hex strings aren't valid color values in 2025.10: use the color object form). Tokens as CSS custom properties. Tailwind in use: generate its theme from them (`npx @google/design.md export --format tailwind` / `--format dtcg`).

## Structure

Landmarks (`header`, `nav`, `main`, `aside`, `footer`, `search`), one `h1`, logical heading order, skip link, `aria-current="page"` in nav. Fluid type with `clamp()`, bounded so 200% zoom still reflows.

## Motion

No OS motion. Rung 1: view transitions (same-document `startViewTransition()`, cross-document `@view-transition { navigation: auto; }`, types via `:active-view-transition-type()` (Baseline 2026) for forwards and backwards, `view-transition-name: match-element` for lists), `<dialog>` and `popover` entry and exit with `@starting-style` + `transition-behavior: allow-discrete`, `<details>` via `::details-content`. Rung 2: the reference's tokens (Material, Fluent, Carbon, Polaris). No reference: these defaults (Material's standard easing family):

Durations come from the scanner table `MOTION.web` (`node scripts/slop-scan.mjs --tables`), never from this file. `xs` to `lg` stay inside `MOTION.timing` for the surface. `xl` is page-level spatial motion, full-screen only, never past `MOTION.fullScreen`.

```css
:root {
  --motion-duration-xs: /* MOTION.web.xs: press, hover color */;
  --motion-duration-sm: /* MOTION.web.sm: menus, tooltips, small enters */;
  --motion-duration-md: /* MOTION.web.md: expand, toasts, crossfades */;
  --motion-duration-lg: /* MOTION.web.lg: panels, sheets, view transitions */;
  --motion-duration-xl: /* MOTION.web.xl: page-level spatial, full-screen only */;
  --motion-ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --motion-ease-enter: cubic-bezier(0, 0, 0, 1);
  --motion-ease-exit: cubic-bezier(0.3, 0, 1, 1);
}
@media (prefers-reduced-motion: no-preference) { /* author spatial motion here */ }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*) { animation-name: none; } /* no travel; old/new still crossfade */
}
```

- View transitions for continuity (list → detail, thumbnail → closeup, step → step). Never as page-load decoration.
- Scroll animation driven by the subject (a product rotating, a chart building its story). Never every heading.
- Content visible at rest. Scroll-driven effects only add motion, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. No element depends on JS or a timeline to reach `opacity: 1`.
- Spring feel via `linear()` only for spatial properties on brands that use springs. No overshoot on color or opacity.
- Hover motion: color, background or elevation only, within `MOTION.web.hover`.
- Test: DevTools › Rendering › emulate `prefers-reduced-motion`; Animations panel at 10%.

## Icons

One set per project, carried by the direction bundle (`craft/icons.md` → Set). Never SF Symbols on the web (Apple platforms only).

## Implementation

React, Vue, Svelte, Solid, Angular and plain HTML follow the same rules. Prefer the codebase's component library; theme it from tokens. Headless libraries (Radix, React Aria, Ark, Melt) are fine for complex widgets: they implement APG keyboard models. Still verify. Electron and Tauri: window chrome follows the desktop OS file, content follows this one.

## Verification tools

axe-core via Playwright or jest-axe, Lighthouse (accessibility + performance) in CI, Playwright `toHaveScreenshot` across the matrix in `quality/verify.md` → Visual, keyboard-only pass, screen reader pass (VoiceOver, NVDA).

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** home link with the product name, persistent navigation with `aria-current="page"`, an `<h1>` matching `<title>`, breadcrumbs past two levels, visible search when in scope.
- **Signifiers:** links in running text underlined; buttons look like buttons at rest; hover only adds. Real `<button>` and `<a>`.
- **Dialog buttons:** no OS order. Keep the product's existing order, else primary trailing, the same everywhere. Electron and Tauri follow the host OS.
- **Destructive:** an Undo toast for reversible deletes; else a `<dialog>` naming object and consequence, Cancel focused first.
- **Undo and recovery:** browser back never loses form input (no `unload` handlers; they also break bfcache); drafts for long forms.
- **Settings apply model:** explicit Save for grouped forms with unsaved changes protected; a single toggle applies at once with a visible saved state. Controls revealed on hover also show on focus and touch.
- **Shortcuts:** optional; a command palette for sovereign web apps; never override browser shortcuts.
- **Feedback:** pressed and pending states; async results announced through a polite live region.
