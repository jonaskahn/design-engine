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
- Native targets follow the platform's own density metrics (`platforms/<platform>.md` → Control metrics). This file never overrides a platform control metric. An HTML preview of a native screen is checked against those metrics, not this file's web numbers (`quality/verify.md` → Rendered comfort).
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

## Checks

Scanner ids, waivers, rendered values, the probe's on-screen check and tuning: `craft/comfort-scanner.md`. Load it when the scanner or probe reports a comfort finding, or when a value is waived.
