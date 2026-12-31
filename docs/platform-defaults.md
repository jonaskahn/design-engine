# Platform defaults: maintainer notes

How to keep `skills/design-engine/platforms/` true. Agents never read this file; it is not installed with the skill. Paths are from the skill root of the full edition.

## Files per platform

| file | holds | read by |
|---|---|---|
| `platforms/<os>/look.md` | rules, foundations, control metrics, structure, conventions | agents |
| `extras/platforms/<os>/tokens.json` | iOS and Android: the look's numbers as W3C design tokens (DTCG 2025.10). macOS, Windows, GNOME, KDE: only what a preview needs and the look file doesn't list (colors, macOS tracking). Qt: none | the probe (iOS, Android), agents while drawing a preview |
| `platforms/<os>/frame.md` | device or window frame for previews | agents, only when drawing or checking a preview |
| `extras/platforms/<os>/parts.md`, `build.md`, `changes.md`, and `extras/platforms/qt/styles.md` | less common parts, native code, release notes, non-native Qt styles | agents, each only in its case (`extras/index.md` → Cases) |
| `platforms/duties/*.md` | the duties that hold under every look, floors with their numbers | agents, and the isolated contract reviewer |
| `platforms/web/look.md`, `extras/platforms/email/look.md` | the default look where there is no OS look | agents |
| `docs/sources/<os>.md` | source list and open items | maintainers |

A look number has one home: the platform file that lists the part, with its tokens file on iOS and Android. A duty number has one home: `platforms/duties/*.md`. Other skill files cite `path → Heading`.

## Token format

- Root `$extensions["design-engine"]`: `platform`, `unit` (pt, dp, epx or px), `verified` (date), `probe` (true when the probe reads the file), `defaultStatus` (`verified`).
- A token or group may carry `status` (`secondary` or `unverified`) and a group may carry `source`.
- Platform units other than px use `$type: number`; the unit is the root `unit`. Colors use the DTCG color object with `hex`. Durations use `{ value, unit: "ms" }`.
- A width and height pair is a group with `width` and `height` and `pair: ["width", "height"]`. A keyword value (capsule, full) has `keyword` in its extension.
- `extras/scripts/probe/lib.mjs` → `platformMetrics` turns the `part` group into the plain object the invariants read. Add a `part` group to another platform only after its numbers are re-checked, and set `probe: true`.

## Keeping these files true

- Change a number only with a source of the level the row claims. Write the source in the row, and the link in `docs/sources/<os>.md`.
- Change the table and the tokens together, and the contract row when the number is a duty.
- Bump **Verified as of** in the `.md` and `verified` in the tokens when you re-check, and the next-check date.
- Keep rules short and testable. A rule that only repeats a number belongs in the table.
- Run `bash scripts/test.sh`; `evals/probe/check.mjs` reads the iOS and Android tokens.
