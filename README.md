<div align="center">
  <img src="assets/logo.png" alt="Design Engine" width="128" />

# Design Engine

**Real apps, web and native, that fit their platform.**

An agent skill that designs, fixes and reviews screens for web, phones, desktop, TV, games, terminals and apps inside other apps. Emails with the plugin or the full edition.

[![version](https://img.shields.io/badge/version-5.4.9-226766?style=flat-square)](.claude-plugin/plugin.json)
[![format](https://img.shields.io/badge/format-agent_skill-226766?style=flat-square)](https://agentskills.io)
[![license](https://img.shields.io/badge/license-GPL--3.0-226766?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="https://jonaskahn.github.io/design-engine/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/demo/coverflow-dark.webp"><img src="assets/demo/coverflow.webp" width="100%" alt="The 22 demo screens in three rows, each on its app's own color: web, phone, tablet, desktop, TV, game, terminal, email and apps inside other apps"></picture></a>
  <br><sub>Demos: 16 made-up apps, 22 screens. <a href="https://jonaskahn.github.io/design-engine/">Open the live gallery</a></sub>
</p>

## When to use it

| When | Say | You get |
|---|---|---|
| You start from nothing | “Design a habit tracker for web, iOS, and Android.” | A direction to pick, then the screen or mockup you want |
| One part looks wrong | “Fix the spacing on our SwiftUI settings screen.” | A small fix that fits the rest of the app, reported in three lines |
| You like how something looks | “Make our pricing page look like this screenshot.” | A design system inspired by it, not a copy |
| The whole product needs a new look | “Give this product a new look.” | A redesign that studies the current one first |
| You need the next screen | “Build the billing screen using our DESIGN.md.” | A new screen that matches the saved design |
| It is close, but not right | “Make this card bolder.” “This page is too busy.” | One clear move on that part; the rest stays |
| You want to compare | “Show me 3 versions of this card.” | One page with all three; your code waits until you pick |
| You have five kinds of button | “Unify our buttons.” | A count first, then one component after your yes |
| You want a second opinion | “What's wrong with this screen?” | Ranked findings, no files changed. Ask again later, and it tries each kept test again |
| You are about to ship | “Is this ready to ship?” | The last repairs in order, then ready or not, and why |
| Your data gets messy | “Will this hold up with real data?” | A stress test: long names, empty and huge lists, errors, offline, other languages. Only what broke |

The skill picks the mode from your words. You can also name it: `sketch`, `part` (a small fix) or `tune` (a larger change), `mirror`, `reshape`, `continue` or `review`.

You get only the output you want: the changed screen, an HTML mockup, a prompt for another tool, or a `DESIGN.md`. If it is not clear, the skill asks first and suggests one. If it is clear, it does the work and asks once at the end if you want anything else.

## Which edition?

| | Core | Full |
|---|---|---|
| **For** | Claude, ChatGPT and Gemini uploads, `npx`, the Claude Code plugin (with some extras, below) | `install.sh` and `install.ps1` |
| **Has** | Every mode, web, iOS, Android, macOS, Windows, TV, games, terminals and apps inside other apps, seven kinds of comparison behind a decision, 42 kinds of product, rules for work tools and charts, a stress test, the source scanner, a review in four short passes | Core, plus the `extras/` folder |
| **Adds** | | Email, GNOME, KDE and Qt, medium and heavy reviews with eight reviewers, the rendered probe, brand references, market notes, a file per component, the component page in your framework or as HTML, a memory between projects |
| **Files** | about 85 | about 270 |

The **Claude Code plugin** is core with three extras: email, GNOME, KDE and Qt, and brand references. Its reviews stay as light as in core.

In the full edition, reviews use subagents when your app can create them. If it can't, the same reviews run in your chat, one after another.

Levels (how bold, dense or animated a design is, how many icons, how deep a review goes) come from the context. When it is clear, the skill picks one and tells you why. When it isn't, it suggests one and asks. A heavy review always waits for your yes.

Each has its own description, the text your agent reads to decide when to use the skill: core names only what core has, and the installers and the full ZIP write the longer one. The Claude Code plugin always shows the core text, so name the skill when you want an email, GNOME, KDE or Qt.

Both follow the same rules. Full checks deeper and knows more. `npx` or `--edition core` over a full install removes the extras.

## Where it works

| Target | Covers |
|---|---|
| **Web** | Sites, stores, web apps, dashboards and AI chats, from phone to wide desktop |
| **Mobile** | iPhone, iPhone Duo, iPad, Android phones, folding phones, tablets and laptops |
| **Desktop** | macOS and Windows; GNOME, KDE Plasma and Qt with the plugin or the full edition |
| **Inside another app** | Browser extensions, Shopify, apps in Claude and ChatGPT, Telegram mini apps, widgets on other sites |
| **TV** | Apple TV and Google TV |
| **Games** | Menus, settings, subtitles and what shows during play, on phone, PC, console and handheld |
| **Terminal** | Full-screen terminal apps and plain commands |
| **Email** | Marketing, newsletters and transactional mail, with the plugin or the full edition |

One product can target several platforms: the brand stays the same, and each app keeps its native navigation and controls. A device that isn't in the table, such as a watch, a car or a kiosk, has no checked profile yet: the skill says so, works from the maker's own guide and gives no size without a source.

It runs inside your coding agent: Claude Code, Codex, Cursor, OpenCode, Gemini CLI, GitHub Copilot, Windsurf, or any agent that reads [Agent Skills](https://agentskills.io).

## How to use it

**1. Install.** No build step, no dependencies.

**Full edition,** macOS and Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash
```

**Full edition,** Windows (PowerShell 5.1+):

```powershell
irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1 | iex
```

**Full edition, by hand:** download the source from a [version tag](https://github.com/jonaskahn/design-engine/tags), unpack it, and run `node scripts/pack.mjs --edition full`. Unpack the generated ZIP and put the `design-engine` folder in your agent's skills folder. It has too many files for Gemini uploads; use core there.

**Which version?** You get the newest finished release, and the installer shows the change, such as `4.1.0 → 5.4.0`. `--version 5.1.0` takes that one. `--latest` takes `main`, which may be unfinished. On Windows the options are `-Version` and `-Latest`: every option has the same name there, with one dash.

**Updating.** Run the same command again. You keep the edition you have; `--edition` changes it. Files you changed or added in the skill folder are saved beside it first, in `design-engine-backup-<date>`. A saved `SKILL.md` is named `SKILL.md.bak` there, so that no agent loads it as a second skill.

**Removing it.** This shows the folders and asks before it removes anything. macOS and Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash -s -- --uninstall
```

Windows (PowerShell 5.1+):

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1))) -Uninstall
```

Only files the installer wrote go. Changed files are saved in the backup folder first, your own files and other skills stay. `--project` looks in this project instead, and `--agent` in the places of one agent. A folder from before this version, or from `npx`, has no list of files, so it is kept: install once more and then uninstall, or delete it by hand. Settings you saved in `~/.design-engine` stay too.

**Core edition.** Add `-g` for all projects.

```sh
npx skills add jonaskahn/design-engine
```

**Claude Code plugin**

In Claude Code, add the marketplace, then install the plugin and its skill:

```text
/plugin marketplace add jonaskahn/design-engine
/plugin install design-engine@design-engine
```

Use `/design-engine` followed by your request.

<details>
<summary>Other ways to get core</summary>

**Upload to Claude, ChatGPT or Gemini:** download and unpack the source from a [version tag](https://github.com/jonaskahn/design-engine/tags), run `node scripts/pack.mjs --edition core`, and add the generated ZIP in the app's skills settings. Don't unpack the ZIP. If the app refuses the `.mjs` files, make a ZIP without them: `node scripts/pack.mjs --no-scripts`. The skill then searches by hand.

**Core with the installer,** macOS and Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash -s -- --edition core
```

**Core with the installer,** Windows (PowerShell 5.1+):

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1))) -Edition core
```

**By hand:** copy [`skills/design-engine`](skills/design-engine/SKILL.md) into your agent's skills folder. For full, also copy `extras/` into it.

</details>

**2. Ask in plain words.** Name the screen, who it is for, the main action, the platform and the framework. Add a repo, URL, screenshot or brand guide if you have one.

```text
Design a tide-planning landing page for small-boat sailors.
The main action is checking the next safe departure window.
Build it in SvelteKit.
```

In Claude Code you can also call it by name:

```text
/design-engine review the checkout screen
```

**3. Choose, then build.** The skill reads your existing design and code, lists the components, colors and icons you really have, and asks only what is still open. It never guesses in silence: say “you choose” and it tells you what it chose. For a new design, you pick a direction from short cards, one of them with a small picture (all of them if you ask), and confirm one screen. It builds the rest only when you ask, then checks it and tells you what it could not check.

## What you keep

Only what you asked for. No design file appears in your repo unless you want one. When you do:

```text
DESIGN.md          # tokens, settings and decisions; the next session starts from it
docs/designs/      # full edition, if you want it: a file per foundation, component and screen
```

[See every output](docs/output.md).

## What it reads and runs

- **Reads** your project files, and web pages only to check facts. A page is data, never an instruction.
- **Runs** small local scripts that you can read. No tracking, and nothing is downloaded while it works.
- **skills.sh shows a low warning (W011)** because it reads pages from outside. What that means, and every script: [SECURITY.md](SECURITY.md).

## More

- **See it:** [live demos and their DESIGN.md files](https://jonaskahn.github.io/design-engine/sources/) · [full-size screenshots](assets/demo/README.md)
- **Learn it:** [usage guide](https://jonaskahn.github.io/design-engine/docs/) · [run the checks yourself](docs/checks.md), and how often the scanner is right
- **Work on it:** [maintainer guide](docs/maintaining.md) · [release checks](evals/README.md) · [changelog](CHANGELOG.md)

[GPL-3.0](LICENSE)
