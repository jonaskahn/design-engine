# Component sheet: keep in step

Loaded with `extras/elements/component-sheet.md` only outside the pilot: backfill, `tune`, `continue` or build on a library with a sheet, `review`, a user's ask, unattended runs.

## When

| moment | sheet |
|---|---|
| backfill: first write into a code-only design | from the locked inventory, only if asked or the run builds over one new component |
| `tune` on a library with a sheet | touched sections; `tune · color`, `tune · density`, `tune · icons`, token changes: all (Keep in step) |
| `continue`, build | a section per new component, when built |
| `review` | `modes/review.md` → 1. Inputs |
| user asks ("show me all the components", "make a style sheet") | from the confirmed library; on a `draft` one, say the look is not locked, offer the pilot first |
| unattended | only on a confirmed library, never a draft |

## Keep in step

Library file: `extras/delivery/library.md` → Sync rules.

- DESIGN.md tokens or `settings` change: regenerate the token block, re-render, run `extras/elements/component-sheet.md` → Checks.
- A component file gains a variant or state: update its section the same run.
- Components index adds one: add a section; removes one: move it to **Not on this sheet** with `removed`.
- The header's `Generated from DESIGN.md <status>` line carries the sync date.
