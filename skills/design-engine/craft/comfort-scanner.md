# Comfort: scanner and probe

Loaded on demand from `craft/comfort.md`. Levels and principles live there. Numbers live in the scanner's `COMFORT` table (`node scripts/slop-scan.mjs --tables`).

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
| `cascade-floor` | source (CSS and markup) | a reset or global rule (`button{padding:0}`, `.app button{…}`) or an inline `style` that wins over a component rule and leaves a box under its padding floor. Fix the reset, not the component (`core/build.md` → Screen is the truth) |

- **Waive** a deliberate value under Deliberate exceptions (`` - `tight-padding`: card — dense log viewer · locked · 2026-12-12 ``) or inline with `slop-ok`.
- **Rendered values** (computed padding, inherited leading, group gaps) need the page rendered: `quality/verify.md` → Rendered comfort. Without the file the source rules run and `group-gap` is skipped.
- **On screen:** the probe checks the padding that wins after the cascade, left against right, top against bottom, and the visual inset of icon-only controls (`COMFORT` `icon` row), in every state and theme (`quality/verify.md` → Probe). A source value the screen does not show counts for nothing.
- **Report line:** `tight-padding: .card 8px (top) · expected ≥ 16px at regular · use a spacing step`.

## Tuning

The numbers are starting values. When the evals show a rule flagging good designs or missing bad ones, change the `COMFORT` table, not the prose, and record it in the CHANGELOG. A ◐ rule becomes Soft only after the evals agree with the reviewers.
