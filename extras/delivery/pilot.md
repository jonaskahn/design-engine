# Pilot

A new design or reshape is shown as real screens before DESIGN.md and the library (`extras/delivery/library.md`) are written. The user confirms by seeing, not by reading tokens.

**When:** `sketch` on a new design or pilot pending; reshape that changes the visual system. Never in `tune`, or `continue` on a confirmed library. Skip only when the user says so ("no preview", "skip the pilot"). "Just the prompt" alone is design-only, with a pilot.

**Form:** asked to build: real code in the target stack; pilot screens become the app's first screens. Design-only: one self-contained HTML preview per screen, saved to `previews/<screen>.html` when writable, else as a file or artifact. Web: one preview sheet of all widths (`platforms/web/responsive.md` → Previews).

## Which screens

One by default: the screen carrying the most decisions (main dashboard view, landing page through its first sections, mobile app's main list). A second only for a task mode that tests the system differently (operating table plus onboarding moment). Never more than two. Multi-target: `platforms/multi-target.md` → Library.

**Two picked bundles:** same screen once per bundle, each with its own reference, palette and type. Confirmation locks one, or a mix (`direction/pick.md` → Lock).

## Shows

- real structure, platform chrome, navigation, components the direction calls for;
- signature in the first viewport;
- locked palette and type; both themes when both ship;
- per data region at least one non-default state (empty, loading or error); closure state when the screen ends a flow;
- key motion moment at level 2 or higher;
- draft copy where none was given; labeled placeholders for missing facts and assets.

## Response

Instead of the full handoff:
1. pilot: files written; screenshots when tools allow (light and dark; web every preview-sheet width; native compact and expanded);
2. 3–5 line direction summary with origin tags, then the brief;
3. gate score line; agent findings fixed and still open;
4. icon plan: level, derived slots, exceptions; already-approved ones in one line;
5. one confirmation question that says what confirming does and covers the icon plan: "Confirm this direction, icon level and exceptions? Confirming writes DESIGN.md and `docs/designs/` (5 foundations, 6 components, 1 screen)." Options: confirm (**Recommended** unless a check failed) · adjust (type what to change, icon rows by number) · a different direction.

- **Adjust:** revise, ask again. A color change is an explicit instruction: update the locked palette, tag `[user]`.
- **Different direction:** back to the pick (`direction/pick.md` → Returning here), keeping settled decisions. Never offer the rejected bundle again.
- **Confirm:** write the library (`extras/delivery/library.md` → Write); web target: build the component sheet (`extras/elements/component-sheet.md`); save store entries (`extras/delivery/user-store.md` → Write); give the handoff; continue the build when asked.
- **Unattended** (`rules/base.md` → Unattended): no pilot while intent is open; deliver the open decisions, stop. All settled: build the pilot, write only it and a `draft` DESIGN.md (over a confirmed one: `previews/direction.md`), stop at the confirmation question.

Before confirmation, write only: direction and palette previews (`previews/`), the pilot's own files, and a `draft` DESIGN.md with the direction's tokens when the project is writable. A confirmed DESIGN.md is never overwritten: `modes/reshape.md` → Pilot and library. A later session resumes from the draft or `previews/direction.md`. No library file before the user confirms.
