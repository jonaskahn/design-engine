# Mode: tune

Change, fix, restyle or add one component, section or screen inside something that exists. Goal: a change that looks like it was always there. Not an overhaul.

## Scope

- Name the target, the problem or goal, and the boundary (what must not change).
- Name the slot: the page template and region the part goes into. A new screen: New screen, below.
- Name the layout boundary: the shell, the neighbours in the same row, grid or stack, and the primary action in the first viewport. None of them moves.
- Boundary unclear and the change can spread (a shared button, a global token, the shell): one question, safest boundary **Recommended**. Fold it into the routing question when there is one.
- A part that adds to the shell (a navigation destination, a global banner, a sticky bar, a new shell region) spreads like a global token. Check the shell's capacity first (`elements/components.md` → Per component, `top-bar` row). Over capacity: the platform's overflow pattern is **Recommended**.
- The part's content unclear (what a new screen holds, which features a component carries): 2–4 options first (`intake/request.md` → Options).
- **From a `review`:** the scope is the findings the user picked. "Fix them" means every P0 and P1 plus the report's three changes. Base layer first, one screen at a time. The handoff marks each one closed or open, with evidence.
- Inherit the icon level and component slots. Only placements outside the level go into the scope question.

Scoped tunes:

| scope | runs | then |
|---|---|---|
| `tune · color` | `direction/palette.md` → Change | nothing else moves |
| `tune · density` | `direction/palette-change.md` → Change, scoped to density: tokens first, then only components whose spacing or type uses them | `settings.density` in DESIGN.md (`rules/comfort.md` → Levels) |
| `tune · motion` | harvest existing motion, then `elements/motion.md` | the part's Motion Map rows |
| `tune · icons` | only the requested set, level or exceptions, and the slots they touch | persist in DESIGN.md settings and component files |
| `tune · market` | `intake/market.md` → Choose with the new pick or rejection, then the market note; list what changes (formats, script, color meanings, legal floor, density range) and the cost once | `settings.market`; only the parts the change touches |

## Harvest and lock

1. Start from the library (`extras/delivery/library.md` → Load): DESIGN.md with its ledger, the target's own file, the files under its `Used in` or Components. A new screen matches a page template first, then its parts against the Components index.
2. Run `intake/request.md` → Detect for what the library leaves open, scoped to what the target touches: its tokens, the shell and page template it sits in, the components it uses or sits next to, the platform conventions the code follows. Native: read the platform resource files too.
3. Everything found is locked: palette, layout (shell, containers, breakpoints, the template in use), icon set (`settings.icon-set`, or the set the code imports), and motion (durations, easings, springs, native transitions in use). New motion for the part matches them. The market is carried, not locked: it changes only through `tune · market`. Code-only design: the backfill records the market that product signals show, as `detected`, with no question unless the part is bound to a market (`intake/request.md` → Turns).

The codebase breaks its own system (three button radii, raw hex beside tokens)? Never fix the rest silently.

- A Hard tell or Hard UX rule broken inside the scope: offer the fix as part of the change, **Recommended**.
- A floor failure inside the scope: fix it as part of the change, one line saying so.
- Anything outside the scope: Build Notes, as optional follow-ups.
- Use the locked majority for your change.

## Fix the source first

Fix a wrong-looking part (no side padding, a lost background, a misplaced button) where the wrong value comes from, never with one more rule on top.

1. **Base layer first.** Before any change, find what sets the value on screen: resets and global rules, then inline `style`, then the component. The scanner's `cascade-floor` and the probe's `cascade` finding name the rule that won. A reset that beats components is fixed in the reset (scope it with `:where()` or drop the property), even outside the scope. Nothing outside the boundary changes on screen: fix it, one line saying so. Something does: ask once first (Scope), fixing the reset **Recommended**.
2. **Override budget:** `rules/build.md` → Screen is the truth. Over it: stop and fix the base layer.
3. **Check on screen.** Run the probe on the part in every state it has (`extras/checks/verify.md` → Probe). No browser: say **Not checked on screen**, never "fixed".

## New screen

A screen the product doesn't have yet. A `planned` screen already in code is not new: keep its content, flow and entry, and restyle it with the new tokens and components.

1. **Template.** Match the screen to a page template (`extras/delivery/library.md` → Load → New screen). **Recommended:** the template of the closest sibling screen in the same navigation section. No template recorded: that sibling's code is the template. A new template only when none fits, with one line why. Never a new shell.
2. **Entry.** How the user arrives and leaves: navigation destination, link, deep link, back path. A new destination is a shell change (Scope).
3. **Content.** Unclear: 2–4 options first (`intake/request.md` → Options).
4. **States:** the Required states of the surface or `products/<type>-app.md`, the Watch for of the surface or kind, and the duties of its app type (`platforms/duties/all.md`): coming back to the same place, waiting, permissions, offline.

The screen file records `template:` and its Entry line.

## Next screen

A resumed run ("next screen", "continue") routes here from `SKILL.md → Continue`.

- No screen named: offer the `planned` screens of the Screens index as options in one question (`intake/request.md` → Options). **Recommended:** the one the others depend on, or the next in the primary flow. Unattended: deliver the question, stop.
- The picked screen runs as New screen, above.
- On a confirmed library: reuse its tokens, icon level and component slots. Ask only for out-of-level icon exceptions, in the scope question. No direction pick, no pilot.

## Decide only what is open

Ask only what the existing design can't answer: a component type with no precedent, a state the system never defined. Offer the profile's native pattern as **Recommended**. From the surface, kind or app file, use only the Required states and Watch for lines that apply to the part.

## Baseline

Before any edit, capture the containing screen and every screen in the touched components' `Used in`. Widths and themes: `extras/checks/verify.md` → Visual. Web: measure their regions too (`extras/checks/verify.md` → Layout drift). A new screen: baseline its sibling screen. Captures go in a temp folder, never the library, and are deleted after Verify.

## Handoff and build

- Handoff: `delivery/handoff.md` → Tune handoff. The prompt covers only the part. It names the files and components to reuse, and the slot. It says what must not change: the shell, the template, the neighbours.
- Design-only preview: render the part or screen inside the product's shell (`layout.md` → Shell, or a capture of the sibling screen as the frame). Never an invented navigation. A native screen sits in its named device frame (`platforms/device-frames.md`).
- Build: change only what the scope covers. Reuse components and tokens. Add a token only when none fits, and record it.
- Update the library (`extras/delivery/library.md` → Write): the target's file, every component touched, a file per new component, the index rows. Code-only design: this is the backfill.
- Component sheet, when the library has one (`extras/elements/component-sheet.md` → Keep in step): the sections of the components touched; `tune · color`, `tune · density`, `tune · icons` and any token change re-render the whole sheet. Run `extras/scripts/sheet-check.mjs` on it.
- Verify, in order:
  1. `elements/components.md` on every component touched, including states the change needs (a loading state on a button made async).
  2. `extras/checks/verify.md` on the containing screen. Its Probe and Gate cover the changed files, the touched parts in every state, and units that read a changed token. Reviewers: `extras/checks/review/page.md` → When.
  3. Compare with the Baseline (`extras/checks/verify.md` → Layout drift): nothing outside the boundary moved.

## Breaking on purpose

The user wants the part to break from the system (a promo banner, an experiment): do it. Say once where it now diverges.
