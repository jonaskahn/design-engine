# Extras

Read in stage 1 when this file exists. It adds depth to core and never lowers a core rule. Each row names when an extra file loads: with its stage, in the same call, never outside its case.

Contents: Plugin · Targets · Every mode · What extras add to a core step · Cases · By mode · Never read

## Plugin

The Claude Code plugin keeps this folder beside the skill: two folders above `SKILL.md`. There only this section applies: more places to design for, no heavier checks. A path that starts with `extras/` is read from that folder, every other path from the skill folder. `part` loads none of it.

| case | files |
|---|---|
| email | `extras/products/email.md`, `extras/platforms/email/look.md` in stage 1; `extras/platforms/duties/email.md`, `extras/checks/gate-limits.md` with the check |
| GNOME, KDE or Qt | `extras/platforms/<os>/look.md` beside `products/desktop-app.md`; `extras/platforms/<os>/frame.md` for a preview; `extras/platforms/qt/styles.md` for a Qt style other than Fusion or native |
| native target | `extras/elements/icons-native.md`, `extras/elements/components-native.md` when parts are drawn or built; the platform's parts and build files as their two rows under Cases say |
| cross-platform framework in use | `extras/platforms/frameworks.md` |
| widget, live update or notification card, control, tile, App Clip, App Shortcut | the target's `extras/platforms/ios/surfaces.md`, `extras/platforms/android/surfaces.md` |
| public kiosk | `extras/products/public-kiosk.md` |
| a brand, app or style named as the reference; `mirror` | `extras/references/index.md`, then only that `extras/references/brands/<slug>.md`, or `extras/references/styles.md`; picked: `extras/references/lock-in.md` |

Off in the plugin: the gate and its reviewers, the probe and every other script here, heavy research, trends, market notes, the library of files, the component page, the user store. Where a file above calls for one of them, `checks/quick-check.md` does the check; leave the step out. Asked for a medium or heavy review, or for one of these: say in one line that it needs the full edition, then do what core can.

## Targets

- **email**, marketing, newsletter or transactional: `extras/products/email.md` and `extras/platforms/email/look.md` in stage 1, as its profile and surface; `extras/platforms/duties/email.md` with the check. `extras/products/email.md` → Changes to the core steps names the core files and steps it drops.
- **desktop, GNOME or KDE:** `extras/platforms/gnome/look.md`, `extras/platforms/kde/look.md`, beside `products/desktop-app.md`. GNOME keeps standard Adwaita metrics at every density: `.compact` for status pages only. KDE settings follow its own apply model.
- **Qt**, mobile or desktop: also `extras/platforms/qt/look.md`; its → Detect joins `intake/project.md` → Scan list.
- Desktop Linux preview: `extras/platforms/<os>/frame.md`.
- **Inside another app, game, TV, terminal:** core files hold the whole profile. The gate judges by → Duties of that file. The probe reads their HTML preview, but its web text and target numbers don't judge a TV, a game or a terminal: write those rows `Not measured`.

## Every mode

- **Check** (`checks/quick-check.md`) grows into the full gate: `extras/checks/gate.md` loads beside it. First read the app's own look with `extras/checks/review/look.md`, on every app type.
- **Market note:** `extras/markets/<locale>.md`, only when the task touches formats, script, type or color meaning. Starter notes: ja-JP, zh-CN, ko-KR, de-DE, en-GB, vi-VN. The Market line ends with `note: <file or user store>`.
- **User store:** `extras/delivery/user-store.md` → Read, after the project's own files. Save a standing rule or an agreed fact there.

## What extras add to a core step

| core step | with extras |
|---|---|
| `rules/base.md` → Missing facts | budget, saved facts, stale files, heavy research: `extras/intake/research.md` |
| `intake/questions.md` → Options | option lists for an open slot: `extras/direction/option-lists.md` |
| `intake/look.md`, option 2 | known references: `extras/references/index.md` |
| `modes/sketch.md`, step 4 | "research first" in the request runs before anything else (`extras/intake/research.md` → Heavy research); trend check: `extras/direction/trends.md` |
| `modes/sketch.md`, steps 5–6 | bundles may carry a reference: `extras/references/index.md` → Choose; locked by `extras/references/lock-in.md` → Lock-in |
| `modes/sketch.md`, step 10 | `extras/delivery/pilot.md`; the gate with its reviewers |
| `modes/sketch.md`, step 11 | docs chosen with a full library: `extras/delivery/library.md` → Write; the component page in the form the user picked |
| `modes/tune.md`, Baseline and verify | measured regions: `extras/checks/layout-drift.md`; the probe on the part in every state it has |
| `modes/tune.md`, Design files | an existing library follows `extras/delivery/library.md` → Write; an existing component page follows `extras/elements/component-sheet-sync.md` → Keep in step |
| `modes/mirror.md`, step 1 | match the source against `extras/references/index.md` and saved references. A match: say so, use `extras/references/lock-in.md` → Lock-in, skip extraction unless the user wants a fresh read. Still report |
| `modes/mirror.md`, step 5 | `extras/delivery/user-store.md` → Save a mirrored reference |
| `modes/review.md`, 1. Inputs | component page present: run `extras/scripts/sheet-check.mjs` on it at every level (native: with `--url`, when it runs here). Medium and heavy also capture it. Never read the file whole |
| `modes/review.md`, 2. Scope | the level decides instead: `extras/checks/review/context.md` → Level |
| `modes/review.md`, 3. Check | the gate without its loop; probe files in a temp folder; the context packet (`extras/checks/review/context.md` → Packet); native evidence level (`extras/checks/review/native.md` → Evidence levels) |
| `modes/review.md`, 4. Report | the gate's score line, level first; native findings and readiness table: `extras/checks/review/native.md` → Report; heavy: the research check's three steps; contract rows not measured, by name |
| `modes/review.md`, 6. Kept tests | the main chat tries them, not a reviewer. A capture that is blank, of another screen, a sign-in page or in the wrong theme shows nothing: its findings are "not checked" |
| `modes/review.md`, 5. Learn | facts checked at the source, with link and date: `extras/delivery/user-store.md` → Facts |
| `checks/stress.md` → Run it | the probe can do four of the tries: a hard text, offline, a slow answer, one server error (`extras/delivery/templates/probe-spec.md`, stress states). By hand: the rest of its rows |
| `rules/build.md` → Screen is the truth | the probe reads the computed result: `extras/checks/verify.md` → Probe |
| `delivery/handoff.md` | Build Notes also hold level, risk, research status and store writes with the undo line. A full library: one line per file with status, the sheet with its score line. Paste library files only when they couldn't be written and the user asked |
| `intake/project.md` → Facts first, a part that is missing | each framework's own motion, what makes a library trusted, how many searches: `extras/elements/part-sources.md` |
| `elements/components.md` | catalog ids, states and sheet tier: `extras/elements/component-sheet.md` → Catalog |

## Cases

In every mode. With the named stage, or beside the file that names it.

| case | files |
|---|---|
| any web lookup (fact, palette, market, trend, kind, reference), file stale, `review` at medium or heavy, "research first" | `extras/intake/research.md` |
| cross-platform framework in use | `extras/platforms/frameworks.md` |
| market without starter note, note written or refreshed, Nastaliq script, place named as a mood | `extras/markets/research.md` |
| motion override, controls, accessibility or localization gate open | `extras/direction/option-lists-gated.md` |
| trend snapshot older than about 3 months | `extras/direction/trends-research.md` |
| style named, or range Bold | `extras/references/styles.md` |
| reference **Recommended** in a bundle, or locked | `extras/references/lock-in.md` |
| bundles name references | their `extras/references/brands/<slug>.md`, one batch |
| reference saved | `extras/references/entry-format.md` |
| native target, not `review` | `extras/elements/icons-native.md` |
| native component drawn or built | `extras/elements/components-native.md` |
| native target previewed, built or running | `extras/checks/verify-native.md` |
| native target, at a gate or review | `extras/checks/review/native.md` |
| native target, app or build runs | `extras/checks/capture-native.md` |
| Android, Windows, GNOME or KDE preview or build draws a part listed in the file; Windows UI in a non-Latin script or at compact density | `extras/platforms/<os>/parts.md` |
| native build asked, or a native Final Prompt with a Motion Map | `extras/platforms/<os>/build.md` |
| Qt style other than Fusion or native | `extras/platforms/qt/styles.md` |
| widget, live update or notification card, control, tile, App Clip, App Shortcut | the target's `extras/platforms/ios/surfaces.md`, `extras/platforms/android/surfaces.md` |
| public kiosk | `extras/products/public-kiosk.md` |
| macOS app supports touch | `extras/platforms/macos/changes.md` → Touch input |
| file refresh or release check (KDE: no file) | `extras/platforms/<os>/changes.md` with `extras/intake/research.md` |
| build asked | `extras/delivery/build.md` |
| probe runs and the screen has no spec yet | `extras/delivery/templates/probe-spec.md` |
| probe units, a finding or an exit code needs its meaning | `extras/scripts/probe/README.md` |
| library file written | `extras/delivery/templates/library-files.md` |
| elevation, shapes or iconography file, or multi-target screen | `extras/delivery/templates/library-files-extra.md` |
| email target | `extras/checks/gate-limits.md` |
| comfort finding reported or waived | `extras/rules/comfort-findings.md` |
| subagents cannot be created or are not permitted, one failed with steps left open, or nothing rendered | `extras/checks/review/fallbacks.md` |
| component page asked, offered at the final decision, or one exists | `extras/elements/component-page.md`; outside the pilot also `extras/elements/component-sheet-sync.md` |
| its form is settled | `extras/elements/component-sheet.md`; created, not only updated: HTML `extras/delivery/templates/component-sheet.md`, native `extras/delivery/templates/component-page.md` |
| a part or a motion the project lacks, framework known | `extras/elements/part-sources.md` |

## By mode

Added to the same stage in `SKILL.md` → Load batches and in each mode file → Load.

- **part.** Nothing: a small fix stays as light as in core.

- **sketch, reshape.** 1: `extras/delivery/library.md` (library exists). 2: `extras/direction/trends.md`, `extras/direction/option-lists.md`, `extras/references/index.md`, market note. 3: `extras/delivery/pilot.md`, `extras/checks/gate.md`, `extras/checks/verify.md`, `extras/checks/review/page.md`, `extras/checks/review/context.md`, `extras/checks/review/component.md` (web, email). At confirmation: `extras/delivery/user-store.md`, `extras/delivery/library.md` (docs with a full library). 4: `extras/checks/review/page-later.md` (remaining screens).
- **tune.** 1: `extras/delivery/library.md` (library exists), market note (`tune · market`, or a market-bound part). 3: `extras/checks/verify.md` (before any edit, for the baseline), `extras/checks/layout-drift.md`. 4: `extras/checks/gate.md`, `extras/checks/review/page.md`, `extras/checks/review/context.md`, `extras/checks/review/page-later.md`, `extras/checks/review/component.md` (web, email).
- **mirror.** 1: `extras/references/index.md`. 2: `extras/checks/gate.md` (report only).
- **review.** Settle the level before stage 3. 3–4, every level: `extras/checks/gate.md`, `extras/checks/verify.md` (all but Tokens, Layout drift, Motion, Gate and Library sync), `extras/checks/review/page.md`, `extras/checks/review/context.md`, `extras/checks/review/page-later.md`. Medium and heavy add `extras/checks/review/component.md` and `elements/components.md` (web, email), `extras/elements/component-sheet.md` (web; Catalog only).

## Never read

- `extras/platforms/ios/tokens.json` and `extras/platforms/android/tokens.json`: the probe reads them. Exception: one group while drawing a preview, iOS `color` (for macOS too) or Android `motion`.
- `extras/platforms/<os>/tokens.json` for macOS, Windows, GNOME and KDE holds one group only: `tracking` for macOS, `color` for the others (Windows hex is #RRGGBBAA). Only while drawing a preview.
- `extras/references/brands/<slug>.tokens.json`: only at lock-in (`extras/references/lock-in.md`).
- `extras/checks/review/prompts/`: only the one being sent, or whose pass runs now in the main chat.
- `extras/rules/psychology.md`, `extras/rules/perception.md`: only in their reviewer's packet, or during their own pass in the main chat; never while building.
