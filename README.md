<div align="center">
  <img src="assets/logo.png" alt="Design Engine" width="128" />

# Design Engine

**Interfaces that feel at home on each platform.**

An agent skill that designs, fixes and reviews web, mobile, desktop and email screens.

[![version](https://img.shields.io/badge/version-3.4.1-226766?style=flat-square)](.claude-plugin/plugin.json)
[![format](https://img.shields.io/badge/format-agent_skill-226766?style=flat-square)](https://agentskills.io)
[![license](https://img.shields.io/badge/license-GPL--3.0-226766?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="https://jonaskahn.github.io/design-engine/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/demo/coverflow-dark.webp"><img src="assets/demo/coverflow.webp" width="100%" alt="The Design Engine gallery: an iPhone hiking app in front, with desktop, Android and iPad screens fanned out on both sides"></picture></a>
  <br><sub>12 demo products, 27 screens. <a href="https://jonaskahn.github.io/design-engine/">Open the live gallery</a></sub>
</p>

## When to use it

| When | Say | You get |
|---|---|---|
| You start from nothing | “Design a habit tracker for web, iOS, and Android.” | A direction, pilot screens, then a design library |
| One part looks wrong | “Fix the spacing on our SwiftUI settings screen.” | A small fix that fits the rest of the app |
| You like how something looks | “Make our pricing page look like this screenshot.” | A design system inspired by it, not a copy |
| The whole product needs a new look | “Give this dashboard a new look.” | A redesign that studies the current one first |
| You need the next screen | “Build the billing screen using our design library.” | A new screen that matches the saved design |
| You want a second opinion | “What's wrong with this screen?” | Ranked findings, no files changed |

The skill picks the mode from your words. You can also name it, in the order above: `sketch`, `tune`, `mirror`, `reshape`, `continue` or `review`.

Reviews come in light, medium and heavy. Medium is the default, and heavy researches the web first.

## Where it works

| Target | Covers |
|---|---|
| **Web** | Sites, stores, web apps, dashboards and AI chats, from phone to wide desktop |
| **Mobile** | iPhone, iPad, Android phones and tablets |
| **Desktop** | macOS, Windows, GNOME, KDE Plasma and Qt |
| **Email** | Marketing, newsletters and transactional mail |

One product can target several platforms: the brand stays the same, and each app keeps its native navigation and controls. Watch and TV are not supported yet.

It runs inside your coding agent: Claude Code, Codex, Cursor, OpenCode, Gemini CLI, GitHub Copilot, Windsurf, or any agent that reads [Agent Skills](https://agentskills.io).

## How to use it

**1. Install.** No build step, no dependencies. Add `-g` for all projects.

```sh
npx skills add jonaskahn/design-engine
```

<details>
<summary>Other ways to install</summary>

**Claude Code plugin**

```text
/plugin marketplace add jonaskahn/design-engine
/plugin install design-engine@design-engine
```

**macOS and Linux**

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash
```

**Windows** (PowerShell 5.1+)

```powershell
irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1 | iex
```

**By hand:** copy [`skills/design-engine`](skills/design-engine/SKILL.md) into your agent's skills folder.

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

**3. Choose, then build.** The skill reads your existing design and code and asks only what is still open. For a new design, you pick a direction from sample pages and confirm one or two pilot screens. It builds the real screens only when you ask, then checks them and tells you what it could not check.

## What you keep

The agreed design stays in your repo, so the next session starts from it:

```text
DESIGN.md          # tokens, settings and decisions
docs/designs/      # colors, type, layout, motion, components, screens, previews
```

You also get a ready prompt to hand to another design or coding agent. [See every file it writes](docs/output.md).

## More

- **See it:** [live demos and their DESIGN.md files](https://jonaskahn.github.io/design-engine/sources/) · [full-size screenshots](assets/demo/README.md)
- **Learn it:** [usage guide](https://jonaskahn.github.io/design-engine/docs/) · [run the checks yourself](docs/checks.md)
- **Work on it:** [maintainer guide](docs/maintaining.md) · [release checks](evals/README.md) · [changelog](CHANGELOG.md)

[GPL-3.0](LICENSE)
