# Comfort

How a screen feels after an hour: space around things, size and leading of text, contrast that does not glare. This file gives the principles and the vocabulary. It holds **no taste numbers**: the numbers live in one table at the top of `scripts/slop-scan.mjs` (`COMFORT`), and the scanner measures the built result against it. Standards keep their own numbers (WCAG target size, contrast ratios, text-spacing overrides).

## 1. Density levels

One scale for every file in the skill: **compact**, **regular**, **comfortable**.

| level | for | on the web |
|---|---|---|
| compact | sovereign tools used for hours, with a pointer and a keyboard | opt-in |
| regular | most products | **the default** |
| comfortable | occasional, first-time, touch-first, reading-heavy, or accessibility-first | opt-in |

- **The range comes from outside.** The brief's Posture line (`ux-principles.md` UX-S11) and Market line (`markets.md`) give the levels a product may use. The default is `regular` when it is inside that range, else the nearest level that is.
- **Compact and comfortable are opt-in** on the web: a direction bundle may carry one, the user may ask for one, or the user store may make one the **Recommended** option (`user-store.md` §2). Memory never moves a product outside its range.
- **Native targets** follow the platform's own density setting (`desktop-app.md` → Density). This file's table does not override a platform control metric.
- **The level is recorded** as `Density:` on DESIGN.md's second Overview line, next to `Market:` and `Icon set:`. The scanner reads it; with no line it uses `regular`.
- **Changing it later** is a `tune` scoped to density, run like a color-only change (`palette.md` §5): tokens first, then only the components whose spacing or type depends on them, then the line in DESIGN.md.

Dense is a choice, not a trend to follow: the trend snapshot (`trends.md`) may report compact tool screens, and that never raises a product's level by itself.

## 2. Principles

1. **Space comes from the scale.** Every padding, margin, and gap is a step of the project's spacing scale. A value off the scale is a decision to record, not a rounding (`off-scale-spacing`).
2. **Inside space is not outside space.** A component's padding keeps its content clear of its edge on every side. No side is much smaller than its opposite, and no box that draws a background or border has zero padding (`tight-padding`).
3. **Grouping is shown by space.** The space between groups is clearly larger than the space inside a group (`group-gap`, measured in the rendered page). Rules and borders are for structure, not a substitute for space.
4. **Text has room to breathe.** Running text keeps a size that fits its level and a line height that fits its script (`small-text`, `tight-leading`). A market note can raise either, never lower it (`markets.md` §3). Headings may be tighter than body.
5. **Contrast without glare.** Text meets its contrast target without pure black on pure white. A near-black on a near-white (or the reverse in dark themes) reads longer than the extreme pair (`pure-black-white`). Dark themes lift surfaces by tone, not by shadow, and avoid saturated colors on dark surfaces.
6. **Structure may be drawn.** Keep native separators. Authored row dividers are allowed only under `Borders: structural`; in strict mode use space or tint. Decorative one-sided rules stay a Hard tell (`anti-slop.md` → Hard tell 1).
7. **Survives the user's own settings.** Content stays readable when the user overrides line height, paragraph spacing, letter spacing, and word spacing (WCAG 1.4.12), and when text scales (`verification.md` §3 and §8).
8. **Pointer targets grow on touch.** The web target floor holds everywhere (UX-F1); on a coarse pointer (`@media (pointer: coarse)`) controls reach the touch size.

## 3. How the scanner checks it

The scanner runs after a build and compares what was built with the project's level.

| id | tier | reads | flags |
|---|---|---|---|
| `tight-padding` | ◐ | source (CSS, Tailwind, SwiftUI, Compose, Flutter) | a box component whose padding on any side is below the level's floor for its kind, zero padding on a box, or a side under half of its opposite on a card |
| `small-text` | ◐ | source | body text declared below the level's size floor, or any text below the absolute floor |
| `tight-leading` | ◐ | source | body-text line height below the level's ratio |
| `pure-black-white` | ◐ | source | a pure black and pure white text and background pair in one block |
| `group-gap` | ◐ | `--measures` file only | a group whose between-space is not larger than its in-group space by the level's ratio |
| `measure` | ◐ | source | running text wider or narrower than the scanner's measure range |

- All of them are **calibrating**: reported with the measured value, the expected value, and the fix, never counted, until the evals promote them (`evals/README.md`).
- **Waiving.** A deliberate smaller value is recorded under Deliberate exceptions in DESIGN.md (`tight-padding: card — dense log viewer · locked · 2026-12-12`), or inline with `slop-ok`.
- **Rendered check.** `group-gap` and every value a stylesheet hides (computed padding, inherited leading) need the page rendered. `verification.md` §8 collects them into a `measures.json` the scanner reads with `--measures`. Without the file the source rules still run and `group-gap` is skipped.
- **Report line.** `tight-padding: .card 8px (top) · expected ≥ 16px at regular · use a spacing step`. The report names the level it used.

## 4. Tuning

The numbers are starting values. When an eval run shows a rule flagging good designs or missing bad ones, change the `COMFORT` table, not the prose, and record the change in the CHANGELOG. A rule is promoted from ◐ to Soft only after the evals have agreed with the reviewers on it (`evals/README.md`).
