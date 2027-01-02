# Component page: keep in step

Both forms, HTML sheet and native page. Loaded with `extras/elements/component-page.md` only outside the pilot: backfill, `tune`, `continue` or build on a library with a page, `review`, a user's ask, unattended runs.

## When

| moment | page |
|---|---|
| backfill: first write into a code-only design | from the locked inventory, only if asked |
| `tune` on a library with a page | touched sections; `tune · color`, `tune · density`, `tune · icons`, token changes: all (Keep in step) |
| `continue`, build | a section per new component, when built |
| `review` | `modes/review.md` → 1. Inputs |
| user asks ("show me all the components", "make a style sheet") | ask the form (`extras/elements/component-page.md` → Native or HTML); from the confirmed library, or from the code when there is none. On a `draft` one, say the look is not locked, offer the pilot first |
| unattended | only on a confirmed library, never a draft |

## Keep in step

Library file: `extras/delivery/library.md` → Sync rules.

- HTML: DESIGN.md tokens or `settings` change: regenerate the token block, re-render, run `extras/elements/component-sheet.md` → Checks.
- Native: tokens change in the app's theme, and the page shows them. Open it, run `extras/elements/component-page.md` → Checks.
- From HTML to native, only when the user asks: build the native page, compare both, then delete the old file with their yes. Never keep two.
- A component file gains a variant or state: update its section the same run.
- Components index adds one: add a section; removes one: move it to **Not on this sheet** with `removed`.
- HTML: the header's `Generated from DESIGN.md <status>` line carries the sync date. Native: DESIGN.md's `Component page:` line does.
