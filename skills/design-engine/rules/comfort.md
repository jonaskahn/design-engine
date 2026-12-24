# Comfort

How a screen feels after an hour: space, text size and leading, contrast without glare. Principles and vocabulary only. **No taste numbers here.** They live in tables atop `scripts/slop-scan.mjs` (`COMFORT`, `MEASURE`; all: `--tables`). The scanner measures the build against them. Most are this skill's opinion; a comment beside each table says which are not. Standards keep their own numbers (target size, contrast, text spacing).

## Levels

One scale for the whole skill: **compact**, **regular**, **comfortable**.

| level | fits |
|---|---|
| compact | tools used for hours, many rows, pointer and keyboard |
| regular | most products; where web starts |
| comfortable | occasional, first-time, touch-first, reading-heavy, accessibility-first |

- **The context picks it** (`intake/request.md` → Levels): the Posture and Use lines (`UX-S11`), the data on screen, the device, the audience, the market.

  | posture | usually fits |
  |---|---|
  | sovereign | compact · regular |
  | transient | regular |
  | occasional | regular · comfortable |

  A novice audience leans away from compact; accessibility-first leans to comfortable. A Market line, or a taste the user stated before, shifts the suggestion. A level outside the row is fine with a reason from the context: a clinic's daily list read by older staff may be comfortable.
- **Not `regular`?** Tell the scanner, or it measures the wrong numbers: `settings.density` in DESIGN.md, or `--density <level>` when there is no DESIGN.md.
- One screen may differ from the project, with its reason: scan it with its own `--density`.
- Native targets follow the platform's density metrics (`platforms/<platform>/look.md` → Control metrics); this file never overrides them. An HTML preview of a native screen is checked against those metrics, not these web numbers.
- Recorded as `settings.density` in DESIGN.md; the scanner reads it; no value means `regular`. Change it with `tune · density` (`modes/tune.md` → Scope).
- Intake words: "very spacious", "light but sufficient" → comfortable; "complete but clean" → regular; "compact", "information-dense" → compact.
- Density follows the task, not a trend. A trend report of compact tools never makes a product denser by itself.

## Principles

1. **Space comes from the scale.** Every padding, margin and gap is a spacing step. Off-scale is a decision to record, not a rounding (`off-scale-spacing`).
2. **Inside space is not outside space.** Padding keeps content clear of the edge on every side. No side much smaller than its opposite. No zero padding on a box that draws a background or border (`tight-padding`).
3. **Space shows grouping.** The gap between groups is clearly larger than the gap inside one (`group-gap`, rendered page only). Rules and borders are for structure, not a stand-in for space.
4. **Text has room.** Running text keeps the size for its level and the line height for its script (`small-text`, `tight-leading`). Long reading text takes the comfortable leading at every level. A market note can raise either, never lower it. Headings may be tighter than body.
5. **Contrast without glare.** No pure black on pure white (`pure-black-white`). Dark themes lift surfaces by tone, not shadow, and avoid saturated colors on dark surfaces.
6. **Structure may be drawn.** Native separators stay. Authored row dividers only under `borders: structural`. Decorative one-sided rules stay Hard.
7. **Survives user settings.** Readable when the user overrides line height, paragraph, letter and word spacing (WCAG 1.4.12), and when text scales.
8. **Targets grow on touch.** The web floor holds everywhere (`UX-F1`). Under a coarse pointer, controls reach touch size.

## Checks

The scanner reports a comfort finding with its measured value, expected value and fix. Fix it, or waive a deliberate value: `delivery/design-md.md` → Rules, Deliberate exceptions.
