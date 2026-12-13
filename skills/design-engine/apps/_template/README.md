# Adding an app type

Contract for a new folder under `apps/`. A type ships only when every file below exists, and the router lists it.

## Files

| file | holds |
|---|---|
| `app.md` | scope and guards (what is *not* this type), Required context, Decisions (option catalogs), Required states, Emphasis |
| `tells.md` | tells added to the generic catalog for this type |
| `kinds.md` (optional) | product kinds as open points: one heading each with Ask, Look up, Watch for, Borrow. Never a layout (`kernel/router.md` → Kind) |
| `<os>.md` per platform | Verified as of + sources · Default and when to deviate · Recent changes · Tokens · Structure · Accessibility settings · Motion (inherit list, relationship → API table, tuning tokens, reduce-motion switch, test) · Icons (set, sizes, selected state, mirroring, license) · Implementation by framework · Verification tools · UX conventions (wayfinding, signifiers, dialog buttons, destructive, undo, settings apply model, shortcuts, feedback) · Tells |

A type with one platform may fold the OS file and its tells into `app.md`, tells under `## Tells` (as `apps/email/app.md` does). The router then loads no `tells.md` for it.

## Wiring

1. Add a row to `kernel/router.md` → App type and targets, with its signals and guards.
2. Add its load list in `kernel/router.md` → Load lists, when it differs from `sketch`. A `kinds.md` adds a row to `kernel/router.md` → Kind.
3. Add its starting range to `_shared/direction/creativity.md` → Start from the surface.
4. Add its platform system to `_shared/references/index.md`, when it has one.
5. Add its framework column to `_shared/multi-target.md` → Frameworks, when frameworks imitate it.
6. Add scanner rules only with eval fixtures and expected counts (`evals/README.md`).

## Placeholders

Known, not supported yet. The router says so in one line, uses the closest type, and lists the gap in Build Notes.

| type | closest | notes for the future file |
|---|---|---|
| watch | mobile | watchOS (SwiftUI, Liquid Glass), Wear OS (Compose for Wear OS, M3 Expressive); glanceable, one task per screen, complications and tiles, crown and rotary input |
| TV | mobile | tvOS (focus engine), Android TV / Google TV (Compose for TV), web TV apps; 10-foot UI, D-pad focus, overscan-safe areas, no touch |
