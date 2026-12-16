# Comfort: scanner and probe

Loaded on demand from `craft/comfort.md`, which holds levels and principles. Numbers: scanner's `COMFORT` table (`node scripts/slop-scan.mjs --tables`).

## Scanner rules

All ◐ calibrating: reported with measured value, expected value and fix; never counted until evals promote them (`evals/README.md`).

| id | reads | flags |
|---|---|---|
| `tight-padding` | source (CSS, Tailwind, SwiftUI, Compose, Flutter) | any side below level's floor for its kind; zero padding on box; card side under half its opposite |
| `small-text` | source | body below level's size floor, or any text below absolute floor |
| `tight-leading` | source | body line height below level's ratio |
| `pure-black-white` | source | pure black and pure white paired in one block |
| `group-gap` | `--measures` file only | between-group space not larger than in-group space by level's ratio |
| `measure` | source | running text outside measure range |

One comfort rule is Hard, not ◐: it is bug, not taste.

| id | reads | flags |
|---|---|---|
| `cascade-floor` | source (CSS and markup) | reset or global rule (`button{padding:0}`, `.app button{…}`) or inline `style` that beats component rule and leaves box under its padding floor. Fix reset, not component (`core/build.md` → Screen is the truth) |

- **Waive** deliberate value under Deliberate exceptions (`` - `tight-padding`: card — dense log viewer · locked · 2026-12-12 ``) or inline with `slop-ok`.
- **Rendered values** (computed padding, inherited leading, group gaps) need rendered page: `quality/verify.md` → Rendered comfort. Without file, source rules run and `group-gap` is skipped.
- **On screen:** probe checks padding that wins after cascade, left vs right, top vs bottom, and visual inset of icon-only controls (`COMFORT` `icon` row), in every state and theme (`quality/verify.md` → Probe). A source value screen does not show counts for nothing.
- **Report line:** `tight-padding: .card 8px (top) · expected ≥ 16px at regular · use a spacing step`.

## Tuning

Numbers are starting values. When evals show rule flagging good designs or missing bad ones, change the `COMFORT` table, not prose, and record it in CHANGELOG. A ◐ rule becomes Soft only after evals agree with reviewers.
