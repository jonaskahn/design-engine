# Design library

Contents: Load · Reuse · Pilot · Write

How a project's design is reused, confirmed and kept on disk. Two layers:

- **`DESIGN.md`**: the entry point. Holds every token value and the project `settings:` (`templates/design-md.md`), and points to each library file.
- **The library**, default `docs/designs/`: one file per foundation, component and screen. It explains how tokens are applied and never redefines a value. It references tokens: `{colors.primary}`, `button-primary-hover`.

Goal: a later session reads DESIGN.md, opens only what its task needs, and builds on what is recorded instead of working the design out again.

```text
DESIGN.md                      tokens + settings + indexes (root, docs/ or design/)
docs/designs/
├── color-palette.md           roles, sources, contrast, platform mapping
├── typography.md              families, licensing, ramp usage
├── layout.md                  grid, spacing use, breakpoints or size classes, density, shell, page templates
├── elevation.md · shapes.md   optional
├── motion.md                  vocabulary, screen profiles, signature moment
├── iconography.md             set, sizes, level, exceptions, imagery (optional)
├── components/<name>.md       one per component
├── screens/<name>.md          one per screen or page
├── previews/<screen>.html     pilot and design-only previews; screenshots beside them
└── previews/components.html    web: the component sheet, every component in every state (apps/web/component-sheet.md)
```

- The project keeps design docs elsewhere: use that folder, record it in `settings.library`. Never move existing files.
- A foundation with less than ~10 lines of detail stays as prose in DESIGN.md: `Details: inline`. Often elevation, shapes, iconography.
- File names are kebab-case and match the code's component or screen name (`date-picker.md`).
- Templates: `templates/library-files.md`.

## Load

Read only what the task touches.

- **Always:** DESIGN.md (tokens, settings, indexes, ledger).
- **Foundations:** only the slot the task touches. `color-palette.md` to add or adjust a role, `typography.md` for a new text style, `motion.md` whenever the result moves, `layout.md` for a new screen, a responsive change, or any part that touches the shell.
- **One screen:** its file, then the component files it lists.
- **New screen:** match the screen to a page template in `layout.md` → Page templates, or to its closest sibling screen. Then read the Components index, match each part of the screen to an existing component, name the matches before designing. A new template or component only when none fits, with one line why ("no existing component shows a timeline").
- **One component:** its file and the screens under its `Used in`. Those are where a change spreads.
- **Never** the whole library, unless the user asks for a full audit or backfill.

## Reuse

- Library files are locked like DESIGN.md (`core/ask.md` → Lock). Values come from DESIGN.md tokens. Behavior, states and usage from the component file.
- **Shell and templates are reused.** A new screen sits in the existing shell and an existing template. A template shared by two or more screens is written in `layout.md` → Page templates. A one-off stays in its screen's Structure.
- **Reuse before create.** A variant (a new size, an icon-only form) goes into the existing component's file, with a new `components` key when it needs tokens. Not a new component.
- **Code is the truth for what ships; DESIGN.md for token values.** A component file disagrees with its code (a state exists only in code, the path moved): update the file, list the drift in Build Notes. Code uses a value that differs from the token: a token conflict. One question. Unattended: list it as open, leave the parts that use that token unbuilt.
- A screen built from library components inherits their motion rows. Its Motion Map adds only its own moments.
- **The ledger is locked.** Signature, rejected defaults and Conventions hold for every new screen and component. A new exception needs a reason and a source, never a quiet tell. Hand the ledger and the Avoid list to any subagent that builds part of the design.

## Pilot

A new design, or a reshape, is shown as real screens before DESIGN.md and the library are written. The user confirms by seeing, not by reading a token table.

**When:** `sketch` on a new design or pilot pending; reshape that changes the visual system. Never in `tune`, or `continue` on a confirmed library. Skip only when the user says so ("no preview, just the prompt").

**Form:** asked to build → real code in the target stack; the pilot screens become the app's first screens. Design-only → one self-contained HTML preview per screen, saved to `previews/<screen>.html` when writable, else as a file or artifact. A web pilot is shown at phone, tablet, desktop small and desktop large in one preview sheet (`apps/web/responsive.md` → Previews).

### Which screens

One by default: the screen that carries the most decisions (main dashboard view, landing page through its first sections, a mobile app's main list). A second only for a screen of a different task mode that tests the system differently (an operating table plus an onboarding moment). Never more than two. Multi-target: `platforms/multi-target.md` → Library.

**Two picked bundles:** the same screen once per bundle, each with its own reference, palette and type. The confirmation pick locks one, or a mix (`direction/direction.md` → Lock).

**The pilot shows:**
- real structure, platform chrome, navigation, with the components the direction calls for;
- the signature in the first viewport;
- the locked palette and type; both themes when both ship;
- at least one non-default state per data region (empty, loading or error), and the closure state when the screen ends a flow;
- the key motion moment when its level is 2 or higher;
- draft copy where none was given, labeled placeholders for missing facts and assets.

**The pilot response** (instead of the full handoff):
1. the pilot: files written, screenshots when tools allow (light and dark; web at every width of the preview sheet, native compact and expanded);
2. a 3–5 line direction summary with origin tags, then the brief;
3. the gate's score line, with agent findings fixed and still open;
4. the icon plan: level, derived slots, exceptions; already-approved ones in one line;
5. one confirmation question that says what confirming does and covers the icon plan: "Confirm this direction, icon level and exceptions? Confirming writes DESIGN.md and `docs/designs/` (5 foundations, 6 components, 1 screen)." Options: confirm (**Recommended** unless a check failed) · adjust (type what to change, icon rows by number) · a different direction.

- **Adjust:** revise and ask again. A color change is an explicit instruction: update the locked palette, tag `[user]`.
- **Different direction:** back to the pick (`direction/direction.md` → Returning here), with the decisions that still stand. The rejected bundle is never offered again.
- **Confirm:** write the library (Write), build the component sheet on a web target (`apps/web/component-sheet.md`), save store entries (`library/user-store.md` → Write), give the handoff, continue the build when asked.
- **Unattended:** no pilot while intent is open (icon level alone: `craft/icons.md` → Plan). Deliver the open decisions, stop. Everything settled: build the pilot, write only the pilot and a `draft` DESIGN.md, stop at the confirmation question.

Before confirmation the only writes are direction and palette previews (`previews/`), the pilot's own files and, when writable, a `draft` DESIGN.md holding the direction's tokens so a later session can resume. No library file before the user confirms.

## Write

| moment | write |
|---|---|
| pilot built | DESIGN.md with `status: draft` only: ledger holds the brief, Overview names the picked bundle. Two bundles: the draft names both and holds no tokens; each pilot's files hold its values |
| pilot confirmed | DESIGN.md (`status: confirmed <date>`, full `settings:`), every foundation with content, one file per component in the pilot, one per pilot screen, the remaining screens of the experience as `planned` index rows (no file yet); web: the component sheet `previews/components.html` |
| first write into a code-only design (backfill) | DESIGN.md from the locked inventory with `file:line` sources, the foundations, and only the components and screens this run touches. Everything else in code: index rows marked `code only`, no file |
| build or fix on a confirmed library | files of every component and screen built or touched; new component files; new token keys marked `# added`; index rows updated; the sheet's sections for every component touched, or the whole sheet when tokens or settings changed |
| design-only run on a confirmed library | nothing on disk; the DESIGN.md block and changed files go in the response, with one line offering to save |

Writing is part of a build or fix: no extra question. No writable files (a chat with no project): the handoff carries the DESIGN.md block; library files go in the response only when asked.

### Status values

- DESIGN.md `settings.status`: `draft` · `confirmed <date>`
- screens: `planned` (index row, no file yet) · `designed` (preview only) · `built` · `verified` · `code only`
- components: `designed` · `built` · `verified` · `code only` · `removed`
- `verified` = passed `craft/components.md` or `quality/verify.md` on the date recorded in the file.
- `code only` = in code, no library file yet (index row only, backfill).
- `removed` = gone from code; the index row stays, and the file stays until the user asks to delete it.

### Sync rules

- DESIGN.md is the only place token values live. A library file never holds a raw token value. It references the token (`{colors.primary}`, `{typography.body}`, `{rounded.md}`, a component key such as `button-primary-hover`, motion tokens by their names in DESIGN.md's `## Motion` table), so a DESIGN.md change reaches everywhere. One exception: the color role table may show hex values beside each token reference so contrast can be checked. DESIGN.md stays the source, and a mismatch is a sync error.
- A decision still open is `TBD`. Never invent a value, a hex or a typeface to fill it. In DESIGN.md, `TBD` goes in prose and the key stays out of the YAML.
- Every component and screen file records its `source` path, or `none` while still a preview.
- A screen's `template:` names a template in `layout.md` → Page templates, or `none`.
- Indexes and files on disk match. A row without a file only as `planned` or `code only`. A file without a row is an error.
- A component removed from code: mark it `removed` in the index. Delete its file only when the user asks.
- The component sheet follows DESIGN.md and the component files, never the other way: a look changed only on the sheet is drift (`apps/web/component-sheet.md` → Keep in step).
- Library changes are listed in the handoff and checked in `quality/verify.md` → Library sync.
