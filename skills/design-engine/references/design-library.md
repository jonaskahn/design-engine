# Design Library

The single source for how a project's design is detected, reused, confirmed, and kept on disk. A design lives in two layers:

- **`DESIGN.md`**: the entry point. It holds every token value (Google Labs spec, `design-md-template.md`) and points to each library file by its exact path.
- **The library**, by default `docs/designs/`: one file per foundation, component, and screen. It explains how the tokens are applied and never redefines a token value. Instead it references tokens (`{colors.primary}`, `button-primary-hover`).

The goal is reuse. A later session reads DESIGN.md, opens only the files its task needs, and builds on what is recorded instead of working the design out again from code.

## Layout

```text
DESIGN.md                      tokens + index (root, docs/, or design/)
docs/designs/
├── color-palette.md           Colors: roles, sources, contrast, platform mapping
├── typography.md              Typography: families, licensing, ramp usage
├── layout.md                  Layout: grid, spacing use, breakpoints / size classes, density
├── elevation.md               Elevation & Depth (optional, see below)
├── shapes.md                  Shapes (optional, see below)
├── motion.md                  Motion: vocabulary, per-screen profiles, signature moment
├── iconography.md             icon set, sizes, the confirmed Icon Plan, imagery (optional)
├── components/<name>.md       one per component
├── screens/<name>.md          one per screen or page
└── previews/<screen>.html     pilot and design-only previews; screenshots beside them
```

- When the project already keeps design docs elsewhere, use that folder and record it on DESIGN.md's `Library:` line. Never move existing files.
- A foundation with less than ~10 lines of detail stays as prose in DESIGN.md and gets no file. Its pointer reads `Details: inline`. Elevation, shapes, and iconography are often like this.
- File names are kebab-case and match the component or screen name used in code where one exists (`date-picker.md`, `order-detail.md`).
- Templates for every file are in `library-templates.md`.

## 1. Detect (every run, before routing)

Run this at the start of `build-new`, `fix-part`, `continue`, and `clone` when a project is in reach. Read only design-bearing files and never open secrets.

1. **DESIGN.md:** look at the repo root, then `docs/`, then `design/`. Read its front matter, its `Library:` line, its Components index, and its Screens index.
2. **Library:** check the path on the `Library:` line, else `docs/designs/`. List the files; do not read them all (§2).
3. **Code:** run `existing-design.md` discovery for whatever DESIGN.md and the library leave open, plus the components and screens in code that the index does not list.
4. **Pilot leftovers:** files in `previews/`, or a DESIGN.md whose status is `draft`, mean a new design whose pilot was never confirmed. Resume at the pilot (§4).

Report the result in a short inventory before anything else. This is a statement, not a question:

```text
Design library — docs/designs/ · confirmed 2026-11-02
Language: in the spirit of Linear · theme: light + dark · targets: web · market: de-DE · icons: Phosphor regular
Foundations: palette ✓ · type ✓ · layout ✓ · motion ✓ · shapes inline
Components (12): button ✓ · text-field ✓ · data-table ✓ … · code only: toast, date-picker
Screens (5): orders verified · order-detail built · settings planned · billing planned · onboarding planned
User store — ~/.design-engine · memory 14 lines · 2 entries match (styles/harbour-signal, markets/de-de)
```

Mark each item *documented* (✓), *code only*, or *missing*. With no DESIGN.md, no library, and no design in code, say "No existing design" in one line and continue.

**State after detection:**

| found | state | what happens |
|---|---|---|
| DESIGN.md with status `confirmed` | **confirmed library** | everything in it is locked; no direction pick, no pilot |
| DESIGN.md with status `unconfirmed — review` (written unattended before 2.4.1) | **unconfirmed library** | locked for reading; before building on it, show its direction and palette and ask one confirmation question, then set `confirmed <date>` |
| design in code, no DESIGN.md or library | **code-only design** | lock it per `existing-design.md`; backfill per §5 when the run writes files |
| DESIGN.md status `draft`, or pilot previews without DESIGN.md | **pilot pending** | resume at §4 with the recorded direction |
| nothing | **new design** | the full `build-new` workflow, with a pilot (§4) |

## 2. Load smartly

Read only what the task touches. Each extra file costs the user time and context.

- **Always:** DESIGN.md (the tokens, the indexes, and the Anti-slop ledger).
- **Foundations:** open a foundation file only when the task touches its slot. Open `color-palette.md` to add or adjust a color role, `typography.md` for a new text style, `motion.md` whenever the result moves, and `layout.md` for a new screen or a responsive change.
- **One screen:** read its file in `screens/`, then the component files it lists.
- **New screen:** read the Components index, match each part of the new screen to an existing component, and name the matches before designing. Create a new component only when none fits, and say why in one line (for example "no existing component shows a timeline").
- **One component:** read its file and the files of the screens listed under its `Used in`. Those screens are where a change can spread (`modes/fix-part.md` §1).
- **Never** read the whole library by default. A request for a full audit or a full backfill is the exception.

## 3. Reuse rules

- Library files are locked like DESIGN.md (`existing-design.md` → Locking rules). Values come from DESIGN.md tokens. Behavior, states, and usage come from the component file.
- **Reuse before create.** A variant of an existing component (a new size, an icon-only form) is added to that component's file, with a new `components` key in DESIGN.md when it needs its own tokens. It is not a new component.
- **Code is the truth for what ships, and DESIGN.md is the truth for token values.** When a component file disagrees with its code (a state exists in code but not in the file, or the source path moved), update the file to match the code and list the drift in Build Notes. When code uses a value that differs from DESIGN.md's token, that is a token conflict. Ask one question; unattended, list it as an open question and leave the parts that use that token unbuilt.
- A screen built from library components inherits their motion rows. The screen's Motion Map adds only its own moments.
- **The ledger is locked too.** Its signature, rejected defaults, and Conventions hold for every new screen and component. A new exception is added with a reason and a source, never by quietly using a tell. Hand the ledger and the Avoid list to any subagent that builds part of the design.

## 4. Pilot screens (new design only)

A new design, or a redesign, is shown as real screens before DESIGN.md and the library are written. The pilot is where the user confirms the direction by seeing it, not by reading a token table.

**When:** in `build-new` when detection found a **new design** or **pilot pending**, or when the redesign overlay changes the visual system. Never in `fix-part`, or in `continue` on a confirmed library. Skip it only when the user says to ("no preview, just the prompt").

**Form:**
- the request asks to build or implement → real code in the target stack. The pilot screens become the app's first screens.
- design-only request → one self-contained HTML preview per screen, saved to `previews/<screen>.html` when files are writable, otherwise delivered as a file or artifact.

**Which screens:** one by default. Pick the screen that carries the most design decisions: the primary-action screen (the main dashboard view, the landing page through its first sections, a mobile app's main list). Add a second screen only when the product has a screen of a different task mode (`motion.md` §1) that would test the system differently, such as an operating table plus an onboarding moment, or a browsing catalog plus a reading view. Never more than two.

**Two directions.** Settled in the direction pick (`direction.md` §3), never asked again here. When the user picked two bundles, build the same pilot screen once per bundle, each with its own reference, palette, and type. The user picks one or mixes them in the confirmation question, that pick locks per `direction.md` §4, and the pilot continues with it. One picked bundle means one pilot, as usual.

**What the pilot shows:**
- the real structure, platform chrome, and navigation, using the components the direction calls for;
- the brief's signature, visible in the first viewport;
- the locked palette and type; both themes when both ship (a toggle, or the two side by side);
- at least one non-default state per data region (empty, loading, or error), so the states are judged as well, and the closure state when the screen ends a flow;
- the screen's key motion moment, when its level is 2 or higher;
- draft copy per `copy.md` where the user gave none, and labeled placeholders for missing facts, data, and assets (`SKILL.md` → Privacy and accuracy).

**The pilot response** (instead of the full handoff):
1. the pilot itself: files written, plus screenshots when tools allow (light and dark, compact and expanded);
2. a 3–5 line direction summary with origin tags (`output-contract.md` §1), then the brief (`anti-slop.md` → The design brief);
3. the slop gate's score line (`slop-gate.md` §3), with the review agents' findings that were fixed and any still open (`review-agents.md`);
4. the Icon Plan: every optional icon the pilot uses or considered, one row each, with the already-approved ones stated in one line (`iconography.md` §9);
5. one confirmation question that says what confirming does, and covers the Icon Plan too. For example: "Confirm this direction and the icon plan? Confirming writes DESIGN.md and `docs/designs/` (5 foundations, 6 components, 1 screen)." The options are confirm (**Recommended** unless a check failed), adjust (the user types what to change, including icon rows by number), and a different direction.

**Adjust** revises the pilot and asks again. A color change is an explicit user instruction, so it updates the locked palette and is labeled `[user]`. **A different direction** goes back to the direction pick (`SKILL.md` step 5, `direction.md` → Returning here) with the decisions that still stand; the rejected bundle is not offered again.

**Confirm** → write the library (§5) and the user store (`user-store.md` §5), then give the handoff (`output-contract.md`), then continue the build when one was asked for.

**Unattended:** build no pilot while a decision is open; deliver the open decisions per `SKILL.md` → Questions and stop. When every slot is already settled, build the pilot, write only the pilot and a `draft` DESIGN.md, and stop at the confirmation question. The library is written only on the user's confirmation.

Before confirmation, the only writes are the pilot's own files (code or previews) and, when files are writable, a DESIGN.md with status `draft` that holds the direction's tokens, so a later session can resume the pilot. No library file is written until the user confirms.

## 5. Write and sync

**When files are writable:**

| moment | write |
|---|---|
| pilot built (new design) | DESIGN.md with status `draft` only, its Anti-slop ledger holding the brief, and its Overview naming the picked direction bundle. When two bundles were picked, the draft names both and holds no tokens until the pilot pick; each pilot's own files hold its values |
| pilot confirmed | DESIGN.md (status `draft` → `confirmed <date>`, with its `Icon set:` and `Market:` lines), every foundation file with content (`iconography.md` holds the confirmed Icon Plan when it runs past ~10 lines), one component file per component in the pilot, one screen file per pilot screen, and the remaining screens from the direction's experience structure as `planned` rows in the Screens index (no file until they are designed) |
| first write into a code-only design (backfill) | DESIGN.md built from the locked inventory with `file:line` sources, the foundation files, and only the components and screens this run touches. Everything else in code is listed in the indexes as `code only`, with no file. The library grows with each task. |
| build or fix on a confirmed library | the files of every component and screen built or touched; new component files; new token keys in DESIGN.md marked `# added`; index rows updated |
| design-only run on a confirmed library | nothing on disk. The handoff's DESIGN.md block and the changed library files go in the response, with one line offering to save them. |

Writing is part of a build or fix, so it needs no extra question. A design-only run with no confirmed pilot writes only on confirmation, as §4 says. When files are not writable (a chat with no project), the handoff carries the DESIGN.md block, and the library files go in the response only when the user asks for them.

**Status values:**
- DESIGN.md: `draft` (pilot pending) · `confirmed <date>`. `unconfirmed — review` appears only in libraries written unattended before 2.4.1 (see §1).
- screens: `planned` · `designed` (preview only) · `built` · `verified`
- components: `designed` · `built` · `verified`

`verified` means the item passed `component-checklist.md` or `verification.md` on the date recorded in its file.

**Sync rules:**
- A sub-file never contains a raw token value. It references the token instead, so changing a token in DESIGN.md changes it everywhere.
- Every component and screen file records its `source` path in code, or `none` while it is still a preview.
- The DESIGN.md indexes and the files on disk must match. A row without a file is only allowed as `planned` or `code only`, and a file without a row is an error.
- When a component is removed from code, delete its file only when the user asks. Until then, mark it `removed` in the index.
- Library changes are listed in the handoff (`output-contract.md` §3) and checked in `verification.md` §7.

## 6. Continue

"Continue", "next screen", "pick up where we left off", and "add the X screen" all start with §1. Then:

- **pilot pending** → resume at §4 with the recorded direction;
- a named screen → its row in the Screens index. `planned` means design and build it as `fix-part` scoped to that screen; when what it holds is unclear, offer feature options first (`SKILL.md` → Questions). `built` means finish or change it as `fix-part`.
- no screen named → offer the `planned` screens from the index as options in one question, marking as **Recommended** the one the others depend on (or the next in the primary flow); unattended, deliver that question and stop;
- the request names nothing in the index → treat it as a new screen inside the confirmed design (`fix-part`, §2 "New screen").

A screen continued this way uses the confirmed library throughout: no direction pick, no pilot.
