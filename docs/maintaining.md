# Maintainer guide

[Back to the README](../README.md)

Contents: Editions · Tests · Platform facts · Releases · Release files · Slash command · Project structure

## Editions

- **Core** is `skills/design-engine/`. It works alone. `npx skills` and the upload ZIP take only this folder. The Claude Code plugin copies the whole repo, so `extras/` sits two folders above its `SKILL.md`: there only `extras/index.md` → Plugin applies (more platforms, email and references; no reviews, probe or library).
- **Full** is core with `extras/` copied into the skill folder. `install.sh`, `install.ps1` and the full files of a release give it. `--edition core` leaves the extras out.
- **Install list.** Both installers write `.install-list` into the skill folder: version, edition and a SHA-256 checksum for each file. An update reads it to keep the edition and to save changed and added files in `design-engine-backup-<date>` beside the skill. No list (an older version, `npx`, a copy by hand), a damaged one, or no `sha256sum` and no `shasum` for `install.sh`: the whole old folder is saved. `--uninstall` removes only files on the list that lie in the folder itself, never behind a link, and keeps a folder whose list is missing or has a path that leads out of it. The files of a release carry no list.
- Paths in every file are written from the skill root of a full install, so `extras/checks/gate.md` is right after an install. In the repo, `extras/` sits at the root; its scripts look in both places.
- Core never names `extras/`, except one line in `SKILL.md`. A rule both editions need lives in core, and extras cite it. `extras/index.md` says when each extra file loads.
- `tests/edition.mjs` builds the full edition in a temp folder. Tests check links in both editions, that no file is unreachable, and that core stays at 90 files or fewer with the license, 28 KB a file and 1,300 words in `SKILL.md`.
- `SKILL.md` → Load batches holds stage 1 of each mode; the mode file → Load holds its later stages. `tests/routes.test.mjs` reads both and fails when a kind of job loads more than its limit. A limit is the size that 5.4.7 measured plus at most 3 KB, and never more than the limit before it. A new rule that needs more room takes it from an old one. When a file gets shorter, lower the limit with it. A limit goes up only with a reason in the changelog. A new bracketed condition in a route must be named there.

**Two descriptions.** `skills/design-engine/SKILL.md` has the one for core. The one for the full edition is the single line in `extras/description.txt`: plain letters, 800 at most, the same first 60 as core. Both installers write it into the installed `SKILL.md` before they make the checksums, and `scripts/pack.mjs` into the full ZIP. The small archives keep the core text, because an installer can take core out of the full one. `npx`, uploads and the plugin show the core text. A test holds both against the files they promise.

## Tests

Run all script regression tests (Node.js 22+ and Bash; no npm dependencies):

```sh
bash scripts/test.sh
```

**Numbers.** Taste numbers are edited in the tables at the top of `slop-scan.mjs`. Then run `node scripts/numbers.mjs`: it writes `rules/numbers.md` and the duration steps in `platforms/web/motion.md`. A test fails when they disagree.

**Key rules.** `tests/rules.test.mjs` compares the floors, precedence, Hard rules, duties and platform numbers with `tests/rules.json`: the numbers, the IDs and the words that turn a meaning (never, only, fails), not the wording. A failing line names the rule and what changed. Meant it? Run `node tests/rules.mjs --write`, read the diff and commit both files.

**Do the tests bite?** `node evals/rules/check.mjs` breaks 109 rules, one at a time, in a copy of the repo and counts how many a test notices. At least 60 must be caught. It takes about a minute, so `scripts/test.sh` leaves it out: run it before a release. A new key rule gets its section in `tests/rules.mjs`.

GitHub Actions runs the suite on pull requests and pushes to `main`, using Linux with Node.js 22 and 24. Windows runners are omitted to reduce CI costs. `tests/install.test.mjs` runs `install.ps1` where PowerShell is on the machine and skips it elsewhere; everywhere it checks that both installers have the same options and say the same sentences. Change one, change the other.

**What a job loads** stands in `tests/loads.json`, measured from the files. A text that grows changes that file, so the cost shows in the diff of the same commit, long before a limit breaks. Wanted: `node tests/loads.mjs --write`, and a line in the changelog when a job grew by more than 1 KB.

**Our own habits.** After a set of example designs, count them: `node evals/variety/habits.mjs <folder>`. An accent hue or typeface in a quarter of them goes into `direction/plan-check.md` → Category test, 4, and the old line there comes out.

**Accuracy numbers get old.** Any change to a Floor or Hard rule makes the last round of `evals/accuracy/` old (`evals/README.md` → 1h): run a new round before you quote it.

## Platform facts

`node scripts/fresh.mjs` lists every file whose "Verified as of" date is more than 120 days back, oldest first, with its source links. `scripts/release.sh` prints the same list as a warning; it never stops a release. After you read a source again, change the rows first, then the date: in the `look.md`, its `tokens.json` and its file in `docs/sources/`.

Dates alone miss a new system version. Every year, check again after:

| when | what comes out | read again |
|---|---|---|
| June | Apple's WWDC: first look at the new systems | iOS, iPadOS, macOS and TV looks, frameworks; mark the rows as beta |
| September | the finished Apple systems and new iPhones | the same files, `platforms/device-frames.md`, sizes and safe areas |
| each big Android release, and Google I/O in May | Android, Material and Google TV | Android and TV looks, frameworks, device frames |
| each big Windows release, mostly in autumn | Windows and WinUI | Windows look |
| March and September | GNOME; KDE Plasma and Qt on their own dates | GNOME, KDE and Qt looks |
| each release of this skill | hosts, browsers and frameworks change monthly | `products/hosted-app.md`, `platforms/web/`, `extras/platforms/frameworks.md` |

## Releases

There is one way. Never edit a version by hand, never create a tag yourself.

1. On an up-to-date `main`, write `## <version> — <title>` with the changes at the top of `CHANGELOG.md`. Leave it uncommitted: the entry and the new version belong in one commit.
2. `bash scripts/release.sh patch`, `minor` or `major`. It takes the next number, writes it into both plugin manifests, `SKILL.md` and the README's badge, makes one commit and tags it. It stops when the entry has another number, when anything else is changed, or away from `main`. `current` tags the version that is in the files already but was never released, so that no number is skipped.
3. `git push --atomic origin main v<VERSION>`. Main moved meanwhile and the push was refused? `git tag -d v<VERSION>`, bring the commit onto the new `main`, then `bash scripts/release.sh current`.

The tag starts the **Release** workflow: tests, a GitHub release with generated notes and four files, then GitHub Pages. A push to `main` alone runs tests only. CI never raises a version or creates a tag. Never write `[skip ci]` in a commit that gets a tag: GitHub then skips the release too.

A run that stopped: run the **Release** workflow again with the same tag. It keeps an existing release with its notes and files, adds only what is missing, and publishes a draft that was left behind.

Without a source option, both installers select the highest stable version in GitHub's public `tags.atom` feed. Prerelease tags are excluded. When they find none they stop; they never fall back to `main`. Run from a checkout, they install the checkout. GitHub Releases are not published; version tags provide source archives. In tests, `DESIGN_ENGINE_BASE_URL` puts a server on the same machine in place of GitHub (`tests/install.test.mjs`).

Pages takes its displayed version from the latest published release when building the deployment artifact. CI does not commit version changes back to `gh-pages`, avoiding conflicts with site edits.

## Release files

`scripts/publish-release.sh`, run by the workflow, attaches two files for each edition. All hold one folder, `design-engine/`, with `SKILL.md` at its top.

- **Core,** `node scripts/pack.mjs`: `dist/design-engine-core-<version>.zip`, for uploads. It fails when core passes the limits above.
- **Full,** `node scripts/pack.mjs --edition full`: `dist/design-engine-full-<version>.zip`, core with `extras/` inside, the same files the installers give. No limits: it is for a skills folder, not for an upload.
- **For the installers,** `--tar` with either edition: the same files as `.tar.gz`, about 0.5 MB for full. Both installers ask for that file first. Releases before 5.4.0 have none; then, and only when GitHub answers 404, they take the tag's whole source (about 14 MB). A checksum file is not published: it would come from the same address as the archive, so it proves nothing that HTTPS and the archive's own checksum don't.

For core, `--no-scripts` leaves the scanner out for a host that refuses `.mjs`. Upload the core ZIP once to each app before a release: accepted, starts, opens a second file, runs or skips the scanner.

## Slash command

The skill is its own slash command: `/design-engine <request>`, or `/design-engine:design-engine` for the plugin when another command has the name. With no request it asks what to design, change or review.

Never add a command file named `design-engine`: Claude Code could then run the wrong one, and claude.ai warns about it and cuts a command's description at 500 characters. Up to 4.0.2 there was one, and the installers wrote it into the `commands/` folder beside each skills folder. They now remove it there. A `design-engine.md` that isn't ours is yours, and they keep it.

`.claude-plugin/icon.png` is found by its place. `plugin.json` has no `icon` key: claude.ai does not know it and drops it with a warning.

## Project structure

```text
skills/design-engine/        # core
├── SKILL.md                 # entry point: routes and per-stage load batches
├── intake/                  # what they want, what the project and the host have, which output
├── modes/                   # sketch, part, tune, mirror, reshape, review; scopes.md holds the scopes of tune, read by heading
├── rules/                   # what must always be true: floors, build, usability, comfort, anti-slop, website tells
├── direction/               # how it should look: brief with the range, character, pick, first view, palette, plan check, order on the screen
├── elements/                # how each piece is made: components, forms, icons, motion, copy, charts
├── products/                # what kind of product: index.md is the map; web surfaces, mobile, desktop, inside another app, game, terminal, comparisons, kinds, flows, unknown device
├── platforms/               # where it runs: one folder per OS, TV and web; duties/ for every look
├── checks/                  # is it good: quick check, stress test, app tells
├── delivery/                # what we hand over: handoff, DESIGN.md
└── scripts/                 # the source scanner; project.mjs lists what a project has, what a change reaches and lost, and the edges of its data
extras/                      # full edition: same folder names, plus email, index.md, references/ and markets/
docs/                        # output, checks, this guide, style guide, sources, path map
evals/                       # release cases, scanner fixtures, fixed prompts, kit/ for blind tests
scripts/                     # tests, release, release files
```

Old paths: [`docs/path-map.md`](path-map.md).

Each `platforms/<os>/look.md` holds the verified sizes, icons and native parts of one platform, with its sources and the date it was checked; `frame.md` holds its device or window frame. The same values as tokens: `extras/platforms/<os>/tokens.json`. When a project sets no look, the skill asks whether to use the native default, follow a reference, or describe a custom look.
