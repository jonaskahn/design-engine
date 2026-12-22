# Maintainer guide

[Back to the README](../README.md)

Contents: Tests · Releases · Command wrapper · Project structure

## Tests

Run all script regression tests (Node.js 22+ and Bash; no npm dependencies):

```sh
bash scripts/test.sh
```

GitHub Actions runs the suite on pull requests and pushes to `main`, using Linux with Node.js 22 and 24.

## Releases

Pushes and merges to `main` run tests only. CI never increments versions or creates tags.

To publish a production release, manually create and push a `vMAJOR.MINOR.PATCH` tag on a commit already on `main`. The tag triggers release tests, a GitHub release with generated notes, and GitHub Pages deployment. Existing releases are left in place on retries. The **Release** workflow can also be run manually with an existing version tag.

Update both plugin manifests, `skills/design-engine/SKILL.md` and the README's version badge in your release pull request. After it merges, create the tag with `git tag -a v<VERSION> <MAIN_COMMIT> -m "Release v<VERSION>"` and push it with `git push origin v<VERSION>`. The optional local helper `bash scripts/release.sh [patch|minor|major]` prepares a version commit and local tag; it does not push anything. If using that helper, merge the version changes first and ensure the tag points to the resulting commit on `main` before pushing it.

Pages takes its displayed version from the latest published release when building the deployment artifact. CI does not commit version changes back to `gh-pages`, avoiding conflicts with site edits.

## Command wrapper

In Claude Code, `/design-engine` with no request asks what to design, change or review.

The repo also ships a command wrapper, [`commands/design-engine.md`](../commands/design-engine.md), as Specwright does. It loads `skills/design-engine/SKILL.md` and passes on your request. The plugin declares `commands/`. `install.sh` and `install.ps1` write the wrapper into the `commands/` folder beside each skills folder they install to (`~/.claude/commands/`, or `.claude/commands/` in a project), pointing at that install's skill. A `design-engine.md` there that isn't the wrapper is yours, and the installers keep it. A checkout without `commands/` still installs the skill. Where the skill and the wrapper share a name, Claude Code runs the skill, so the wrapper is a fallback for older Claude Code versions and lists the command where commands are browsed.

## Project structure

```text
skills/design-engine/
├── SKILL.md                 # entry point: routes and per-stage load batches
├── core/                    # rules, questions + existing-design detection, research
├── modes/                   # sketch, tune, mirror, reshape, review
├── platforms/               # one file per OS + .tokens.json; web and email default looks; platform contracts
├── apps/                    # app kinds: web, mobile, desktop, email; tells, placeholders
├── craft/                   # UX, copy, forms, comfort, components, motion, icons, anti-slop
├── direction/               # briefs, creativity, palettes, trends, intake
├── references/              # design languages and brands (tiered entries + tokens)
├── markets/                 # regional starter notes
├── variants/                # event, donation, booking, onboarding, community
├── quality/                 # gate, verify, page and per-component review
├── library/                 # pilot, write, sync, user store, handoff
├── templates/               # DESIGN.md, library files, probe spec, component sheet
└── scripts/                 # source scanner, rendered measurements, probe kit (probe/), sheet-check
docs/                        # output, checks, this guide, style guide, sources, adding an app type
evals/                       # release cases and scanner fixtures
```

Each file in `platforms/` holds the verified sizes, frames, icons, and native parts for one platform (values also in its `.tokens.json`), with its sources and the date it was checked. When a project sets no look, the skill asks whether to use the native default, follow a reference, or describe a custom look, and saves the answer as `look` in `DESIGN.md`.
