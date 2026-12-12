<div align="center">
  <img src="assets/logo.png" alt="Design Engine" width="128" />

# Design Engine

An Agent Skill. Describe a UI; get a platform-correct design direction, a reusable prompt, and a design library (`DESIGN.md` plus one file per foundation, component, and screen) that the next session reuses. Built and verified when you ask.

[![version](https://img.shields.io/badge/version-2.7.1-226766?style=flat-square)](.claude-plugin/plugin.json)
[![format](https://img.shields.io/badge/format-agent_skill-226766?style=flat-square)](https://agentskills.io)
[![license](https://img.shields.io/badge/license-GPL--3.0-226766?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="assets/demo/web-01-lockkeeper.png"><img src="assets/demo/thumbs/web-01-lockkeeper.jpg" width="280" height="175" alt="Lockkeeper, waterways console"></a>
  <a href="assets/demo/web-02-kilnshare.png"><img src="assets/demo/thumbs/web-02-kilnshare.jpg" width="280" height="175" alt="Kilnshare, kiln-load booking"></a>
  <a href="assets/demo/web-03-salvor.png"><img src="assets/demo/thumbs/web-03-salvor.jpg" width="280" height="175" alt="Salvor, salvage marketplace"></a>
  <br><sub><b>Web</b> · Lockkeeper canal lock scheduling · Kilnshare pottery kiln booking · Salvor architectural salvage</sub>
</p>
<p align="center">
  <a href="assets/demo/desktop-01-offcut-macos.png"><img src="assets/demo/thumbs/desktop-01-offcut-macos.jpg" width="440" height="275" alt="Offcut, macOS"></a>
  <a href="assets/demo/desktop-01-offcut-windows.png"><img src="assets/demo/thumbs/desktop-01-offcut-windows.jpg" width="440" height="275" alt="Offcut, Windows"></a>
  <br><sub><b>Desktop</b> · Offcut, cut-list nesting for sheet goods · macOS 27 and Windows 11</sub>
</p>
<p align="center">
  <a href="assets/demo/desktop-02-etude-macos.png"><img src="assets/demo/thumbs/desktop-02-etude-macos.jpg" width="440" height="275" alt="Etude, macOS"></a>
  <a href="assets/demo/desktop-02-etude-windows.png"><img src="assets/demo/thumbs/desktop-02-etude-windows.jpg" width="440" height="275" alt="Etude, Windows"></a>
  <br><sub><b>Desktop</b> · Etude, menu-bar practice timer · macOS 27 and Windows 11</sub>
</p>
<p align="center">
  <a href="assets/demo/desktop-03-proofsheet-macos.png"><img src="assets/demo/thumbs/desktop-03-proofsheet-macos.jpg" width="440" height="275" alt="Proofsheet, macOS"></a>
  <a href="assets/demo/desktop-03-proofsheet-windows.png"><img src="assets/demo/thumbs/desktop-03-proofsheet-windows.jpg" width="440" height="275" alt="Proofsheet, Windows"></a>
  <br><sub><b>Desktop</b> · Proofsheet, photo culling · macOS 27 and Windows 11</sub>
</p>
<p align="center">
  <a href="assets/demo/mobile-01-birdsong-ios.png"><img src="assets/demo/thumbs/mobile-01-birdsong-ios.jpg" width="280" height="520" alt="Birdsong, iOS 27"></a>
  <a href="assets/demo/mobile-01-birdsong-android.png"><img src="assets/demo/thumbs/mobile-01-birdsong-android.jpg" width="280" height="520" alt="Birdsong, Android"></a>
  <br><sub><b>Mobile</b> · Birdsong, bird ID by sound · iPhone and Android phone</sub>
</p>
<p align="center">
  <a href="assets/demo/mobile-01-birdsong-ipados.png"><img src="assets/demo/thumbs/mobile-01-birdsong-ipados.jpg" width="432" height="300" alt="Birdsong, iPadOS"></a>
  <a href="assets/demo/mobile-01-birdsong-android-tablet.png"><img src="assets/demo/thumbs/mobile-01-birdsong-android-tablet.jpg" width="432" height="300" alt="Birdsong, Android tablet"></a>
  <br><sub><b>Tablet</b> · Birdsong · iPad and Android tablet</sub>
</p>
<p align="center">
  <a href="assets/demo/mobile-02-coulomb-ios.png"><img src="assets/demo/thumbs/mobile-02-coulomb-ios.jpg" width="280" height="520" alt="Coulomb, iOS 27"></a>
  <a href="assets/demo/mobile-02-coulomb-android.png"><img src="assets/demo/thumbs/mobile-02-coulomb-android.jpg" width="280" height="520" alt="Coulomb, Android"></a>
  <br><sub><b>Mobile</b> · Coulomb, EV charging · iPhone and Android phone</sub>
</p>
<p align="center">
  <a href="assets/demo/mobile-02-coulomb-ipados.png"><img src="assets/demo/thumbs/mobile-02-coulomb-ipados.jpg" width="432" height="300" alt="Coulomb, iPadOS"></a>
  <a href="assets/demo/mobile-02-coulomb-android-tablet.png"><img src="assets/demo/thumbs/mobile-02-coulomb-android-tablet.jpg" width="432" height="300" alt="Coulomb, Android tablet"></a>
  <br><sub><b>Tablet</b> · Coulomb · iPad and Android tablet</sub>
</p>
<p align="center">
  <a href="assets/demo/mobile-03-toolshed-ios.png"><img src="assets/demo/thumbs/mobile-03-toolshed-ios.jpg" width="280" height="520" alt="Toolshed, iOS 27"></a>
  <a href="assets/demo/mobile-03-toolshed-android.png"><img src="assets/demo/thumbs/mobile-03-toolshed-android.jpg" width="280" height="520" alt="Toolshed, Android"></a>
  <br><sub><b>Mobile</b> · Toolshed, tool library · iPhone and Android phone</sub>
</p>
<p align="center">
  <a href="assets/demo/mobile-03-toolshed-ipados.png"><img src="assets/demo/thumbs/mobile-03-toolshed-ipados.jpg" width="432" height="300" alt="Toolshed, iPadOS"></a>
  <a href="assets/demo/mobile-03-toolshed-android-tablet.png"><img src="assets/demo/thumbs/mobile-03-toolshed-android-tablet.jpg" width="432" height="300" alt="Toolshed, Android tablet"></a>
  <br><sub><b>Tablet</b> · Toolshed · iPad and Android tablet</sub>
</p>

<details>
<summary><sub>About these demos</sub></summary>

| **Oneshot design with Claude Code / Claude Sonnet 5.5** |
| :---: |

Download the full demo assets and resources: [demos.zip](https://github.com/user-attachments/files/36261548/demos.zip).

Nine fictional products designed with the `design-engine` skill and rendered at 2x from HTML. The web apps use matching single-viewport screenshots. Each desktop app is shown as a macOS and Windows pair; each mobile app has a phone pair and a separate tablet pair. Screenshots in each row are captured directly from matching browser viewports with each demo’s own background—no added image padding, stretching or cropping. Phone captures use a 560 × 1040 canvas and tablet captures use 1440 × 1000. Click an image for its full-size render.

Each platform variant shares only the brand layer and uses platform-specific chrome, navigation and type scales. Data is sample data. The Windows mockups use Selawik in place of Segoe UI Variable. Glass and Mica effects are CSS imitations. The renders were checked by scanner and by measurement in headless Chrome; visual verification remains incomplete.

</details>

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
curl -fsSL https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.sh | bash -s -- --version 2.7.1 --yes
```

PowerShell arguments use a script block:

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1))) -Agent claude-code,cursor -Project -Yes
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1))) -Version 2.7.1 -Yes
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

No commands. Describe the job and the skill picks the mode. Every run starts by detecting what already exists: `DESIGN.md`, its library in `docs/designs/`, then the code. It states the inventory in a few lines and reuses what it finds.

| you say | mode | you get |
|---|---|---|
| "Design a landing page for a tide planner for small-boat sailors." | `build-new` | direction, Final Prompt, `DESIGN.md`, Build Notes |
| "…and build it in SvelteKit." | `build-new` + build | the above, then code, then component and page checks |
| "Our SwiftUI settings screen looks off. Fix it." | `fix-part` | a scoped change on your existing tokens, before/after check |
| "Make our pricing page look like this screenshot." | `clone` | extracted palette, type, spacing; open-font swaps; offer to save it as a reference |
| "Make list-to-detail feel native." | `fix-part` (motion) | Motion Map: pattern, native API or token, reduced-motion version |
| "Continue with the billing screen." | `continue` | billing built from the components already in the library, then its files updated |

### Write a good request

Cover four things. Anything missing is asked in one batch. It never guesses what you want: when screens or features are unclear, you get 2–4 options to pick from. Every set of options comes with one marked as its recommendation, so you can answer in one word.

- **What:** page, screen, app, or one component.
- **Who and why:** audience and main action.
- **Where:** web, iOS/iPadOS, Android, macOS, Windows, GNOME, or KDE. Any language or framework.
- **What exists:** repo, URL, screenshot, or brand guide. An existing design is locked and extended, never replaced.

### New designs: pilot first

With no existing design, you reach a pilot in three questions at most: what to build, which direction, and whether the pilot is right. The direction is one pick between three bundles. Each bundle is a coherent look (reference lesson, palette, type, shape, density) grown from a different reading of your product's world, and each comes as a small sample page. Pick one, mix them, or pick two to see both as pilots.

Before the bundles, it checks what is current: official platform docs and shipped products first, trend articles only as a warning about what is becoming the default look. A style you name keeps its name; research only finds its current form.

The pilot is one or two screens, built before anything is written down. They are real code when you asked for a build, or an HTML preview when the request was design-only. The pilot also lists every optional icon in one small table, so you see where icons go before they ship. You confirm or adjust what you see; confirming writes `DESIGN.md` and the library.

### What it asks

- **Direction.** Three bundles for whatever your request and code leave open. Palettes are adapted from real products with the same logic, or built in; references come from the 45 built-in design languages; on native targets the platform's own system is the default. Anything already in your code stays fixed across all three.
- **Palette change.** On an existing design, 3–5 options fitted to your app, each as a swatch strip and a small sample page. Pick or mix.
- **Theme and the rest.** Asked in the same turn as the direction, and only what changes the result.

Accessibility target, localization/RTL, and platform deviation come up only when your request signals them. The target market is read from the product, never from where you live; with no signal it designs for a global audience.

### What it always does

- Follows the platform: Liquid Glass (iOS/iPadOS/macOS 26–27), Material 3 Expressive, WinUI 3 / Fluent 2, libadwaita, Kirigami.
- Motion: native transitions first, fitted to each screen's task, easy on the eyes, with reduced-motion versions.
- Keeps the accessibility floor: contrast, focus, keyboard, text scaling, reduced motion, target sizes, and state never shown by color alone.
- Makes it usable, not just distinctive: a conventional skeleton (navigation, forms, dialogs, undo, settings follow the platform) with a specific skin. Rules distilled from Krug, Nielsen, Norman, Shneiderman, Tognazzini, Laws of UX, Refactoring UI, Wroblewski, and Brignull: the trunk test, a self-evident primary path, obvious clickability, visible labels, errors that say how to fix them, feedback within 0.1 s / 1 s / 10 s, undo or a named confirmation for deletes, and every state designed. False persuasion (fake countdowns, invented scarcity, pre-checked consent, late costs) never ships, even on request.
- Fights AI slop as a loop, not a list: a brief with one signature from your product and the defaults it rejects, a plan check, then a gate on what was actually rendered (a zero-dependency scanner, screenshot tests, and three isolated reviewers: anti-slop, UX lens, and context alignment with your existing app). Results go into an anti-slop ledger in `DESIGN.md` that later sessions follow. Hard tells, such as one-sided borders, emoji icons, and invented proof, never ship unless you ask for them. Soft ones, such as purple gradients, cream and clay, and reflex fonts, stay only when you or your design chose them.
- Reads the target market: script and line height, density, what colors mean there (red is up in Chinese, Japanese, and Korean markets), local sign-in and payment, formats, and the legal floor. Starter notes ship for Japan, China, South Korea, Germany, and the UK; any other market is researched when needed. A place named as a mood never turns into national symbols as decoration.
- Easy on the eyes: three density levels (compact, regular, comfortable; regular is the web default), space inside components, readable text size and leading, and no pure black on pure white. The scanner measures the built result against the project's level, in the source and in the rendered page, so the rules carry no hard numbers.
- Icons only where they earn their place, from one set matched to the type, with names on every icon-only control and labels on navigation.
- After a build, checks every component (states, tokens, themes, motion, semantics, keyboard) and every page (accessibility tools, screenshot matrix, motion, a failure walk through errors, deletes, and back navigation). Anything that needs a device or a person is reported, and work that ships to real people gets a recommendation for a three-user think-aloud test.

### What it won't do

- Invent prices, metrics, testimonials, claims, or brand assets. Missing ones stay as labeled placeholders. Missing copy is drafted from the brief and marked `[draft copy]`, never lorem ipsum.
- Copy logos, trademarks, copy, imagery, or unlicensed fonts from references or cloned pages.
- Put secrets or customer data into an external prompt without your approval.
- Build unasked. Design-only requests end at the handoff.

### Your design memory

Your taste lives in `~/.design-engine/` (or `$DESIGN_ENGINE_HOME`), outside every project and outside the skill, so it works everywhere and survives updates:

```text
~/.design-engine/
├── memory.md       habits by scope: always, by app type, by market, by situation, never, open
├── index.md        one table of every saved entry, so only matching files are read
├── styles/         styles researched on the web and confirmed (or rejected)
├── trends/         dated trend snapshots
├── markets/        researched market notes
├── icons/          icon sets you chose
└── references/     designs saved from clone mode
```

Memory decides which option is recommended, never which one you get, and never lifts a floor or a Hard rule. Saves happen automatically and are listed at the end of each response with an undo line. Plain Markdown: edit it by hand any time.

### Unattended runs

On a schedule, or with no one answering, it builds nothing on an open decision. It prepares the options (with palette samples and pilot directions) and stops with them as questions. Work whose decisions are already settled, such as a screen on a confirmed library, continues.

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

It also checks icons (icon-only controls with no name, two icon sets in one project, unlabeled tab and navigation bars, Lucide by reflex) and, when `DESIGN.md` says `Text direction: ltr + rtl`, physical left/right properties.

It reads exceptions from your `DESIGN.md` ledger (`` - `font-reflex`: Inter — brand font · locked · 2026-12-12 ``) or from an inline `slop-ok: <rule>` comment. Floor rules (target size, color-only state, false persuasion) can't be excepted: an inline `slop-ok: <rule> — <reason>` only records a false positive of the detector.

### The design library

```text
DESIGN.md                    every token value + indexes + anti-slop ledger (Google Labs spec)
docs/designs/
├── color-palette.md         roles, sources, contrast, platform mapping
├── typography.md · layout.md · motion.md   (elevation, shapes, iconography with the Icon Plan when they need a file)
├── components/<name>.md     anatomy, variants, states, motion, native equivalent, used in
├── screens/<name>.md        purpose, structure, components, states, Motion Map, status
└── previews/                pilot and design-only previews
```

Library files reference tokens and never redefine them. A later session opens `DESIGN.md`, then only the files its task needs. Screens move from planned to designed, built, and verified, so "continue" knows what is next.

## Layout

```text
skills/design-engine/
├── SKILL.md          entry: modes, platforms, workflow, routing
├── scripts/          slop-scan.mjs (zero-dependency tell and UX-rule scanner), measure.mjs (rendered values for it, needs Playwright)
└── references/       loaded on demand
    ├── modes/        fix-part, clone
    ├── platforms/    web, ios-ipados, android-m3e, macos, windows-winui, gnome-adwaita, kde-kirigami, cross-platform
    ├── layouts/      web page-structure archetypes
    ├── brands/       reference tokens, each with a Verified as of line
    ├── markets/      ja-jp, zh-cn, ko-kr, de-de, en-gb starter notes
    ├── variants/     event, donation, booking, onboarding, community
    ├── design-library.md · library-templates.md
    ├── direction.md · palette.md · motion.md · anti-slop.md · slop-gate.md · copy.md · shared-intake.md
    ├── comfort.md · iconography.md · trends.md · markets.md · user-store.md
    ├── ux-principles.md · review-agents.md · forms.md
    ├── existing-design.md · design-references.md · output-contract.md
    ├── component-checklist.md · verification.md · design-md-template.md
    └── <experience>.md   personal, marketing, application-ui, ecommerce, content-docs, ai-chat, email, mobile-app, desktop-app, redesign
```

Maintainers: release checks live in [`evals/`](evals/README.md); changes are in [CHANGELOG.md](CHANGELOG.md).

## License

[GPL-3.0](LICENSE)
