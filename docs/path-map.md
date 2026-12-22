# Path map: 3.1.x to 3.2.0

Paths from `skills/design-engine/`. Use it to fix links in old notes, `DESIGN.md` files and forks.

## Folders

| 3.1.x | 3.2.0 |
| --- | --- |
| `kernel/` | `core/` |
| `_shared/craft/`, `_shared/motion.md`, `_shared/icons.md` | `craft/` |
| `_shared/direction/` | `direction/` |
| `_shared/references/` | `references/` |
| `_shared/markets/` | `markets/` |
| `_shared/variants/` | `variants/` |
| `_shared/quality/` | `quality/` |
| `_shared/library/`, `_shared/handoff.md` | `library/` |
| `_shared/multi-target.md` | `platforms/multi-target.md` |
| `design/<os>.md` + `apps/<kind>/<os>.md` | `platforms/<os>.md` (+ `.tokens.json`, `.preview.md`) |

## Files merged or moved

| 3.1.x | 3.2.0 |
| --- | --- |
| `kernel/router.md` | `SKILL.md` (routes, load batches) |
| `kernel/questions.md`, `kernel/detect.md` | `core/ask.md` |
| `modes/continue.md` | `SKILL.md` → Continue; `modes/tune.md` → Next screen |
| `apps/web/tells.md`, `apps/mobile/tells.md`, `apps/desktop/tells.md` | `apps/tells.md` |
| `apps/_template/README.md` | `apps/placeholders.md`; repo `docs/adding-an-app-type.md` |
| `design/README.md` | `platforms/multi-target.md` → What each look keeps; repo `docs/platform-defaults.md` |
| `_shared/markets/index.md` | `markets/index.md` (load list) + `markets/details.md` |
| `_shared/quality/review-agents.md` | `quality/review/page.md` |
| `json metrics` block in `design/<os>.md` | `platforms/<os>.tokens.json` |

## New

`core/research.md` · `core/build.md` · `core/look.md` · `core/detect.md` · `platforms/web.md` · `platforms/email.md` · `platforms/frameworks.md` · `craft/comfort-scanner.md` · `quality/review/component.md` · `quality/review/prompts/` · `references/styles.md` · `references/entry-format.md` · `scripts/probe/units.mjs`

Case files that load only in their case are listed in `CHANGELOG.md` → 3.2.0 → Lazy files.
