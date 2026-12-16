# Web system default

Use this look for a web target when the user names no style, no reference and no brand, and the project has no design rules. Say so in one line in the reply and in Build Notes: "No style named: web system default (`platforms/web.md`)." A named style, a reference or project rules always win.

Verified as of: 2026-12-15. Sources: docs/sources/web.md (maintainer notes in the source repository, not installed with the skill).

Numbers as tokens: `platforms/web.tokens.json`. Motion: `apps/web/profile.md` → Motion.

## What it is

The browser and the OS draw the look: the system font, native form controls, the user's light or dark choice. A thin token layer on top makes it finished and accessible. Nothing in it comes from a design-system reflex: no stock component kit, no web font, no default indigo. Status marks: values are design defaults chosen for this skill; browser-support facts carry ✓ and a source.

## Rules

1. Use semantic HTML and native elements first: `<button>`, `<input>`, `<select>`, `<dialog>`, `popover`, `<details>`.
2. Tint checkbox, radio, range and progress with `accent-color` ✓ (Chrome 93, Firefox 92, Safari 26.2).
3. One accent hue. It marks the primary action, links, selection and focus, nothing else.
4. Two weights only: 400 and 600.
5. Text never below 12px. Set sizes in `rem`, so the user's font size applies.
6. Long reading text and CJK markets take the market's font stack (`markets/<locale>.md`), or plain `sans-serif`. `system-ui` is meant for UI and can pick a poor face for long paragraphs ✓ MDN.
7. Every value comes from the tables below. A brand accent replaces `--accent`; re-check its contrast (Color).

## Type

UI stack: `system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"`.

Mono stack: `ui-monospace, Menlo, Consolas, "Roboto Mono", "Noto Sans Mono", monospace`.

Don't lean on `ui-sans-serif` or `ui-monospace` alone: only Safari supports them ✓ MDN browser-compat-data. The names after them are the fallbacks.

| step | size / line height px | use |
|---|---|---|
| 1 | 12 / 16 | captions, fine print |
| 2 | 14 / 20 | secondary text, dense tables |
| 3 | 16 / 24 | body, controls |
| 4 | 18 / 26 | lead paragraph |
| 5 | 20 / 28 | h4, card titles |
| 6 | 24 / 30 | h3 |
| 7 | 28 / 36 | h2 |
| 8 | 35 / 40 | h1, page title |

The steps follow the Radix Themes type scale ✓. Text width for reading: about 70ch ◌, within the scanner's MEASURE table (`scripts/slop-scan.mjs --tables`).

## Spacing and radius

- Spacing on a 4px base: 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64. These are the Radix space steps ✓.
- Radius: 4px for controls and small parts, 8px for cards, dialogs and popovers, `9999px` only for pills and avatars. Never one large radius on everything.

## Controls and targets

- Controls are 40px tall with 12 to 16px side padding and 16px text. Text under 16px in a field makes iOS Safari zoom on focus ◌.
- Targets: at least 24 × 24 CSS px everywhere (WCAG 2.5.8 ✓), and 44 × 44 CSS px under `@media (pointer: coarse)` (UX-F1, `craft/ux-rules.md` → Floor).
- Control edges use `--border-strong` so they reach 3:1 (WCAG 1.4.11). `--border` is for decoration only.

## Color

Author in OKLCH; ship each role with `light-dark()` ✓ (Chrome 123, Firefox 120, Safari 17.5). Ratios are computed with the WCAG 2 formula against `--bg`.

| role | light | dark | contrast light / dark |
|---|---|---|---|
| `--bg` | #ffffff | #141518 | |
| `--surface` (raised, subtle) | #f5f6f8 | #1d1f23 | |
| `--text` | #1b1b1f | #ececef | 17.2 / 15.5 |
| `--text-muted` | #5c5f66 | #a3a7ae | 6.4 / 7.6 |
| `--border` (decorative) | #c9ccd1 | #33363c | not a control edge |
| `--border-strong` (control edge) | #8a8f98 | #6b7079 | 3.25 / 3.67 |
| `--accent` | #0b5cd5 | #6ea8ff | 5.99 / 7.57 |
| `--on-accent` | #ffffff | #141518 | 5.99 / 7.57 on accent |
| `--danger` | #c4261d | #ff8a80 | 5.77 / 8.0 |

- Don't take the accent from the `AccentColor` keyword: Chrome supports it only from 149, and some browsers return a fixed value to resist fingerprinting ✓ MDN, browser-compat-data.
- Accent as text or under a text label must pass the contrast floor (`core/rules.md` → Floors).

## Focus, dark mode, forced colors

- Focus: `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`. The accent reaches 3:1 on `--bg` in both themes, so the ring meets WCAG 2.4.7 and the 2.4.13 focus-appearance size ✓. Never remove an outline without a replacement.
- Dark mode: `:root { color-scheme: light dark; }`, values through `light-dark()`, following `prefers-color-scheme`. A user toggle sets `color-scheme: light` or `dark` on `:root`.
- Forced colors: under `@media (forced-colors: active)` give borders that would vanish a system color (`Canvas`, `CanvasText`, `ButtonBorder`, `Highlight`) ✓ MDN system-color.

## Tells

Add to Avoid when this look is used: a web font or Inter by reflex · stock component-kit greys and rings · an indigo or purple accent nobody chose · one radius on every part · `outline: none` · a focus ring under 3:1 · grey placeholder text as the only label.
