# Mode: tune

Change, fix, restyle or add one component, section or screen inside something that exists. Goal: a change that looks like it was always there. Not an overhaul.

## Scope

- Name the target, the problem or goal, and the boundary (what must not change).
- Boundary unclear and the change can spread (a shared button, a global token): one question, safest boundary **Recommended**. Fold it into the routing question when there is one.
- The part's content unclear (what a new screen holds, which features a component carries): 2–4 options first (`kernel/questions.md` → Options).
- Inherit the icon level and component slots. Only placements outside the level go into the scope question.

Scoped tunes:

| scope | runs | then |
|---|---|---|
| `tune · color` | `_shared/direction/palette.md` → Change | nothing else moves |
| `tune · density` | same flow as color, scoped to density: tokens first, then only components whose spacing or type uses them | `settings.density` in DESIGN.md (`_shared/craft/comfort.md` → Levels) |
| `tune · motion` | harvest existing motion, then `_shared/motion.md` | the part's Motion Map rows |
| `tune · icons` | only the requested set, level or exceptions, and the slots they touch | persist in DESIGN.md settings and component files |
| `tune · market` | `_shared/markets/index.md` → Choose with the new pick or rejection, then the market note; list what changes (formats, script, color meanings, legal floor, density range) and the cost once | `settings.market`; only the parts the change touches |

## Harvest and lock

1. Start from the library (`_shared/library/library.md` → Load): DESIGN.md with its ledger, the target's own file, the files under its `Used in` or Components. A new screen matches its parts against the Components index first.
2. Run `kernel/detect.md` → Look for what the library leaves open, scoped to what the target touches: its tokens, the components it uses or sits next to, the platform conventions the code follows. Native: read the platform resource files too.
3. Everything found is locked: palette, icon set (`settings.icon-set`, or the set the code imports), and motion (durations, easings, springs, native transitions in use). New motion for the part matches them. The market is carried, not locked: it changes only through `tune · market`.

The codebase breaks its own system (three button radii, raw hex beside tokens)? Don't silently fix the rest.

- A Hard tell or Hard UX rule broken inside the scope: offer the fix as part of the change, **Recommended**.
- A floor failure inside the scope: fix it as part of the change, one line saying so.
- Anything outside the scope: Build Notes, as optional follow-ups.
- Use the locked majority for your change.

## Decide only what is open

Ask only what the existing design can't answer: a component type with no precedent, a state the system never defined. Offer the profile's native pattern as **Recommended**. From the surface or app file read only the Required states that apply to the part.

## Handoff and build

- Handoff: `_shared/handoff.md` → Tune handoff. The prompt covers only the part, names the files and components to reuse, and states what must not change.
- Build: change only what the scope covers. Reuse components and tokens. Add a token only when none fits, and record it.
- Update the library (`_shared/library/library.md` → Write): the target's file, every component touched, a file per new component, the index rows. Code-only design: this is the backfill.
- Verify: `_shared/craft/components.md` on every component touched, including states the change needs (a loading state on a button made async). Then `_shared/quality/verify.md` on the containing screen, the gate's scan on the changed files, and the review agents the change triggers (`_shared/quality/review-agents.md` → When). Compare before and after screenshots: nothing outside the scope moved.

## Breaking on purpose

The user wants the part to break from the system (a promo banner, an experiment): do it. Say once that it now diverges, and where.
