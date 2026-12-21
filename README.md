<div align="center">
  <img src="assets/logo.png" alt="Design Engine" width="128" />

# Design Engine

An agent skill for designing web, mobile, desktop, and email interfaces. Get a platform-correct direction, a reusable prompt, and a design library that later sessions reuse. Ask it to build, and it implements and checks the result.

[![version](https://img.shields.io/badge/version-3.4.0-226766?style=flat-square)](.claude-plugin/plugin.json)
[![format](https://img.shields.io/badge/format-agent_skill-226766?style=flat-square)](https://agentskills.io)
[![license](https://img.shields.io/badge/license-GPL--3.0-226766?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="assets/demo/gallery.png"><img src="assets/demo/gallery.png" width="960" alt="Design Engine demos across web, macOS, Windows, GNOME, iOS, Android, and tablets"></a>
  <br><sub>Web · Desktop · Mobile · Tablet</sub>
</p>

[View detailed screenshots](assets/demo/README.md) · [Browse live HTML demos and sources](https://jonaskahn.github.io/design-engine/sources/)

## Install

With the Skills CLI (add `-g` for all projects):

```sh
npx skills add jonaskahn/design-engine
```

**macOS / Linux:**

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash
```

**Windows** (PowerShell 5.1+):

```powershell
irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1 | iex
```

**Claude Code plugin:**

```text
/plugin marketplace add jonaskahn/design-engine
/plugin install design-engine@design-engine
```

Or copy [`skills/design-engine`](skills/design-engine/SKILL.md) into your agent's skills folder. The skill needs no build step or dependencies.

## Usage

Describe the interface, audience, main action, target platform, and framework. Include any existing repo, URL, screenshot, or brand guide. No special commands required.

In Claude Code you can also call it by name. With no request, it asks what to design, change or review:

```text
/design-engine Design a tide-planning landing page for small-boat sailors
/design-engine review the checkout screen
```

The repo also ships a command wrapper, [`commands/design-engine.md`](commands/design-engine.md), as Specwright does. It loads `skills/design-engine/SKILL.md` and passes on your request. The plugin declares `commands/`. `install.sh` and `install.ps1` write the wrapper into the `commands/` folder beside each skills folder they install to (`~/.claude/commands/`, or `.claude/commands/` in a project), pointing at that install's skill. A `design-engine.md` there that isn't the wrapper is yours, and the installers keep it. A checkout without `commands/` still installs the skill. Where the skill and the wrapper share a name, Claude Code runs the skill, so the wrapper is a fallback for older Claude Code versions and lists the command where commands are browsed.

```text
Design a tide-planning landing page for small-boat sailors.
The main action is checking the next safe departure window.
Build it in SvelteKit.
```

The skill detects existing design files and code, asks about unresolved choices, offers directions with sample pages, and previews one or two pilot screens for confirmation. It saves the agreed design for subsequent work. Design-only requests stop at the handoff; implementation requires a build request.

Use natural-language requests to select the work:

- **New design (`sketch`):** “Design a habit tracker for web, iOS, and Android.”
- **Scoped fix (`tune`):** “Fix the spacing on our SwiftUI settings screen.”
- **Reference match (`mirror`):** “Make our pricing page look like this screenshot.”
- **Redesign (`reshape`):** “Give this dashboard a new look.”
- **Continue (`continue`):** “Build the billing screen using our design library.”
- **Review (`review`):** “What's wrong with this screen?” Returns ranked findings without changing files.

Existing tokens and layouts guide scoped changes. Multi-platform products share a brand layer while keeping native navigation, controls, typography, and motion. Checks cover accessibility, component states, layout drift, and generic design patterns; unverified device or manual checks are reported.

## Generated output

- **Selected UI Direction:** decisions and their sources.
- **Final Prompt:** a self-contained handoff for a design or coding agent.
- **Design library:** tokens, foundations, components, and screen specifications.
- **Build Notes:** missing assets, risks, overrides, and verification results or next checks.

```text
DESIGN.md                    # tokens, settings (look, viewports), indexes, anti-slop ledger
docs/designs/
├── color-palette.md         # roles, contrast, platform mapping
├── typography.md
├── layout.md
├── motion.md
├── components/<name>.md     # anatomy, variants, states, native equivalent
├── screens/<name>.md        # structure, components, motion, status
└── previews/                # pilot and design-only previews; components.html (web component sheet)
.design-engine/settings.md   # the skill's own project choices, e.g. mockup format
```

### OpenPencil mockups (optional)

Design-only screens are always drawn and checked as HTML. The first time a project needs one, the skill asks once: HTML, an editable [OpenPencil](https://github.com/open-pencil/open-pencil) `.fig` (opens in OpenPencil or Figma) converted from the checked HTML, or both. The answer is saved in `.design-engine/settings.md`; the skill then offers to save it in `~/.design-engine/memory.md` too, so the next project offers it first. A new project still asks. You can also ask to convert any screen to `.fig` at any time.

- **Converted, never redrawn:** `scripts/fig-convert.mjs` runs `openpencil import` on the HTML the gate approved, with CSS variables as variables, light and dark modes, and marked parts (`data-op-component`) as real components.
- **Font gate:** if OpenPencil can't load a font the HTML uses, it draws another one. The conversion is then rejected and names the font to install, for example SF Pro from Apple's developer site.
- **Pixel check:** the `.fig` is compared with the HTML capture. Over 2% of pixels apart, it is reported as not verified, never as a pass.
- **Install on your yes:** the CLI converts; the desktop app (Homebrew on macOS, the release installer on Windows and Linux) opens the file.
- **Builds** stay code in your stack and follow the `.fig` as their spec. Any OpenPencil failure leaves the HTML as the mockup.

Projects without the setting work as before and load no new files.

On a web target, confirming the pilot also writes a **component sheet** (`previews/components.html`): one page with every standard part in the locked look and its states (hover, focus, pressed, disabled, error, loading, empty) in light and dark. It is the reference for every later screen, and `scripts/sheet-check.mjs` keeps it in step with `DESIGN.md`.

Additional foundations, such as elevation, shapes, and iconography, get files when needed. Library files reference tokens in `DESIGN.md`. Later sessions load only the relevant files and track screens from planned through verified.

Confirmed preferences and researched references live outside projects and survive skill updates:

```text
~/.design-engine/            # override with DESIGN_ENGINE_HOME
├── memory.md                # standing preferences
├── index.md                 # saved-entry index
├── styles/
├── trends/
├── markets/
├── icons/
└── references/
```

## Standalone checks

Run all script regression tests (Node.js 22+ and Bash; no npm dependencies):

```sh
bash scripts/test.sh
```

GitHub Actions runs the suite on pull requests and pushes to `main`, using Linux and macOS with Node.js 22 and 24.

### Releases

Pushes and merges to `main` run tests only. CI never increments versions or creates tags.

To publish a production release, manually create and push a `vMAJOR.MINOR.PATCH` tag on a commit already on `main`. The tag triggers release tests, a GitHub release with generated notes, and GitHub Pages deployment. Existing releases are left in place on retries. The **Release** workflow can also be run manually with an existing version tag.

Update both plugin manifests and this README's version badge in your release pull request. After it merges, create the tag with `git tag -a v<VERSION> <MAIN_COMMIT> -m "Release v<VERSION>"` and push it with `git push origin v<VERSION>`. The optional local helper `bash scripts/release.sh [patch|minor|major]` prepares a version commit and local tag; it does not push anything. If using that helper, merge the version changes first and ensure the tag points to the resulting commit on `main` before pushing it.

Pages takes its displayed version from the latest published release when building the deployment artifact. CI does not commit version changes back to `gh-pages`, avoiding conflicts with site edits.

Run the zero-dependency source scanner from this repository:

```sh
node skills/design-engine/scripts/slop-scan.mjs src/
node skills/design-engine/scripts/slop-scan.mjs src/ --json
node skills/design-engine/scripts/slop-scan.mjs --rules
```

Rendered measurements require Playwright:

```sh
node skills/design-engine/scripts/measure.mjs http://localhost:3000 m.json
node skills/design-engine/scripts/slop-scan.mjs src/ --measures m.json
```

For a web page, `--viewports` loads it at every width of the device set (320 to 2560 px) to catch sideways scroll and long lines. For a preview of a native screen, `--width` sets the device width and `--platform` names the platform:

```sh
node skills/design-engine/scripts/measure.mjs http://localhost:3000 m.json --viewports
node skills/design-engine/scripts/measure.mjs preview.html m.json --width 402
node skills/design-engine/scripts/slop-scan.mjs preview.html --platform ios --measures m.json
```

An OpenPencil mockup is scanned from its node tree, through the CLI (`OPENPENCIL_BIN` names another binary) or a dump saved over MCP. A `.fig` is read only when named, never found by walking a folder. With no CLI and no dump, the scan exits 3 and says **Not checked**:

```sh
node skills/design-engine/scripts/slop-scan.mjs docs/designs/previews/app.fig
node skills/design-engine/scripts/slop-scan.mjs --fig-dump > dump.js   # run through the MCP eval tool, save tree.json
node skills/design-engine/scripts/slop-scan.mjs --fig-json tree.json
node skills/design-engine/scripts/measure-fig.mjs docs/designs/previews/app.fig m.json --regions
node skills/design-engine/scripts/fig-convert.mjs docs/designs/previews/orders.html --compare orders.png
```

The scanner reads project settings and documented exceptions from `DESIGN.md`. With `--json`, it exits with code 1 on a floor or Hard finding.

The scanner also pairs reset and global rules with the component rules they reach: a reset like `.app button{padding:0}` that beats `.btn` and leaves it under its padding floor is a Hard `cascade-floor` finding, with the rule that won.

The rendered probe checks what the screen shows after the cascade: inset and balance, fit, target, contrast, consistency, floating items and cascade, in every state, theme and device frame its spec lists. It needs Playwright and a browser:

```sh
# write .design-engine/probes/<app>.probe.mjs from templates/probe-spec.md, then:
node .design-engine/probes/<app>.probe.mjs
node skills/design-engine/scripts/probe/run.mjs --records records.json
```

With no browser it renders nothing, exits 3, and says **Not checked on screen** instead of a pass. It keeps only `summary.md` and `summary.json`; raw records are deleted. See `skills/design-engine/scripts/probe/README.md`.

## Project structure

```text
skills/design-engine/
├── SKILL.md                 # entry point: routes and per-stage load batches
├── core/                    # rules, questions + existing-design detection, research
├── modes/                   # sketch, tune, mirror, reshape, review
├── platforms/               # one file per OS + .tokens.json; web and email default looks
├── apps/                    # app kinds: web, mobile, desktop, email; tells, placeholders
├── craft/                   # UX, copy, forms, comfort, components, motion, icons, anti-slop
├── direction/               # briefs, creativity, palettes, trends, intake
├── references/              # design languages and brands (tiered entries + tokens)
├── markets/                 # regional starter notes
├── variants/                # event, donation, booking, onboarding, community
├── quality/                 # gate, verify, page and per-component review
├── library/                 # pilot, write, sync, user store, handoff
├── templates/               # DESIGN.md, library files, probe spec, component sheet
└── scripts/                 # source scanner, rendered and .fig measurements, probe kit (probe/), sheet-check
docs/                        # style guide, sources, adding an app type
evals/                       # release cases and scanner fixtures
```

Each file in `platforms/` holds the verified sizes, frames, icons, and native parts for one platform (values also in its `.tokens.json`), with its sources and the date it was checked. When a project sets no look, the skill asks whether to use the native default, follow a reference, or describe a custom look, and saves the answer as `look` in `DESIGN.md`.

[Release checks](evals/README.md) · [Changelog](CHANGELOG.md) · [GPL-3.0 license](LICENSE)
