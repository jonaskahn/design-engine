# Web profile

Verified as of: 2026-12-11. Standards: WCAG 2.2 AA operative; WCAG 3 is a Working Draft (2026-09-10), not a compliance target; W3C Design Tokens 2025.10 stable; Google Labs DESIGN.md open-sourced 2026-04-21 (alpha).
Sources: https://www.w3.org/TR/WCAG22/ · https://www.w3.org/WAI/ARIA/apg/ · https://web.dev/baseline · https://developer.mozilla.org/ · https://www.designtokens.org/ · https://github.com/google-labs-code/design.md

Surfaces: `apps/web/surfaces/<surface>.md`. Structure: `apps/web/archetypes.md`. Device set, responsive plan, patterns, checks: `apps/web/responsive.md`. Tells: `apps/tells.md`. Every component in the locked look: `apps/web/component-sheet.md`.

## Default

Semantic HTML and native elements first (`<button>`, `<dialog>`, `popover`, `<select>`, `<details>`), progressive enhancement, tokens as CSS custom properties, component-level responsiveness, checked on every device-set device. Check each modern feature's Baseline status at build; older browsers get a working fallback.

Deviate when the target browser matrix forbids a feature. Name the fallback.

## Modern CSS

- Container queries (`@container`, `cqi`): default for cards, nav, toolbars, not viewport media queries.
- `:has()`: parent and state styling (`form:has(:user-invalid)`).
- Anchor positioning (`anchor-name`, `position-anchor`, `position-try`): tooltips and menus, no positioning library.
- `popover`, `<dialog>.showModal()`: top layer, light dismiss, focus handling. Prefer over div modals.
- `@scope`: component-scoped styles.
- `oklch()`, `color-mix()`, relative color: tonal ramps and states (`color-mix(in oklch, var(--accent) 88%, black)`). Author tokens in OKLCH.
- `light-dark()` with `color-scheme`: one-line theme pairs.
- Scroll-driven animations (`animation-timeline: scroll()/view()`): always inside `@media (prefers-reduced-motion: no-preference)`.
- Customizable `<select>` (`appearance: base-select`, `::picker(select)`): progressive-enhance; never rebuild selects in divs.
- View transitions: same-document `document.startViewTransition()`, cross-document `@view-transition { navigation: auto }` (`apps/web/motion.md`).

**Support, December 2026.** All three engines ship anchor positioning (Firefox 147), scroll-driven animations (Firefox 159), cross-document view transitions (Firefox 162), `@starting-style` (Firefox doesn't animate `display` on exit by default), container style queries on custom properties (range syntax Chromium-only). Sub-features differ: re-check MDN compat data before relying on one.

## Accessibility bar

WCAG 2.2 AA, component-relevant: 2.5.8 target size (`craft/ux-rules.md` → Floor, UX-F1) · 2.4.11 focus not obscured (sticky headers, cookie banners, FABs) · 2.5.7 single-pointer alternative to every drag · 3.3.7 redundant entry · 3.3.8 accessible authentication (paste and password managers allowed, no cognitive tests) · 3.2.6 consistent help · 1.4.3 text contrast 4.5:1 / 3:1 large · 1.4.11 non-text contrast 3:1 · 1.4.10 reflow at 320 CSS px · 2.4.7 focus visible.

European Accessibility Act applies since 2025-06-28 to covered products and services (e-commerce, banking, e-books, transport ticketing, communications), assessed against EN 301 549 (WCAG AA). Never ship APCA-only contrast checks as compliance.

## Tokens

DESIGN.md plus, when useful, a DTCG 2025.10 `tokens.json` (plain hex strings aren't valid 2025.10 colors: use the color object form). Tokens as CSS custom properties. Tailwind: generate its theme from them (`npx @google/design.md export --format tailwind` / `--format dtcg`).

## Structure

Landmarks (`header`, `nav`, `main`, `aside`, `footer`, `search`), one `h1`, logical heading order, skip link, `aria-current="page"` in nav. Fluid type with `clamp()`, bounded so 200% zoom still reflows.

## Motion

APIs, duration tokens and rules: `apps/web/motion.md`, read with `craft/motion.md`.

## Icons

One set per project, from the direction bundle (`craft/icons.md` → Set). Never SF Symbols on the web (Apple platforms only).

## Implementation

Same rules for React, Vue, Svelte, Solid, Angular, plain HTML. Prefer the codebase's component library, themed from tokens. Headless libraries (Radix, React Aria, Ark, Melt) fit complex widgets (APG keyboard models); still verify. Electron and Tauri: window chrome follows the desktop OS file, content this one.

## Verification tools

axe-core via Playwright or jest-axe, Lighthouse (accessibility + performance) in CI, Playwright `toHaveScreenshot` across the matrix in `quality/verify.md` → Visual, keyboard-only pass, screen reader pass (VoiceOver, NVDA).

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** home link with product name, persistent nav with `aria-current="page"`, `<h1>` matching `<title>`, breadcrumbs past two levels, visible search when in scope.
- **Signifiers:** links in running text underlined; buttons look like buttons at rest; hover only adds. Real `<button>` and `<a>`.
- **Dialog buttons:** no OS order. Keep the product's order, else primary trailing, same everywhere. Electron and Tauri follow the host OS.
- **Destructive:** Undo toast for reversible deletes; else `<dialog>` naming object and consequence, Cancel focused first (`UX-H7`).
- **Undo and recovery:** browser back never loses form input (no `unload` handlers; they break bfcache too); drafts for long forms.
- **Settings apply model:** explicit Save for grouped forms, unsaved changes protected; a single toggle applies at once, saved state visible. Hover-revealed controls also show on focus and touch.
- **Shortcuts:** optional; command palette for sovereign web apps; never override browser shortcuts.
- **Feedback:** pressed and pending states; async results announced in a polite live region.
