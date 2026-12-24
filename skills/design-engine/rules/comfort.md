# Comfort

How a screen feels after an hour: space, text size and leading, contrast without glare. Principles and vocabulary only. **No taste numbers here.** They live in tables atop `scripts/slop-scan.mjs` (`COMFORT`, `MEASURE`; all: `--tables`). The scanner measures the build against them. Most are this skill's opinion; a comment beside each table says which are not. Standards keep their own numbers (target size, contrast, text spacing).

## Levels

One scale for the whole skill: **compact**, **regular**, **comfortable**.

| level | for | web |
|---|---|---|
| compact | sovereign tools used for hours, pointer and keyboard | opt-in |
| regular | most products | **default** |
| comfortable | occasional, first-time, touch-first, reading-heavy, accessibility-first | opt-in |

- **Range comes from outside.** Posture line (`UX-S11`) and Market line set which levels the product may use. Default: `regular` when inside that range, else the nearest level that is.

  | posture | levels |
  |---|---|
  | sovereign | compact · regular |
  | transient | regular |
  | occasional | regular · comfortable |

  A novice audience drops compact. Accessibility-first products add comfortable to any posture. The Market line can narrow the range, never widen it.
- Compact and comfortable are opt-in on web: a bundle may carry one, the user may ask, or memory may make one **Recommended**. Memory never moves a product outside its range.
- Native targets follow the platform's density metrics (`platforms/<platform>/look.md` → Control metrics); this file never overrides them. An HTML preview of a native screen is checked against those metrics, not these web numbers (`extras/checks/verify-native.md` → Probe and comfort).
- Recorded as `settings.density` in DESIGN.md; the scanner reads it; no value means `regular`. Change it with `tune · density` (`modes/tune.md` → Scope).
- Intake words: "very spacious", "light but sufficient" → comfortable; "complete but clean" → regular; "compact", "information-dense" → compact.
- Density is a choice, not a trend. A trend report of compact tools never makes a product denser by itself.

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

Scanner ids, waivers, rendered values, the probe's on-screen check, tuning: `extras/rules/comfort-findings.md`. Load it when the scanner or probe reports a comfort finding, or a value is waived.
