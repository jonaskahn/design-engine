# Maintainer guide

[Back to the README](../README.md)

Contents: Editions · Tests · Releases · Release ZIPs · Command wrapper · Project structure

## Editions

- **Core** is `skills/design-engine/`. It works alone. `npx skills`, the Claude Code plugin and the upload ZIP take only this folder.
- **Full** is core with `extras/` copied into the skill folder. `install.sh`, `install.ps1` and the full ZIP of a release give it. `--edition core` leaves the extras out.
- Paths in every file are written from the skill root of a full install, so `extras/checks/gate.md` is right after an install. In the repo, `extras/` sits at the root; its scripts look in both places.
- Core never names `extras/`, except one line in `SKILL.md`. A rule both editions need lives in core, and extras cite it. `extras/index.md` says when each extra file loads.
- `tests/edition.mjs` builds the full edition in a temp folder. Tests check links in both editions, that no file is unreachable, and that core stays under 90 files, 28 KB a file and 1,300 words in `SKILL.md`.

## Tests

Run all script regression tests (Node.js 22+ and Bash; no npm dependencies):

```sh
bash scripts/test.sh
```

GitHub Actions runs the suite on pull requests and pushes to `main`, using Linux with Node.js 22 and 24.

## Releases

Pushes and merges to `main` run tests only. CI never increments versions or creates tags.

To publish a production release, manually create and push a `vMAJOR.MINOR.PATCH` tag on a commit already on `main`. The tag triggers release tests, a GitHub release with generated notes and two ZIPs (core and full), and GitHub Pages deployment. A retry keeps an existing release with its notes and ZIPs, adds only a ZIP that is missing, and publishes a draft that a stopped run left behind. The **Release** workflow can also be run manually with an existing version tag.

Update both plugin manifests, `skills/design-engine/SKILL.md` and the README's version badge in your release pull request. After it merges, create the tag with `git tag -a v<VERSION> <MAIN_COMMIT> -m "Release v<VERSION>"` and push it with `git push origin v<VERSION>`. The optional local helper `bash scripts/release.sh [patch|minor|major]` prepares a version commit and local tag; it does not push anything. Never write `[skip ci]` in a commit that gets a tag: GitHub then skips the release too. If using that helper, merge the version changes first and ensure the tag points to the resulting commit on `main` before pushing it.

Pages takes its displayed version from the latest published release when building the deployment artifact. CI does not commit version changes back to `gh-pages`, avoiding conflicts with site edits.

## Release ZIPs

`scripts/publish-release.sh` attaches both to the GitHub release. Each holds one folder, `design-engine/`, with `SKILL.md` at its top.

- **Core,** `node scripts/pack.mjs`: `dist/design-engine-core-<version>.zip`, for uploads. It fails when core passes the limits above.
- **Full,** `node scripts/pack.mjs --edition full`: `dist/design-engine-full-<version>.zip`, core with `extras/` inside, the same files the installers give. No limits: it is for a skills folder, not for an upload.

For core, `--no-scripts` leaves the scanner out for a host that refuses `.mjs`. Upload the core ZIP once to each app before a release: accepted, starts, opens a second file, runs or skips the scanner.

## Command wrapper

In Claude Code, `/design-engine` with no request asks what to design, change or review.

The repo also ships a command wrapper, [`commands/design-engine.md`](../commands/design-engine.md), as Specwright does. It loads `skills/design-engine/SKILL.md` and passes on your request. The plugin declares `commands/`. `install.sh` and `install.ps1` write the wrapper into the `commands/` folder beside each skills folder they install to (`~/.claude/commands/`, or `.claude/commands/` in a project), pointing at that install's skill. A `design-engine.md` there that isn't the wrapper is yours, and the installers keep it. A checkout without `commands/` still installs the skill. Where the skill and the wrapper share a name, Claude Code runs the skill, so the wrapper is a fallback for older Claude Code versions and lists the command where commands are browsed.

## Project structure

```text
skills/design-engine/        # core
├── SKILL.md                 # entry point: routes and per-stage load batches
├── intake/                  # what they want, what the project and the host have, which output
├── modes/                   # sketch, tune, mirror, reshape, review
├── rules/                   # what must always be true: floors, build, usability, comfort, anti-slop
├── direction/               # how it should look: brief, pick, palette, range, plan check
├── elements/                # how each piece is made: components, forms, icons, motion, copy
├── products/                # what kind of product: web surfaces, mobile, desktop, email
├── platforms/               # where it runs: one folder per OS, web, email; duties/ for every look
├── checks/                  # is it good: quick check, app tells
├── delivery/                # what we hand over: handoff, DESIGN.md
└── scripts/                 # the source scanner
extras/                      # full edition: same folder names, plus index.md, references/ and markets/
docs/                        # output, checks, this guide, style guide, sources, path map
evals/                       # release cases and scanner fixtures
scripts/                     # tests, release, release ZIPs
```

Old paths: [`docs/path-map.md`](path-map.md).

Each `platforms/<os>/look.md` holds the verified sizes, icons and native parts of one platform, with its sources and the date it was checked; `frame.md` holds its device or window frame. The same values as tokens: `extras/platforms/<os>/tokens.json`. When a project sets no look, the skill asks whether to use the native default, follow a reference, or describe a custom look.
