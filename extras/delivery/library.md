# Design library

How a project's design is reused, confirmed and kept on disk.

- **`DESIGN.md`**: entry point. Every token value, project `settings:` (`delivery/design-md.md`), a pointer to each library file.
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
└── previews/components.html    web: the component sheet, every component in every state (extras/elements/component-sheet.md)
```

- Design docs already elsewhere: use that folder, record it in `settings.library`. Never move existing files.
- Foundation with less than ~10 lines of detail stays prose in DESIGN.md: `Details: inline`. Often elevation, shapes, iconography.
- File names kebab-case, matching the code's component or screen name (`date-picker.md`).
- Templates: `extras/delivery/templates/library-files.md`. Reading and reusing a library: `intake/project.md` → Load, → Reuse. Statuses: `delivery/design-md.md` → Status values.

## Write

Only when docs is an output (`intake/host.md` → Output) and the user wants the full library, or when one already exists. Otherwise DESIGN.md alone holds the design (`delivery/design-md.md`). Offer the library in one line when docs is chosen: "DESIGN.md alone (**Recommended** for one or two screens), or with a file per component and screen?"

| moment | write |
|---|---|
| pilot built (`extras/delivery/pilot.md`) | DESIGN.md `status: draft` only, never over a confirmed one (`modes/reshape.md` → Pilot and library): ledger holds the brief, Overview names the picked bundle. Two bundles: draft names both, no tokens; each pilot's files hold its values |
| pilot confirmed | DESIGN.md (`status: confirmed <date>`, full `settings:`); every foundation with content; a file per pilot component and screen; other screens of the experience as `planned` index rows (no file); web: component sheet `previews/components.html` |
| docs chosen on a code-only design (backfill) | DESIGN.md from the locked inventory with `file:line` sources; foundations; only components and screens this run touches. Rest of the code: `code only` index rows, no file |
| build or fix on a confirmed library | files of every component and screen built or touched; new component files; new token keys marked `# added`; index rows; sheet sections of each component touched, whole sheet when tokens or settings changed |
| design-only run on a confirmed library, no pilot | nothing on disk; DESIGN.md block and changed files in the response, plus one line offering to save |

On an existing library, writing is part of a build or fix: no extra question. Nothing writable (chat, no project): the handoff carries the DESIGN.md block; library files go in the response only when asked.

### Sync rules

- Token values live only in DESIGN.md. A library file never holds a raw value; it references the token (`{colors.primary}`, `{typography.body}`, `{rounded.md}`, component keys like `button-primary-hover`, motion tokens by name from DESIGN.md's `## Motion` table), so a DESIGN.md change reaches everywhere. One exception: the color role table may show hex beside each token reference, for contrast checks. DESIGN.md stays the source; a mismatch is a sync error.
- Open decision: `TBD`. Never invent a value, hex or typeface to fill it. In DESIGN.md, `TBD` goes in prose and the key stays out of the YAML.
- Every component and screen file records its `source` path, or `none` while a preview.
- A screen's `template:` names a template in `layout.md` → Page templates, or `none`.
- Indexes match files on disk. A row without a file only as `planned` or `code only`. A file without a row is an error.
- The component sheet follows DESIGN.md and component files, never the reverse: a look changed only on the sheet is drift (`extras/elements/component-sheet.md` → Keep in step).
- Library changes are listed in the handoff and checked in `extras/checks/verify.md` → Library sync.
