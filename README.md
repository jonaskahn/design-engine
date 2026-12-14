<div align="center">
  <img src="assets/logo.png" alt="Design Engine" width="128" />

# Design Engine

An Agent Skill. Describe a UI; get a platform-correct design direction, a reusable prompt, and a design library (`DESIGN.md` plus one file per foundation, component, and screen) that the next session reuses. Built and verified when you ask.

[![version](https://img.shields.io/badge/version-3.0.1-226766?style=flat-square)](.claude-plugin/plugin.json)
[![format](https://img.shields.io/badge/format-agent_skill-226766?style=flat-square)](https://agentskills.io)
[![license](https://img.shields.io/badge/license-GPL--3.0-226766?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="assets/demo/gallery.png"><img src="assets/demo/gallery.png" width="960" alt="All nine Design Engine demos across web, macOS, Windows, iOS, Android, and tablets"></a>
  <br><sub>Web · Desktop · Mobile · Tablet</sub>
</p>

<details>
<summary><sub>About these demos</sub></summary>

| **Oneshot design with Claude Code / Claude Sonnet 5.5** |
| :---: |

Nine fictional products designed with the `design-engine` skill and rendered at 2x from HTML. The overview combines every demo screenshot, scaled proportionally without cropping. Open the detailed screenshots for the original full-size renders, including the Coulomb stop-charging states. Download the ZIP above for the full HTML demos and resources.

Each platform variant shares only the brand layer and uses platform-specific chrome, navigation and type scales. Data is sample data. The Windows mockups use Selawik in place of Segoe UI Variable. Glass and Mica effects are CSS imitations. The renders were checked by scanner and by measurement in headless Chrome; visual verification remains incomplete.

</details>

[View detailed screenshots](assets/demo/README.md) · [Download full HTML demos and resources (demos.zip)](https://github.com/user-attachments/files/36262385/demos.zip)


## Install

### Shell installers

**macOS / Linux** (Bash):

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash
```

**Windows** (PowerShell 5.1 or newer):

```powershell
irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1 | iex
```

Choose agents, install into a project, or pin a release:

```sh
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash -s -- --agent claude-code,cursor --project --yes
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash -s -- --version 3.0.1 --yes
```

PowerShell arguments use a script block:

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1))) -Agent claude-code,cursor -Project -Yes
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1))) -Version 3.0.1 -Yes
```

### Skills CLI

```text
npx skills add jonaskahn/design-engine        # this project
npx skills add jonaskahn/design-engine -g     # all projects
```

Claude Code:

```text
/plugin marketplace add jonaskahn/design-engine
/plugin install design-engine@design-engine
```

Or copy [`skills/design-engine`](skills/design-engine/SKILL.md) into any skills folder. No build step, no dependencies.

## Use

No commands. Describe the job. The skill reads your intent first (mode, app types, surface, scope), prints one route line, and loads only the files that route needs. Every run also detects what already exists: `DESIGN.md`, its library in `docs/designs/`, then the code. It states the inventory in a few lines and reuses what it finds.

| you say | mode | you get |
|---|---|---|
| "Design a landing page for a tide planner for small-boat sailors." | `sketch` | direction, Final Prompt, `DESIGN.md`, Build Notes |
| "…and build it in SvelteKit." | `sketch` + build | the above, then code, then component and page checks |
| "Our SwiftUI settings screen looks off. Fix it." | `tune` | a scoped change on your existing tokens and layout, baseline and drift check |
| "Make list-to-detail feel native." | `tune · motion` | Motion Map: pattern, native API or token, reduced-motion version |
| "Make our pricing page look like this screenshot." | `mirror` | extracted system, open-font swaps, palette and closeness confirmation, offer to save |
| "Our dashboard feels dated. Give it a new look." | `reshape` | preserve list, new direction and a pilot on the key screen |
| "Continue with the billing screen." | `continue` | billing built from the components already in the library, then its files updated |
| "What's wrong with this screen?" | `review` | scan, screenshot tests and review agents as a report; ranked findings with fixes; nothing written |
| "Habit tracker with a web dashboard and iOS and Android apps." | `sketch` · multi-target | one shared brand layer, native chrome per target, one `DESIGN.md` with a platform mapping |

### Write a good request

Cover four things. Related questions come together. It never guesses what you want: when screens or features are unclear, you get 2–4 options to pick from. Every set of options comes with one marked as its recommendation, so you can answer in one word.

- **What:** page, screen, app, or one component.
- **Who and why:** audience and main action.
- **Where:** web, iOS/iPadOS, Android, macOS, Windows, GNOME, KDE, or email. One product may target several. Any language or framework.
- **What exists:** repo, URL, screenshot, or brand guide. Existing decisions stay locked unless you reopen them.

Name the kind of product if you can: a status page, a banking app, an IDE, a menu-bar utility. For 38 common kinds across web, mobile and desktop, the skill adds the questions worth asking, what to look up (official platform pages and shipped products in your category and market) and the risks to check. It never picks a layout for you because of the kind.

### New designs: pilot first

A new design normally takes three question turns: what to build, which direction, and whether the pilot is right. Only unresolved intent overflowing the routing question can add a turn. Each direction comes with a sample page. Pick one, mix them, or pick two to see both as pilots.

**Creativity follows the surface.** A banking dashboard stays Safe. Editorial starts at Distinct. A portfolio starts at Bold, with a fourth, clearly labelled outlier and a motion signature alongside the visual one. A launch page and its app can use different ranges. Name a range to change it, within regulated limits. Navigation, forms and standard flows stay conventional.

Before the bundles, it checks what is current: official platform docs and shipped products first, trend articles only as a warning about what is becoming the default look. A style you name keeps its name; research only finds its current form.

The pilot is one or two screens: real code for a build, an HTML preview for design-only work. Sample pages preview icons; the pilot shows the placements for one project level (`none`, `essential`, `balanced`, `rich`). Confirm the level and exceptions once. Later screens inherit the set and component slots from `DESIGN.md` and the library.

### What it asks

- **Direction.** Three bundles (four for Bold) for whatever your request and code leave open. Palettes are adapted from real products with the same logic, or built in; references come from the 45 built-in design languages; on native targets the platform's own system is the default. Anything already in your code stays fixed across bundles unless reopened.
- **Palette change.** On an existing design, 3–5 options fitted to your app, each as a swatch strip and a small sample page. Pick or mix.
- **Theme and the rest.** Asked in the same turn as the direction, and only what changes the result.

The market is detected, suggested and yours to answer. Product evidence comes first; a time zone, OS locale or stated location only adds a suggestion. In a Vietnam time zone, a delivery service gets Vietnam as the recommendation; a B2B tool gets global with Vietnam as the next option. Every new design shows one Market line with its basis, and global is always on it. Reject the suggestion and it is recorded, so it isn't offered again from the same signal. Nothing locks the market: change it later with `tune · market`. Unattended runs apply the suggestion, mark it `[suggested]`, and list it as open. Research shares a budget of about eight searches and five fetches, with skipped refreshes noted.

### What it always does

- Follows the platform: Liquid Glass (iOS/iPadOS/macOS 26–27), Material 3 Expressive, WinUI 3 / Fluent 2, libadwaita, Kirigami.
- Motion: native transitions first, fitted to each screen's task, easy on the eyes, with reduced-motion versions.
- Keeps the accessibility floor: contrast, focus, keyboard, text scaling, reduced motion, target sizes, and state never shown by color alone.
- Makes it usable, not just distinctive: a conventional skeleton (navigation, forms, dialogs, undo, settings follow the platform) with a specific skin. Rules distilled from Krug, Nielsen, Norman, Shneiderman, Tognazzini, Laws of UX, Refactoring UI, Wroblewski, and Brignull: the trunk test, a self-evident primary path, obvious clickability, visible labels, errors that say how to fix them, feedback within 0.1 s / 1 s / 10 s, undo or a named confirmation for deletes, and every state designed. False persuasion (fake countdowns, invented scarcity, pre-checked consent, late costs) never ships, even on request.
- Fights AI slop as a loop, not a list: a brief with signatures drawn from your product and the defaults it rejects, a plan check, then a gate on what was actually rendered (a zero-dependency scanner, screenshot tests, and three isolated reviewers: anti-slop, UX lens, and context alignment with your existing app). Results go into an anti-slop ledger in `DESIGN.md` that later sessions follow. Hard tells, such as one-sided borders, emoji icons, and invented proof, never ship unless you ask for them. Soft ones, such as purple gradients, cream and clay, and reflex fonts, stay only when you or your design chose them.
- Reads the target market: script and line height, density, what colors mean there (red is up in Chinese, Japanese, and Korean markets), local sign-in and payment, formats, and the legal floor. Starter notes ship for Japan, China, South Korea, Germany, the UK, and Vietnam; any other market is researched when needed. A place named as a mood never turns into national symbols as decoration.
- Easy on the eyes: three density levels (compact, regular, comfortable; regular is the web default), space inside components, readable text size and leading, and no pure black on pure white. The scanner measures the built result against the project's level, in the source and in the rendered page, so the rules carry no taste numbers (`slop-scan.mjs --tables` prints them).
- `borders: structural` allows useful row dividers. `borders: strict` flags authored one-sided dividers too. Native separators stay in either mode.
- Icons only where they earn their place, from one set matched to the type, with names on every icon-only control and labels on navigation.
- After a build, checks every component (states, tokens, themes, motion, semantics, keyboard) and every page (accessibility tools, screenshot matrix, motion, a failure walk through errors, deletes, and back navigation). Anything that needs a device or a person is reported, and work that ships to real people gets a recommendation for a three-user think-aloud test.

### What it won't do

- Invent prices, metrics, testimonials, claims, or brand assets. Missing ones stay as labeled placeholders. Missing copy is drafted from the brief and marked `[draft copy]`, never lorem ipsum.
- Copy logos, trademarks, copy, imagery, or unlicensed fonts from references or mirrored pages.
- Put secrets or customer data into an external prompt without your approval.
- Build unasked. Design-only requests end at the handoff.

### Your design memory

Your taste lives in `~/.design-engine/` (or `$DESIGN_ENGINE_HOME`), outside every project and outside the skill, so it works everywhere and survives updates:

```text
~/.design-engine/
├── memory.md       habits by scope: always, by app type, by market, by situation, never
├── index.md        one table of every saved entry, so only matching files are read
├── styles/         styles researched on the web and confirmed (or rejected)
├── trends/         dated trend snapshots
├── markets/        researched market notes
├── icons/          icon sets you chose
└── references/     designs saved from mirror mode
```

Memory changes recommendations, never your choices or the accessibility floor. Explicit standing rules and confirmed entries save directly. A habit seen twice is proposed and saved only on yes. Writes are listed with an undo line. You can also edit the Markdown by hand.

### Unattended runs

On a schedule, or with no one answering, it builds nothing on an open decision. It prepares the options (with palette samples and pilot directions) and stops with them as questions. Work whose decisions are already settled, such as a screen on a confirmed library, continues. If only the icon level is pending, it uses recommended placements and flags `[pending icon level]` in Build Notes. The market never stops a run: it applies the suggested market, marks it `[suggested]`, and lists it as open.

## Output

| section | contents |
|---|---|
| Selected UI Direction | decisions, each tagged `[user]`, `[locked]`, `[reference]`, or `[default]` |
| Final Prompt | a self-contained prompt for any design or coding agent, with an Avoid list |
| `DESIGN.md` + library | Google Labs DESIGN.md spec holding every token, with Components and Screens indexes that point to `docs/designs/` |
| Build Notes | assets to supply, risks, overrides and their cost, slop gate result, verification plan |

### Scan any project

The scanner runs on its own too, no install needed:

```text
node skills/design-engine/scripts/slop-scan.mjs src/          # report
node skills/design-engine/scripts/slop-scan.mjs src/ --json   # for CI; exits 1 on a floor or Hard finding
node skills/design-engine/scripts/slop-scan.mjs --rules        # every rule, by tier
node skills/design-engine/scripts/measure.mjs http://localhost:3000 m.json   # rendered values (Playwright)
node skills/design-engine/scripts/slop-scan.mjs src/ --measures m.json       # comfort rules on the rendered page
```

It also checks icons (icon-only controls with no name, two icon sets in one project, unlabeled tab and navigation bars, Lucide by reflex) and, when `DESIGN.md` settings say `text-direction: ltr + rtl`, physical left/right properties.

Project switches live in a `settings:` block in the `DESIGN.md` front matter: `density`, `icon-set`, `icons`, `range`, `borders`, `text-direction`, `breakpoints` (plus `status`, `library`, `targets`, `market`, `container`). With `--measures` and `--baseline`, it also reports page regions that moved outside a scoped change (◐ `layout-drift`).

It reads exceptions from your `DESIGN.md` ledger (`` - `font-reflex`: Inter — brand font · locked · 2026-12-12 ``) or from an inline `slop-ok: <rule>` comment. Floor rules (target size, color-only state, false persuasion) can't be excepted: an inline `slop-ok: <rule> — <reason>` only records a false positive of the detector.

### The design library

```text
DESIGN.md                    every token value + settings + indexes + anti-slop ledger (Google Labs spec)
docs/designs/
├── color-palette.md         roles, sources, contrast, platform mapping
├── typography.md · layout.md · motion.md   (elevation, shapes, iconography when they need a file)
├── components/<name>.md     anatomy, variants, states, motion, native equivalent, used in
├── screens/<name>.md        purpose, structure, components, states, Motion Map, status
└── previews/                pilot and design-only previews
```

Library files reference tokens and never redefine them. A later session opens `DESIGN.md`, then only the files its task needs. Screens move from planned to designed, built, and verified, so "continue" knows what is next.

## Layout

```text
skills/design-engine/
├── SKILL.md          entry: read the kernel, nothing else up front
├── kernel/           read every run: router (intent → route → load list), rules, questions, detect
├── modes/            one per run: sketch, tune, mirror, continue, reshape, review
├── _shared/          loaded on demand by any app type
│   ├── craft/        anti-slop, ux-rules, copy, forms, comfort, components
│   ├── direction/    brief, creativity, direction, palette, trends, intake
│   ├── library/      library (pilot, write, sync), user-store
│   ├── quality/      gate, review-agents, verify
│   ├── markets/      index + ja-jp, zh-cn, ko-kr, de-de, en-gb, vi-vn starter notes
│   ├── references/   index + brands/, each with a Verified as of line
│   ├── variants/     event, donation, booking, onboarding, community
│   └── motion.md · icons.md · multi-target.md · handoff.md
├── apps/
│   ├── web/          profile, tells, archetypes, kinds, surfaces/ (marketing, personal, application, commerce, content, ai-chat)
│   ├── mobile/       app, tells, kinds, ios, android
│   ├── desktop/      app, tells, kinds, macos, windows, gnome, kde
│   ├── email/        app
│   └── _template/    contract for a new app type; watch and TV placeholders
├── templates/        design-md, library-files (read only when writing)
└── scripts/          slop-scan.mjs (zero-dependency tell and UX-rule scanner), measure.mjs (rendered values, needs Playwright)
```

Maintainers: release checks live in [`evals/`](evals/README.md); changes are in [CHANGELOG.md](CHANGELOG.md).

## License

[GPL-3.0](LICENSE)
