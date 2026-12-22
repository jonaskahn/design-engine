<div align="center">
  <img src="assets/logo.png" alt="Design Engine" width="128" />

# Design Engine

An agent skill for designing web, mobile, desktop, and email interfaces. Get a platform-correct direction, a reusable prompt, and a design library that later sessions reuse. Ask it to build, and it implements and checks the result.

[![version](https://img.shields.io/badge/version-3.4.1-226766?style=flat-square)](.claude-plugin/plugin.json)
[![format](https://img.shields.io/badge/format-agent_skill-226766?style=flat-square)](https://agentskills.io)
[![license](https://img.shields.io/badge/license-GPL--3.0-226766?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="https://jonaskahn.github.io/design-engine/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/demo/coverflow-dark.webp"><img src="assets/demo/coverflow.webp" width="100%" alt="The Design Engine gallery: an iPhone hiking app in front, with desktop, Android and iPad screens fanned out on both sides"></picture></a>
  <br><sub>12 demo products, 27 screens. <a href="https://jonaskahn.github.io/design-engine/">Open the live gallery</a></sub>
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
- **Review (`review`):** “What's wrong with this screen?” Returns ranked findings without changing files. Ask for a light, medium or heavy review; medium is the default, and heavy also researches the web first. What it learned is saved only if you say yes.

Existing tokens and layouts guide scoped changes. Multi-platform products share a brand layer while keeping native navigation, controls, typography, and motion. Checks cover accessibility, component states, layout drift, and generic design patterns; unverified device or manual checks are reported.

[What it writes](docs/output.md) · [Run the checks](docs/checks.md) · [Maintainer guide](docs/maintaining.md) · [Release checks](evals/README.md) · [Changelog](CHANGELOG.md) · [GPL-3.0 license](LICENSE)
