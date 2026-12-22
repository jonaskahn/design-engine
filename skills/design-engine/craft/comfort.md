# Comfort

How screen feels after an hour: space, text size and leading, contrast without glare. Principles and vocabulary only. **No taste numbers here.** They live in tables atop `scripts/slop-scan.mjs` (`COMFORT`, `MEASURE`; all: `--tables`), which scanner measures build against. Most are this skill's opinion; a comment beside each table says which are not. Standards keep their own numbers (target size, contrast, text spacing).

## Levels

One scale for whole skill: **compact**, **regular**, **comfortable**.

| level | for | web |
|---|---|---|
| compact | sovereign tools used for hours, pointer and keyboard | opt-in |
| regular | most products | **default** |
| comfortable | occasional, first-time, touch-first, reading-heavy, accessibility-first | opt-in |

- **Range comes from outside.** Posture line (`UX-S11`) and Market line set which levels product may use. Default: `regular` when inside that range, else nearest level that is.

  | posture | levels |
  |---|---|
  | sovereign | compact · regular |
  | transient | regular |
  | occasional | regular · comfortable |

  A novice audience drops compact. Accessibility-first products add comfortable to any posture. Market line can narrow range, never widen it.
- Compact and comfortable are opt-in on web: bundle may carry one, user may ask, or memory may make one **Recommended**. Memory never moves product outside its range.
- Native targets follow platform's density metrics (`platforms/<platform>.md` → Control metrics); this file never overrides them. An HTML preview of native screen is checked against those metrics, not these web numbers (`quality/verify.md` → Rendered comfort).
- Recorded as `settings.density` in DESIGN.md; scanner reads it; no value means `regular`. Change it with `tune · density` (`modes/tune.md` → Scope).
- Intake words: "very spacious", "light but sufficient" → comfortable; "complete but clean" → regular; "compact", "information-dense" → compact.
- Dense is choice, not trend. A trend report of compact tools never raises product's level by itself.

## Principles

1. **Space comes from scale.** Every padding, margin and gap is spacing step. Off-scale is decision to record, not rounding (`off-scale-spacing`).
2. **Inside space is not outside space.** Padding keeps content clear of edge on every side. No side much smaller than its opposite. No zero padding on box that draws background or border (`tight-padding`).
3. **Space shows grouping.** Between groups clearly larger than inside group (`group-gap`, rendered page only). Rules and borders are for structure, not stand-in for space.
4. **Text has room.** Running text keeps size for its level and line height for its script (`small-text`, `tight-leading`). Long reading text takes comfortable leading at every level. A market note can raise either, never lower it. Headings may be tighter than body.
5. **Contrast without glare.** No pure black on pure white (`pure-black-white`). Dark themes lift surfaces by tone, not shadow, and avoid saturated colors on dark surfaces.
6. **Structure may be drawn.** Native separators stay. Authored row dividers only under `borders: structural`. Decorative one-sided rules stay Hard.
7. **Survives user settings.** Readable when user overrides line height, paragraph, letter and word spacing (WCAG 1.4.12), and when text scales.
8. **Targets grow on touch.** Web floor holds everywhere (`UX-F1`). On coarse pointer, controls reach touch size.

## Checks

Scanner ids, waivers, rendered values, probe's on-screen check, tuning: `craft/comfort-scanner.md`. Load it when scanner or probe reports comfort finding, or value is waived.
