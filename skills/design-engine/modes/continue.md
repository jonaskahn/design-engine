# Mode: continue

"Continue", "next screen", "pick up where we left off", "add the X screen". Starts from the detect state (`kernel/detect.md` → State).

| state or request | route |
|---|---|
| new design | `sketch` from the start |
| code-only design | `tune` for the requested screen, with backfill |
| pilot pending, direction picked | `sketch` at the pilot step, with the recorded direction |
| pilot pending, no direction picked | `sketch` at the direction pick |
| named screen, `planned` in the Screens index | design it, build it when asked, as `tune` scoped to that screen. Unclear content: feature options first |
| named screen, `designed`, `built` or `verified` | `tune` to finish or change it |
| no screen named | offer the `planned` screens as options in one question. **Recommended:** the one the others depend on, or the next in the primary flow. Unattended: deliver the question, stop |
| a screen not in the index | a new screen inside the confirmed design: `tune`, `_shared/library/library.md` → Load → New screen |

On a confirmed library: follow `modes/tune.md`. Reuse its tokens, icon level and component slots. Ask only for out-of-level icon exceptions, in the scope question. No direction pick, no pilot.
