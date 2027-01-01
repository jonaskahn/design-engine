# Web profile

Verified as of: 2026-12-11. Standards: WCAG 2.2 AA operative; WCAG 3 is a Working Draft (2026-09-10), not a compliance target; W3C Design Tokens 2025.10 stable; Google Labs DESIGN.md open-sourced 2026-04-21 (alpha).
Sources: https://www.w3.org/TR/WCAG22/ · https://www.w3.org/WAI/ARIA/apg/ · https://web.dev/baseline · https://developer.mozilla.org/ · https://www.designtokens.org/ · https://github.com/google-labs-code/design.md

Surfaces: `products/web/<surface>.md`. Structure: `products/web/page-structures.md`. Device set, responsive plan, patterns, checks: `platforms/web/responsive.md`. Tells: `checks/app-tells.md`.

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
- Customizable `<select>`: style its open list too (Select popup, below); never rebuild selects in divs.
- View transitions: same-document `document.startViewTransition()`, cross-document `@view-transition { navigation: auto }` (`platforms/web/motion.md`).

**Support, December 2026.** All three engines ship anchor positioning (Firefox 147), scroll-driven animations (Firefox 159), cross-document view transitions (Firefox 162), `@starting-style` (Firefox doesn't animate `display` on exit by default), container style queries on custom properties (range syntax Chromium-only). Sub-features differ: re-check MDN compat data before relying on one.

## Select popup

The OS draws a `<select>`'s open list unless the page styles it. Style box and list with this design's tokens:

```css
select, select::picker(select) { appearance: base-select; }
select { align-items: center; }
select::picker(select) { margin-block: 4px; padding: 4px; background: var(--surface); color: var(--text);
  border: 1px solid var(--border-strong); border-radius: 8px; }
option { min-height: 32px; padding: 4px 8px; border-radius: 4px; }
option:checked { font-weight: 600; }
option:hover, option:focus-visible { background: color-mix(in oklab, var(--accent) 16%, transparent); }
option:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
option:disabled { color: var(--text-muted); background: none; }
option::checkmark { color: var(--accent); }
select::picker-icon { color: var(--text-muted); }
```

- `base-select` also resets the closed box: give it the other inputs' field style and focus ring.
- Put `::picker()` only in rules of its own or beside `select`: a browser that doesn't know it drops the whole rule.
- Support, December 2026 (MDN compat data): Chrome and Edge 135, Safari 27, not Firefox. Elsewhere the system's list stays and works; say so in Build Notes. Must it match there too, and the user asks: `combobox` + `listbox` (`elements/components.md`).
- Phones get it too, unless the app is meant to feel like the phone's own; say so.
- `date`, `time` and `color` inputs: the browser draws their pickers and `color-scheme` only sets light or dark. A picker that must match is built (`date-picker`).
- Open every select once in each theme, with the keyboard.

## Accessibility bar

WCAG 2.2 AA. Contrast, names, focus and target size: `rules/base.md` → Floors. The rest, as duties to test: `platforms/duties/web.md`.

European Accessibility Act applies since 2025-06-28 to covered products and services (e-commerce, banking, e-books, transport ticketing, communications), assessed against EN 301 549 (WCAG AA). Never ship APCA-only contrast checks as compliance.

## Tokens

DESIGN.md plus, when useful, a DTCG 2025.10 `tokens.json` (plain hex strings aren't valid 2025.10 colors: use the color object form). Tokens as CSS custom properties. Tailwind: generate its theme from them (CLI in the project: `npx --no-install @google/design.md export --format tailwind` / `--format dtcg`).

## Structure

Landmarks (`header`, `nav`, `main`, `aside`, `footer`, `search`), one `h1`, logical heading order, skip link, `aria-current="page"` in nav. Fluid type: `platforms/web/responsive.md` → Patterns.

## Motion

APIs, duration tokens and rules: `platforms/web/motion.md`, read with `elements/motion.md`.

## Icons

One set per project, from the direction bundle (`elements/icons.md` → Set). Never SF Symbols on the web (Apple platforms only).

## Implementation

Same rules for React, Vue, Svelte, Solid, Angular, plain HTML. Prefer the codebase's component library, themed from tokens. Headless libraries (Radix, React Aria, Ark, Melt) fit complex widgets (APG keyboard models); still verify. Electron and Tauri: window chrome follows the desktop OS file, content this one.

## Verification tools

axe-core via Playwright or jest-axe, Lighthouse (accessibility + performance) in CI, Playwright `toHaveScreenshot` across widths and themes, keyboard-only pass, screen reader pass (VoiceOver, NVDA).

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
