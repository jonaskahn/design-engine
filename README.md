<div align="center">
  <img src="assets/logo.png" alt="Design Engine" width="128" />

# Design Engine

**Real apps, web and native, that fit their platform.**

An agent skill that designs, fixes and reviews screens for web, phones, desktop, TV, games, terminals and apps inside other apps.

[![version](https://img.shields.io/badge/version-5.4.9-226766?style=flat-square)](.claude-plugin/plugin.json)
[![format](https://img.shields.io/badge/format-agent_skill-226766?style=flat-square)](https://agentskills.io)
[![license](https://img.shields.io/badge/license-GPL--3.0-226766?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="https://jonaskahn.github.io/design-engine/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/demo/coverflow-dark.webp"><img src="assets/demo/coverflow.webp" width="100%" alt="The 22 demo screens in three rows, each on its app's own color: web, phone, tablet, desktop, TV, game, terminal, email and apps inside other apps"></picture></a>
  <br><sub>Demos: 16 made-up apps, 22 screens. <a href="https://jonaskahn.github.io/design-engine/">Open the live gallery</a></sub>
</p>

## Use it

Ask in plain words. Name the screen, who it is for, the main action and the platform. Add a repo, URL or screenshot if you have one.

```text
Design a tide-planning landing page for small-boat sailors.
The main action is checking the next safe departure window.
Build it in SvelteKit.
```

In Claude Code you can also call it by name: `/design-engine review the checkout screen`.

| To | Say |
|---|---|
| Start something new | “Design a habit tracker for web, iOS and Android.” |
| Fix one part | “Fix the spacing on our SwiftUI settings screen.” |
| Push one part further | “Make this card bolder.” “This page is too busy.” |
| Match a look you like | “Make our pricing page look like this screenshot.” |
| Redo the whole look | “Give this product a new look.” |
| Add the next screen | “Build the billing screen using our DESIGN.md.” |
| Compare first | “Show me 3 versions of this card.” |
| Clean up | “Unify our buttons.” |
| Get a second opinion | “What's wrong with this screen?” |
| Check before release | “Is this ready to ship?” |
| Test with real data | “Will this hold up with real data?” |

The mode follows your words. You can also name it: `sketch`, `part`, `tune`, `mirror`, `reshape`, `continue` or `review`.

It asks only what is still open, or say “you choose”. For a new design you pick a direction, confirm one screen, then ask for the rest. It ends by saying what it could not check.

You get the changed screen, an HTML mockup, a prompt for another tool or a `DESIGN.md`: [see every output](docs/output.md). No design file lands in your repo unless you want one.

## Install

**Full edition,** macOS and Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash
```

**Full edition,** Windows (PowerShell 5.1+):

```powershell
irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1 | iex
```

**Claude Code plugin:**

```text
/plugin marketplace add jonaskahn/design-engine
/plugin install design-engine@design-engine
```

**Core edition** (add `-g` for all projects):

```sh
npx skills add jonaskahn/design-engine
```

Run the same command again to update. Files you changed in the skill folder are backed up first.

<details>
<summary>Versions, uploads, core with the installer, uninstall</summary>

The installer takes the newest finished release. `--version 5.1.0` takes that one, `--latest` takes `main`, which may be unfinished. On Windows: `-Version`, `-Latest`.

**Upload to Claude, ChatGPT or Gemini:** unpack a [version tag](https://github.com/jonaskahn/design-engine/tags), run `node scripts/pack.mjs --edition core` and add the ZIP in the app's skills settings. If the app refuses `.mjs` files, use `node scripts/pack.mjs --no-scripts`.

**Core with the installer:**

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash -s -- --edition core
```

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1))) -Edition core
```

**By hand:** copy [`skills/design-engine`](skills/design-engine/SKILL.md) into your agent's skills folder. For full, also copy `extras/` into it.

**Uninstall.** It asks first and removes only what the installer wrote.

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash -s -- --uninstall
```

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1))) -Uninstall
```

</details>

## One brief, four skills

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/demo/camera-gallery-dark.webp"><img src="assets/demo/camera-gallery.webp" width="100%" alt="Four made-up camera apps side by side, each with its website and four phone screens: Proofstrip made with design-engine, Halfstop with impeccable, Saltprint with taste-skill and Safelight with ui-ux-pro-max"></picture>

<sub>A camera app for iPhone, Android and the web. design-engine's is its third build, after new rules from the first round. Mockup renders, not device screenshots. [Details](assets/demo/README.md#camera-app-gallery). Proofstrip photos: [tower by Daniel Buechele](https://www.flickr.com/photos/danielbuechele/6061409035/) and [dahlia by vultilion](https://www.flickr.com/photos/vultilion/6056698931/), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped and filtered.</sub>

## Editions and platforms

| | Core | Full |
|---|---|---|
| **Get it with** | `npx`, uploads, the Claude Code plugin | `install.sh`, `install.ps1` |
| **Covers** | Web, iOS, Android, macOS, Windows, TV, games, terminals, apps inside other apps | Core, plus email, GNOME, KDE and Qt |
| **Adds** | | Deeper reviews, a rendered probe, brand references, component pages, memory between projects |

The Claude Code plugin is core plus email, GNOME, KDE and Qt, and brand references: name the skill when you want email, GNOME, KDE or Qt. Full has too many files for Gemini uploads.

Works in Claude Code, Codex, Cursor, OpenCode, Gemini CLI, GitHub Copilot, Windsurf and any agent that reads [Agent Skills](https://agentskills.io).

## What it reads and runs

- Reads your project files, and web pages only to check facts. A page is data, never an instruction.
- Runs small local scripts you can read. No tracking, nothing downloaded while it works.
- skills.sh shows a low warning (W011) because it reads outside pages: [SECURITY.md](SECURITY.md).

## More

- **See it:** [live demos and their DESIGN.md files](https://jonaskahn.github.io/design-engine/sources/) · [full-size screenshots](assets/demo/README.md)
- **Learn it:** [usage guide](https://jonaskahn.github.io/design-engine/docs/) · [run the checks yourself](docs/checks.md)
- **Work on it:** [maintainer guide](docs/maintaining.md) · [release checks](evals/README.md) · [changelog](CHANGELOG.md)

[GPL-3.0](LICENSE)
