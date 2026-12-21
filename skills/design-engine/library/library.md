# Design library

How a project's design is reused, confirmed and kept on disk.

- **`DESIGN.md`**: entry point. Every token value, project `settings:` (`templates/design-md.md`), a pointer to each library file.
- **Library**, default `docs/designs/`: one file per foundation, component and screen. Says how tokens apply, by reference (`{colors.primary}`, `button-primary-hover`).

Goal: a later session reads DESIGN.md, opens only what its task needs, builds on the record instead of redoing the design.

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
├── previews/<screen>.fig      OpenPencil mockup converted from the HTML beside it (library/openpencil.md)
└── previews/components.html    web: the component sheet, every component in every state (apps/web/component-sheet.md)
```

- Design docs already elsewhere: use that folder, record it in `settings.library`. Never move existing files.
- Foundation with less than ~10 lines of detail stays prose in DESIGN.md: `Details: inline`. Often elevation, shapes, iconography.
- File names kebab-case, matching the code's component or screen name (`date-picker.md`).
- Templates: `templates/library-files.md`.

## Load

Read only what the task touches.

- **Always:** DESIGN.md (tokens, settings, indexes, ledger).
- **Foundations:** only the slot touched: `color-palette.md` for a role added or adjusted, `typography.md` for a new text style, `motion.md` whenever the result moves, `layout.md` for a new screen, a responsive change or the shell.
- **One screen:** its file, then the component files it lists.
- **New screen:** match it to a page template (`layout.md` → Page templates) or its closest sibling. Match each part to a component in the Components index; name the matches before designing. New template or component only when none fits, with one line why ("no existing component shows a timeline").
- **One component:** its file and the screens in its `Used in`, where a change spreads.
- **Never** the whole library, unless the user asks for a full audit or backfill.

## Reuse

- Library files lock like DESIGN.md (`core/ask.md` → Lock). Values come from DESIGN.md tokens; behavior, states and usage from the component file.
- **Reuse shell and templates.** A new screen sits in the existing shell and template. A template two or more screens share goes in `layout.md` → Page templates; a one-off stays in its screen's Structure.
- **Reuse before create.** A variant (new size, icon-only form) goes in the existing component's file, not a new component; add a `components` key when it needs tokens.
- **Code is the truth for what ships; DESIGN.md for token values.** File disagrees with code (state only in code, path moved): update the file, list the drift in Build Notes. Code value differs from the token: token conflict, one question; unattended, list it open and leave parts using that token unbuilt.
- A screen built from library components inherits their motion rows. Its Motion Map adds only its own moments.
- **Ledger is locked.** Signature, rejected defaults and Conventions bind every new screen and component. A new exception needs a reason and a source, never a quiet tell. Any subagent or later session that builds a part gets the ledger (with Conventions) and Avoid list in its instructions.

## Pilot

A new design, or a reshape of the visual system, is shown as real screens and confirmed before DESIGN.md and the library are written. When, form, screens, response and the writes allowed before confirmation: `library/pilot.md`.

### Which screens

One by default, never more than two: `library/pilot.md` → Which screens.

## Write

| moment | write |
|---|---|
| pilot built | DESIGN.md `status: draft` only: ledger holds the brief, Overview names the picked bundle. Two bundles: draft names both, no tokens; each pilot's files hold its values |
| pilot confirmed | DESIGN.md (`status: confirmed <date>`, full `settings:`); every foundation with content; a file per pilot component and screen; other screens of the experience as `planned` index rows (no file); web: component sheet `previews/components.html` |
| first write into a code-only design (backfill) | DESIGN.md from the locked inventory with `file:line` sources; foundations; only components and screens this run touches. Rest of the code: `code only` index rows, no file |
| build or fix on a confirmed library | files of every component and screen built or touched; new component files; new token keys marked `# added`; index rows; sheet sections of each component touched, whole sheet when tokens or settings changed |
| design-only run on a confirmed library | nothing on disk; DESIGN.md block and changed files in the response, plus one line offering to save |

Writing is part of a build or fix: no extra question. Nothing writable (chat, no project): the handoff carries the DESIGN.md block; library files go in the response only when asked.

### Status values

- DESIGN.md `settings.status`: `draft` · `confirmed <date>`
- screens: `planned` (index row, no file yet) · `designed` (preview only) · `built` · `verified` · `code only`
- components: `designed` · `built` · `verified` · `code only` · `removed`
- `verified`: passed `craft/components.md` or `quality/verify.md` on the date in the file.
- `code only`: in code, no library file yet (index row only, backfill).
- `removed`: gone from code. Mark it in the index; the row stays. Delete the file only when the user asks.

### Sync rules

- Token values live only in DESIGN.md. A library file never holds a raw value; it references the token (`{colors.primary}`, `{typography.body}`, `{rounded.md}`, component keys like `button-primary-hover`, motion tokens by name from DESIGN.md's `## Motion` table), so a DESIGN.md change reaches everywhere. One exception: the color role table may show hex beside each token reference, for contrast checks. DESIGN.md stays the source; a mismatch is a sync error.
- Open decision: `TBD`. Never invent a value, hex or typeface to fill it. In DESIGN.md, `TBD` goes in prose and the key stays out of the YAML.
- Every component and screen file records its `source` path, or `none` while a preview.
- A screen's `template:` names a template in `layout.md` → Page templates, or `none`.
- Indexes match files on disk. A row without a file only as `planned` or `code only`. A file without a row is an error.
- The component sheet follows DESIGN.md and component files, never the reverse: a look changed only on the sheet is drift (`apps/web/component-sheet.md` → Keep in step).
- Library changes are listed in the handoff and checked in `quality/verify.md` → Library sync.
