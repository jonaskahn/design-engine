# Mode: continue

"Continue", "next screen", "pick up where we left off", and "add the X screen" all start with `design-library.md` §1. Then:

- **new design** → `sketch` from Step 0; **code-only** → `tune` with backfill for the requested screen;
- **pilot pending** → resume `sketch` at `design-library.md` §4 with the recorded direction, or step 5 if no direction was picked;
- a named screen → its row in the Screens index. `planned` means design it and, if requested, build it as `tune` scoped to that screen; when what it holds is unclear, offer feature options first (`SKILL.md` → Questions). `designed`, `built` or `verified` means finish or change it as `tune`.
- no screen named → offer the `planned` screens from the index as options in one question, marking as **Recommended** the one the others depend on (or the next in the primary flow); unattended, deliver that question and stop;
- the request names nothing in the index → treat it as a new screen inside the confirmed design (`tune`, `design-library.md` §2 "New screen").

On a confirmed library follow [tune](tune.md), reusing its tokens, icon level and component slots. Ask only for out-of-level icon exceptions in the scope question. No direction pick or pilot. Apply the intent overflow rule in `SKILL.md` → Questions.
