# Comfort

How a screen feels after an hour: space around things, text size and leading, contrast without glare. This file holds principles and vocabulary. **No taste numbers here.** They live in the tables at the top of `scripts/slop-scan.mjs` (`COMFORT`, `MEASURE`; all of them: `--tables`), and the scanner measures the built result against it. Standards keep their own numbers (target size, contrast, text spacing).

## Levels

One scale for the whole skill: **compact**, **regular**, **comfortable**.

| level | for | web |
|---|---|---|
| compact | sovereign tools used for hours, with pointer and keyboard | opt-in |
| regular | most products | **default** |
| comfortable | occasional, first-time, touch-first, reading-heavy, accessibility-first | opt-in |

- **The range comes from outside.** The Posture line (`UX-S11`) and the Market line set which levels a product may use. Default: `regular` when inside that range, else the nearest level that is.

  | posture | levels |
  |---|---|
  | sovereign | compact · regular |
  | transient | regular |
  | occasional | regular · comfortable |

  A novice audience drops compact. Accessibility-first products add comfortable to any posture. The Market line can narrow the range, never widen it.
- Compact and comfortable are opt-in on the web: a bundle may carry one, the user may ask, or memory may make one **Recommended**. Memory never moves a product outside its range.
- Native targets follow the platform's own density metrics (`design/<platform>.md` → Control metrics). This file never overrides a platform control metric. An HTML preview of a native screen is checked against those metrics, not this file's web numbers (`_shared/quality/verify.md` → Rendered comfort).
- Recorded as `settings.density` in DESIGN.md. The scanner reads it. No value means `regular`.
- Changing it later is `tune · density` (`modes/tune.md` → Scope).
- Intake vocabulary maps here: "very spacious" and "light but sufficient" → comfortable; "complete but clean" → regular; "compact" and "information-dense" → compact.
- Dense is a choice, not a trend. A trend report of compact tools never raises a product's level by itself.

## Principles

1. **Space comes from the scale.** Every padding, margin and gap is a step of the spacing scale. Off-scale is a decision to record, not a rounding (`off-scale-spacing`).
2. **Inside space is not outside space.** Padding keeps content clear of the edge on every side. No side much smaller than its opposite. No zero padding on a box that draws a background or border (`tight-padding`).
3. **Grouping is shown by space.** Space between groups is clearly larger than inside a group (`group-gap`, rendered page only). Rules and borders are for structure, not a substitute for space.
4. **Text has room.** Running text keeps a size for its level and a line height for its script (`small-text`, `tight-leading`). A market note can raise either, never lower it. Headings may be tighter than body.
5. **Contrast without glare.** No pure black on pure white (`pure-black-white`). Dark themes lift surfaces by tone, not shadow, and avoid saturated colors on dark surfaces.
6. **Structure may be drawn.** Native separators stay. Authored row dividers only under `borders: structural`. Decorative one-sided rules stay Hard.
7. **Survives the user's settings.** Readable when the user overrides line height, paragraph, letter and word spacing (WCAG 1.4.12), and when text scales.
8. **Targets grow on touch.** The web floor holds everywhere (`UX-F1`). On a coarse pointer controls reach touch size.

## Scanner rules

All ◐ calibrating: reported with measured value, expected value and fix, never counted until the evals promote them (`evals/README.md`).

| id | reads | flags |
|---|---|---|
| `tight-padding` | source (CSS, Tailwind, SwiftUI, Compose, Flutter) | padding on any side below the level's floor for its kind; zero padding on a box; a card side under half its opposite |
| `small-text` | source | body below the level's size floor, or any text below the absolute floor |
| `tight-leading` | source | body line height below the level's ratio |
| `pure-black-white` | source | a pure black and pure white pair in one block |
| `group-gap` | `--measures` file only | between-group space not larger than in-group space by the level's ratio |
| `measure` | source | running text outside the measure range |

One comfort rule is Hard, not ◐, because it is a bug, not taste:

| id | reads | flags |
|---|---|---|
| `cascade-floor` | source (CSS and markup) | a reset or global rule (`button{padding:0}`, `.app button{…}`) or an inline `style` that wins over a component rule and leaves a box under its padding floor. Fix the reset, not the component (`kernel/rules.md` → Screen is the truth) |

- **Waive** a deliberate value under Deliberate exceptions (`` - `tight-padding`: card — dense log viewer · locked · 2026-12-12 ``) or inline with `slop-ok`.
- **Rendered values** (computed padding, inherited leading, group gaps) need the page rendered: `_shared/quality/verify.md` → Rendered comfort. Without the file the source rules run and `group-gap` is skipped.
- **On screen:** the probe checks the padding that wins after the cascade, left against right, top against bottom, and the visual inset of icon-only controls (`COMFORT` `icon` row), in every state and theme (`_shared/quality/verify.md` → Probe). A source value the screen does not show counts for nothing.
- **Report line:** `tight-padding: .card 8px (top) · expected ≥ 16px at regular · use a spacing step`.

## Tuning

The numbers are starting values. When the evals show a rule flagging good designs or missing bad ones, change the `COMFORT` table, not the prose, and record it in the CHANGELOG. A ◐ rule becomes Soft only after the evals agree with the reviewers.
