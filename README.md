<div align="center">
  <img src="assets/logo.png" alt="Design Engine" width="128" />

# Design Engine

An Agent Skill. Describe a UI; get a platform-correct design direction, a reusable prompt, and a `DESIGN.md`. Built and verified when you ask.

[![version](https://img.shields.io/badge/version-2.3.3-226766?style=flat-square)](.claude-plugin/plugin.json)
[![format](https://img.shields.io/badge/format-agent_skill-226766?style=flat-square)](https://agentskills.io)
[![license](https://img.shields.io/badge/license-GPL--3.0-226766?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="assets/demo/web-01-marketing-tidemark.png"><img src="assets/demo/thumbs/web-01-marketing-tidemark.jpg" width="32%" alt="Tidemark, marketing site"></a>
  <a href="assets/demo/web-02-dashboard-brewline.png"><img src="assets/demo/thumbs/web-02-dashboard-brewline.jpg" width="32%" alt="Brewline, dashboard"></a>
  <a href="assets/demo/web-03-ecommerce-remnant.png"><img src="assets/demo/thumbs/web-03-ecommerce-remnant.jpg" width="32%" alt="Remnant, marketplace"></a>
  <br><sub><b>Web</b> · Tidemark tide planner · Brewline fermentation dashboard · Remnant fabric marketplace</sub>
</p>

<p align="center">
  <a href="assets/demo/desktop-01-macos-margin.png"><img src="assets/demo/thumbs/desktop-01-macos-margin.jpg" width="32%" alt="Margin, macOS 27"></a>
  <a href="assets/demo/desktop-02-windows-stagehand.png"><img src="assets/demo/thumbs/desktop-02-windows-stagehand.jpg" width="32%" alt="Stagehand, Windows 11"></a>
  <a href="assets/demo/desktop-03-pair-mise.png"><img src="assets/demo/thumbs/desktop-03-pair-mise.jpg" width="32%" alt="Mise, macOS and Windows"></a>
  <br><sub><b>Desktop</b> · Margin on macOS 27 Liquid Glass · Stagehand on WinUI 3 and Mica · Mise with native chrome on each OS</sub>
</p>

<p align="center">
  <a href="assets/demo/mobile-01-ios-fjord.png"><img src="assets/demo/thumbs/mobile-01-ios-fjord.jpg" width="32%" alt="Fjord Rail, iOS 27"></a>
  <a href="assets/demo/mobile-02-android-pantry.png"><img src="assets/demo/thumbs/mobile-02-android-pantry.jpg" width="32%" alt="Pantry, Material 3 Expressive"></a>
  <a href="assets/demo/mobile-03-pair-chorus.png"><img src="assets/demo/thumbs/mobile-03-pair-chorus.jpg" width="32%" alt="Chorus, iOS and Android"></a>
  <br><sub><b>Mobile</b> · Fjord Rail on iOS 27 · Pantry on Material 3 Expressive · Chorus on iOS and Android</sub>
</p>

<details>
<summary><sub>About these demos</sub></summary>

Nine fictional products, one per case, designed with the `design-engine` skill on Claude Sonnet 5.5 and rendered at 2x from HTML. Each uses its platform's native chrome and navigation. Data is sample data. Mobile mockups sit in iPhone (402 × 874 pt) and Pixel (412 × 915 dp) frames with content inside the safe zones. Icons are Lucide, Material Symbols and Fluent UI System Icons. The Windows mockups use Selawik in place of Segoe UI Variable, which isn't redistributable. Glass effects are CSS imitations. Click an image for full size.

</details>

## Install

```text
npx skills add jonaskahn/design-engine        # this project
npx skills add jonaskahn/design-engine -g -y  # all projects
```

Claude Code:

```text
/plugin marketplace add jonaskahn/design-engine
/plugin install design-engine@design-engine
```

Or copy [`skills/design-engine`](skills/design-engine/SKILL.md) into any skills folder. No build step, no dependencies.

## Use

No commands. Describe the job and the skill picks the mode.

| you say | mode | you get |
|---|---|---|
| "Design a landing page for a tide planner for small-boat sailors." | `build-new` | direction, Final Prompt, `DESIGN.md`, Build Notes |
| "…and build it in SvelteKit." | `build-new` + build | the above, then code, then component and page checks |
| "Our SwiftUI settings screen looks off. Fix it." | `fix-part` | a scoped change on your existing tokens, before/after check |
| "Make our pricing page look like this screenshot." | `clone` | extracted palette, type, spacing; open-font swaps; offer to save it as a reference |
| "Make list-to-detail feel native." | `fix-part` (motion) | Motion Map: pattern, native API or token, reduced-motion version |

### Write a good request

Cover four things. Anything missing is asked in one batch.

- **What:** page, screen, app, or one component.
- **Who and why:** audience and main action.
- **Where:** web, iOS/iPadOS, Android, macOS, Windows, GNOME, or KDE. Any language or framework.
- **What exists:** repo, URL, screenshot, or brand guide. An existing design is locked and extended, never replaced.

### What it asks

- **Palette.** If one exists, it's locked. If not, it's researched from your brand, competitors and market (built-in rules when offline). You get one proposal; once you confirm, it goes into `DESIGN.md`.
- **Reference.** 2–3 design languages from the 45 built in. On native targets the platform's own system is the default.
- **Theme, layout, density, type.** Only what your request leaves open and what changes the result.

Accessibility target, localization/RTL, and platform deviation come up only when your request signals them.

### What it always does

- Follows the platform: Liquid Glass (iOS/iPadOS/macOS 26–27), Material 3 Expressive, WinUI 3 / Fluent 2, libadwaita, Kirigami.
- Motion: native transitions first, fitted to each screen's task, easy on the eyes, with reduced-motion versions.
- Keeps the accessibility floor: contrast, focus, keyboard, text scaling, reduced motion, target sizes.
- Runs a slop check for unchosen AI defaults (purple gradients, cream and clay, neo-brutal stickers, fake glass). If you choose one on purpose, it stays.
- After a build, checks every component (states, tokens, themes, motion, semantics, keyboard) and every page (accessibility tools, screenshot matrix, motion). Anything that needs a device or a person is reported.

### What it won't do

- Invent copy, prices, metrics, testimonials, or brand assets. Missing ones stay as labeled placeholders.
- Copy logos, trademarks, copy, imagery, or unlicensed fonts from references or cloned pages.
- Put secrets or customer data into an external prompt without your approval.
- Build unasked. Design-only requests end at the handoff.

### Unattended runs

On a schedule, or with no one answering, it asks nothing. It takes the most reasonable option and lists every assumption in Build Notes, with the palette marked "unconfirmed — review".

## Output

| section | contents |
|---|---|
| Selected UI Direction | decisions, each tagged `[user]`, `[locked]`, `[reference]`, or `[default]` |
| Final Prompt | a self-contained prompt for any design or coding agent, with an Avoid list |
| `DESIGN.md` | Google Labs DESIGN.md spec: tokens, palette source, Motion section |
| Build Notes | assets to supply, risks, overrides and their cost, verification plan |

## Layout

```text
skills/design-engine/
├── SKILL.md          entry: modes, platforms, workflow, routing
└── references/       loaded on demand
    ├── modes/        fix-part, clone
    ├── platforms/    web, ios-ipados, android-m3e, macos, windows-winui, gnome-adwaita, kde-kirigami, cross-platform
    ├── layouts/      web page-structure archetypes
    ├── brands/       reference tokens (+ your saved clones)
    ├── variants/     event, donation, booking, onboarding, community
    ├── palette.md · motion.md · anti-slop.md · shared-intake.md
    ├── existing-design.md · design-references.md · output-contract.md
    ├── component-checklist.md · verification.md · design-md-template.md
    └── <experience>.md   personal, marketing, application-ui, ecommerce, content-docs, ai-chat, email, mobile-app, desktop-app, redesign
```

## License

[GPL-3.0](LICENSE)
