# Taste numbers — where each one comes from

Maintainer notes for the tables at the top of `skills/design-engine/scripts/slop-scan.mjs`. Read on 2026-12-22. Three labels:

- **official:** a platform owner or a standard says it.
- **research:** a named usability study or research group says it.
- **opinion:** this skill's own choice, tuned by its evals. Nothing backs the exact value, so a reviewer never calls it a standard.

| table | value | label | source |
|---|---|---|---|
| `TARGET` | web 24, iOS 44, Android 48 | official | WCAG 2.5.8 (AA); Apple HIG Accessibility; Android accessibility guide |
| `TARGET` | macOS 20 | official | Apple HIG Accessibility, macOS row: 20 × 20 pt minimum |
| `TARGET` | Windows, GNOME, KDE 24 | official | none publishes a pointer minimum; WCAG 2.5.8 (AA) is used |
| `TARGET` | coarse 44 | official | WCAG 2.5.5, level AAA: stricter than the law asks |
| `MEASURE` | `maxCh` 80 | official | WCAG 1.4.8, level AAA, so advice; the same rule says 40 for Chinese, Japanese and Korean |
| `MEASURE` | `maxChBy` Android 75 | official | Android core app quality: lines of 45 to 75 characters |
| `MEASURE` | `maxChBy` KDE 85 | official | KDE HIG, Text and labels: up to 85 for text of several sentences |
| `MEASURE` | `minCh` 40, `maxPx`, `blockWords` | opinion | |
| `COMFORT` | leading 1.5 (comfortable) | official | WCAG 1.4.8, level AAA, so advice |
| `COMFORT` | leading 1.42 (regular) and 1.35 (compact) | opinion | below the WCAG advice; 1.42 lets the web ramp's own 14/20 and 18/26 pass (`platforms/web/look.md`); long reading text takes the comfortable leading (`rules/comfort.md` → Principles) |
| `COMFORT` | body and minimum size, padding, group ratio | opinion | |
| `MOTION` | `timing.phone` 100 to 400 | research | NN/g: most motion fits 100 to 400 ms, 400 only for big moves |
| `MOTION` | `timing.desktop` 80 to 300 | opinion | the upper end matches NN/g's 200 to 300 ms for a dialog |
| `MOTION` | `press` 100, `fullScreen` 500 | research | NN/g: feedback about 100 ms; at 500 ms motion starts to drag |
| `MOTION` | `exitFaster` | opinion | NN/g says exits may be shorter, without this share |
| `MOTION` | the rest | opinion | |
| `ICONS`, `SCRIPT`, `TEXT` | all | opinion | |
| `DRIFT`, `CONSIST` | all | opinion | tolerances of the checks, not design advice |
| `LEAD`, `LAYER` | all | opinion | starting values from one HR page and 13 older designs, `headline` from nine web pages (the steps that looked right were 1.2 to 1.6); a reason to look, never a standard |
| `UX-H6` | 0.1 s, 1 s, 10 s | research | NN/g, the three response limits, 1993, updated 2014 |

## Sources

- WCAG 2.2 [1.4.8 Visual presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html), [2.5.8 Target size (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [2.5.5 Target size (enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
- Android [Core app quality](https://developer.android.com/docs/quality-guidelines/core-app-quality)
- KDE HIG [Text and labels](https://develop.kde.org/hig/text_and_labels/)
- NN/g [Response times: the three important limits](https://www.nngroup.com/articles/response-times-3-important-limits/), [Duration and motion characteristics](https://www.nngroup.com/articles/animation-duration/)

## Open items

- iOS bar, switch and slider heights: Apple publishes none in text. Measure them in Simulator on a Mac.
- `SCRIPT` leading per market: no source re-checked.
