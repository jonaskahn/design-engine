# Web system default

Use for a web target only when the user names no style, reference or brand, the project has no design rules, and no direction pick runs (`intake/look.md` → Look question). Say so in one line in reply and Build Notes: "No style named: web system default (`platforms/web/look.md`)." A named style, a reference or project rules always win.

Verified as of: 2026-12-15. Sources: docs/sources/web.md (maintainer notes, not installed).

Motion: `platforms/web/motion.md`.

Browser and OS draw the look (system font, native controls, the user's light or dark choice); a thin token layer finishes it. Values are design defaults chosen for this skill; browser-support facts carry ✓ and a source.

## Rules

1. Semantic HTML and native elements first: `<button>`, `<input>`, `<select>`, `<dialog>`, `popover`, `<details>`.
2. A `select`'s open list takes the tokens too (`platforms/web/basics.md` → Select popup). Tint checkbox, radio, range and progress with `accent-color` ✓ (Chrome 93, Firefox 92, Safari 26.2).
3. One accent hue, for primary action, links, selection and focus only.
4. Two weights only: 400 and 600.
5. Text never below 12px. Sizes in `rem`, so the user's font size applies.
6. Long reading text and CJK markets take the market's font stack or plain `sans-serif`. `system-ui` is for UI; it can pick a poor face for long paragraphs ✓ MDN.
7. Every value comes from the tables below. A brand accent replaces `--accent`; re-check contrast (Color).

## Type

UI stack: `system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"`.

Mono stack: `ui-monospace, Menlo, Consolas, "Roboto Mono", "Noto Sans Mono", monospace`.

Never `ui-sans-serif` or `ui-monospace` alone: only Safari supports them ✓ MDN browser-compat-data. Later names are fallbacks.

Columns of numbers: `font-variant-numeric: tabular-nums`, aligned at the end.

| step | size/line px | use |
|---|---|---|
| 1 | 12/16 | captions, fine print |
| 2 | 14/20 | secondary text, dense tables |
| 3 | 16/24 | body, controls |
| 4 | 18/26 | lead paragraph |
| 5 | 20/28 | h4, card titles |
| 6 | 24/30 | h3 |
| 7 | 28/36 | h2 |
| 8 | 35/40 | h1, page title |

Steps 7 and 8 may run from a lower step to their own with `clamp()`; the rest stay fixed. Steps follow the Radix Themes type scale ✓. Reading width: about 70ch, this skill's choice within `MEASURE` (`rules/numbers.md`).

## Spacing and radius

- Spacing, 4px base: 4, 8, 12, 16, 24, 32, 40, 48, 64 (Radix space steps ✓).
- Radius: 4px controls and small parts, 8px cards, dialogs, popovers; `9999px` only for pills and avatars. Never one large radius on everything.

## Controls and targets

- Controls 40px tall, 12 to 16px side padding, 16px text. Field text under 16px makes iOS Safari zoom on focus ◌.
- Targets: at least 24×24 CSS px everywhere (WCAG 2.5.8 ✓); 44×44 CSS px under `@media (pointer: coarse)` (UX-F1, `rules/usability.md` → Floor).
- Control edges use `--border-strong` to reach 3:1 (WCAG 1.4.11). `--border` is decoration only.

## Color

Author in OKLCH; ship each role with `light-dark()` ✓ (Chrome 123, Firefox 120, Safari 17.5). Ratios: WCAG 2 formula against `--bg`.

| role | light | dark | contrast light/dark |
|---|---|---|---|
| `--bg` | #ffffff | #141518 | |
| `--surface` (raised, subtle) | #f5f6f8 | #1d1f23 | |
| `--text` | #1b1b1f | #ececef | 17.2/15.5 |
| `--text-muted` | #5c5f66 | #a3a7ae | 6.4/7.6 |
| `--border` | #c9ccd1 | #33363c | not a control edge |
| `--border-strong` | #8a8f98 | #6b7079 | 3.25/3.67 |
| `--accent` | #0b5cd5 | #6ea8ff | 5.99/7.57 |
| `--on-accent` | #ffffff | #141518 | 5.99/7.57 on accent |
| `--danger` | #c4261d | #ff8a80 | 5.77/8.0 |

- Never take the accent from the `AccentColor` keyword: Chrome supports it only from 149; some browsers return a fixed value against fingerprinting ✓ MDN, browser-compat-data.
- Accent as text or under a text label must pass the contrast floor (`rules/base.md` → Floors).

## Focus, dark mode, forced colors

- Focus: `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`. Accent reaches 3:1 on `--bg` in both themes: the ring meets WCAG 2.4.7 and the 2.4.13 focus-appearance size ✓. Never remove an outline without a replacement.
- Dark mode: `:root { color-scheme: light dark; }`, values through `light-dark()`, following `prefers-color-scheme`. A user toggle sets `color-scheme: light` or `dark` on `:root`.
- `color-scheme` settles nearly all that the browser itself draws. Use the page once in each theme; what still looks like another app (selected text, a scrollbar) takes `--accent` or `--border`, and stays readable.
- Forced colors: under `@media (forced-colors: active)`, borders that would vanish take a system color (`Canvas`, `CanvasText`, `ButtonBorder`, `Highlight`) ✓ MDN system-color.

## Tells

Add to Avoid: web font or Inter by reflex · stock component-kit greys and rings · indigo or purple accent nobody chose · one radius on every part · `outline: none` · focus ring under 3:1 · grey placeholder text as the only label.
