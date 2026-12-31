# Adding an app type

Maintainer contract for a new app type. A type ships only when every file below exists and `SKILL.md` routes it. Paths are from the skill root of the full edition: `extras/` sits at the repo root, everything else in `skills/design-engine/`.

A type can ship in the full edition only, as email does: its files sit in `extras/`, `extras/index.md` → Targets routes it, its own file says which core steps change, and `SKILL.md` names it as an extra.

## Files

| file | holds |
|---|---|
| `products/<type>-app.md` | scope and guards (what is *not* this type), Required context, Decisions (option catalogs), Required states, Emphasis |
| `checks/app-tells.md` | a `## <Type>` section: tells added to the generic catalog for this type |
| `platforms/duties/<type>.md` | the duties every app of this type keeps, whatever its look; listed in `platforms/duties/all.md` |
| `products/kinds/<type>.md` (optional) | product kinds as open points: one heading each with Ask, Look up, Watch for, Borrow. Never a layout (`products/index.md` → Kind) |
| `platforms/<os>/look.md` per platform | the OS profile and default look: Verified as of + sources · Default and when to deviate · Structure · Accessibility settings · Motion (inherit list, tuning tokens) · Icons (set, sizes, selected state, mirroring, license) · UX conventions (wayfinding, signifiers, dialog buttons, destructive, undo, settings apply model, shortcuts, feedback) · Control metrics (the one home of its numbers, mirrored in the tokens file) · Tells |
| `extras/platforms/<os>/build.md`, `changes.md`, `parts.md` beside it, per platform, when there is something to hold | native code (relationship → API table, reduce-motion switch, implementation by framework, verification tools) · release notes · less common parts |
| `extras/platforms/<os>/tokens.json` per platform | the Control metrics numbers, only when the probe reads them; else only colors that a preview needs |
| `platforms/<os>/frame.md` per platform (when previews draw a frame) | preview metrics and the device or window frame, loaded only for previews |

A type can also live in one file: `products/hosted-app.md`, `products/game.md`, `products/terminal-app.md` and `platforms/tv/look.md` hold scope, structure, states, `## Duties`, `## Preview` and `## Loads`, which says what stands in for the profile, the surface and the check. Name it in `SKILL.md` → App type and targets, add its row to `OWN` in `tests/routes.test.mjs` with a job and a limit, and its key sections to `tests/rules.mjs`. That keeps core small, and costs other jobs nothing.

A type with one platform may fold its tells into `products/<type>-app.md` or its platform file under `## Tells` (as `extras/platforms/email/look.md` does). The load batches then skip `checks/app-tells.md` for it.

## Wiring

1. Add an item to `SKILL.md` → App type and targets, with its signals and guards.
2. Add its batches to `SKILL.md` → Load batches (stage 1) and the mode files → Load (later stages), when they differ from `sketch`. A new kind also goes in the table of `products/index.md` → Kind, with the same name as its heading; a test compares them. Always add `platforms/duties/<type>.md` to the Check bullet.
3. Add its starting range to `direction/brief.md` → Start from the surface.
4. Add its platform system to `extras/references/index.md`, when it has one.
5. Add its framework column to `extras/platforms/frameworks.md` → Frameworks, when frameworks imitate it.
6. Add scanner rules only with eval fixtures and expected counts (`evals/README.md`).
7. Take it out of the examples in `products/index.md` → Other targets. Until then, `products/unknown-device.md` serves it.
8. Give each extras file its row in `extras/index.md`; keep core inside its limits (`docs/maintaining.md` → Editions).
9. Run `bash scripts/test.sh`: `tests/skill-refs.test.mjs` checks every path, anchor and batch entry.
