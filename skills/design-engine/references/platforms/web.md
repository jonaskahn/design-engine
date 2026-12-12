# Web profile

Verified as of: 2026-12-11 (support snapshot added for v2.1.0) · Standards: WCAG 2.2 AA (operative); WCAG 3 is a Working Draft (latest 2026-09-10), not a compliance target; W3C Design Tokens spec 2025.10 stable (Community Group Report); Google Labs DESIGN.md open-sourced 2026-04-21 (alpha).
Official sources: https://www.w3.org/TR/WCAG22/ · https://www.w3.org/WAI/ARIA/apg/ · https://web.dev/baseline · https://developer.mozilla.org/ · https://www.designtokens.org/ · https://github.com/google-labs-code/design.md

## Default and when to deviate

Default: semantic HTML and native elements first (`<button>`, `<dialog>`, `popover`, `<select>`, `<details>`), progressive enhancement, tokens as CSS custom properties, component-level responsiveness. Check each modern feature's Baseline status at build time and give older browsers a working fallback.

Deviate when a target browser matrix forbids a feature; say which fallback replaces it.

## Modern CSS that changes the implementation

- Container queries (`@container`, `cqi`): default for cards, nav, toolbars instead of viewport media queries.
- `:has()`: parent and state styling (`form:has(:user-invalid)`).
- View Transitions: same-document `document.startViewTransition()`, cross-document `@view-transition { navigation: auto }`.
- Anchor positioning (`anchor-name`, `position-anchor`, `position-try`): tooltips and menus without positioning libraries.
- `popover` and `<dialog>.showModal()`: top layer, light dismiss, focus handling — prefer over div modals.
- `@scope`: component-scoped styles.
- `oklch()`, `color-mix()`, relative color syntax: tonal ramps and state colors (`color-mix(in oklch, var(--accent) 88%, black)`); author tokens in OKLCH.
- `light-dark()` with `color-scheme`: one-line theme pairs.
- Scroll-driven animations (`animation-timeline: scroll()/view()`), always inside `@media (prefers-reduced-motion: no-preference)`.
- Customizable `<select>` (`appearance: base-select`, `::picker(select)`): styled native select — progressive-enhance, never rebuild selects in divs.

## Support snapshot (December 2026)

Shipping in all three engines: anchor positioning (Firefox 147), scroll-driven animations (Firefox 159), cross-document view transitions (Firefox 162), `@starting-style` (Firefox doesn't animate `display` on exit by default), container style queries on custom properties (range syntax Chromium-only). Interop 2026 focus areas include anchor positioning, scroll-driven animations, scroll snap, and cross-document view transitions. Sub-features still differ, so re-check MDN compat data before relying on one.

## Motion discipline for native scroll and transitions

General motion (context profiles, the transition table, eye comfort, the default web motion tokens) lives in `motion.md`. This section covers only scroll and view-transition discipline. Now that these features are cheap, they become slop by default (see `anti-slop.md` → Watch list):

- Use view transitions for continuity: list → detail, thumbnail → closeup, step → step. Don't use them as page-load decoration.
- Drive scroll animation from the subject: a product rotating, a chart building with its data story. Never animate every heading in.
- Content is visible at rest. Scroll-driven effects only add motion, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`; no element may depend on JS or a timeline to reach `opacity: 1`.
- Spring-like easing via CSS `linear()` is fine for brands that use spring motion (Material 3 Expressive); keep overshoot off for effects such as color and opacity.

## Accessibility bar (WCAG 2.2 AA, component-relevant)

2.5.8 target size ≥ 24 × 24 CSS px (or equivalent spacing) · 2.4.11 focus not obscured by sticky headers, cookie banners, FABs · 2.5.7 single-pointer alternative to every drag · 3.3.7 redundant entry · 3.3.8 accessible authentication (allow paste and password managers, no cognitive tests) · 3.2.6 consistent help · plus 1.4.3 text contrast 4.5:1 / 3:1 large · 1.4.11 non-text contrast 3:1 · 1.4.10 reflow at 320 CSS px · 2.4.7 focus visible.

The European Accessibility Act applies since 2025-06-28 to covered products and services (e-commerce, banking, e-books, transport ticketing, communications), assessed against EN 301 549 (WCAG AA). Don't ship APCA-only contrast checks as compliance.

## Tokens

Ship DESIGN.md plus, when useful, a DTCG 2025.10 `tokens.json` (note: plain hex strings aren't valid color values in 2025.10 — use the color object form). Expose tokens as CSS custom properties; generate Tailwind theme from them if Tailwind is in use (`npx @google/design.md export --format tailwind` / `--format dtcg`).

## Structure

Landmarks (`header`, `nav`, `main`, `aside`, `footer`, `search`), one `h1`, logical heading order, skip link, `aria-current="page"` in nav. Fluid type with `clamp()` bounded so 200% zoom still reflows.

## Implementation notes by stack

React / Vue / Svelte / Solid / Angular / plain HTML all follow the same rules; prefer the codebase's component library when one exists and theme it from tokens. Headless libraries (Radix, React Aria, Ark, Melt) are acceptable for complex widgets because they implement APG keyboard models; still verify. In Electron/Tauri, the window chrome follows the desktop profile and the content follows this one.

## Verification tools

axe-core via Playwright or jest-axe, Lighthouse (accessibility + performance) in CI, Playwright `toHaveScreenshot` across light/dark × 100%/200% zoom × 320 / 768 / 1280 px × RTL, keyboard-only pass, screen reader pass (VoiceOver, NVDA).

## UX conventions

Defaults to verify, not constants: refresh them with this profile's `Verified as of` date. Rule IDs are in `ux-principles.md`.

- **Wayfinding (trunk test):** a home link with the product name, persistent navigation with `aria-current="page"`, a page `<h1>` that matches `<title>`, breadcrumbs when the hierarchy is deeper than two levels, visible search when search is in scope.
- **Signifiers:** links in running text are underlined; buttons look like buttons at rest; hover only adds. Real `<button>` and `<a>` elements, never clickable `div`s.
- **Dialog buttons:** the web has no OS order. Keep the product's existing order; otherwise put the primary action trailing in the group, the same way everywhere. Electron and Tauri follow the host OS profile.
- **Destructive:** an Undo toast for reversible deletes; otherwise a `<dialog>` that names the object and consequence, with Cancel focused first.
- **Undo and recovery:** browser back never loses form input (no `unload` handlers, which also break the back/forward cache); drafts for long forms.
- **Settings apply model:** explicit Save for grouped forms, with unsaved changes protected; a single toggle applies at once with a visible saved state. Controls revealed on hover also show on focus and on touch.
- **Shortcuts:** optional; a command palette for sovereign web apps; never override the browser's own shortcuts.
- **Feedback:** pressed and pending states; async results announced through a polite live region.

## Platform tells

The generic catalog in `anti-slop.md` is mostly about the web; additionally: div-buttons · removed outline with no replacement focus ring · fake `<select>` · tooltips holding essential information · auto-advancing carousels · viewport-only breakpoints for components · fixed headers that cover focused elements.
