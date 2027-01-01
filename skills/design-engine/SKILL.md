---
name: design-engine
description: Design, redesign, fix or review a UI, screen, page or app for web, iOS, Android, macOS, Windows, TV, games, terminals, browser extensions and apps inside other apps such as Shopify, Telegram or ChatGPT. Use it to sketch something new, build the next screen, fix or restyle a part, compare versions, match a URL or screenshot, give a product a new look, critique a design, stress-test it with real data or check that it is ready to ship. It works from the project's own code, components and DESIGN.md. Gives only the output wanted, such as changed code, a mockup, a prompt or a DESIGN.md. Not for implementing a complete spec as written.
license: GPL-3.0
metadata:
  version: "5.4.7"
---

# Design Engine

Paths are skill-relative. Commands run from the user's project: `<skill-dir>` is the folder that holds this file.

Contents: Start · Mode · App type and targets · Surface · Route line · Load batches

## Start

No request: ask in one line what to design, change or review, naming the modes, and load nothing first. A brief from another skill is the request: `intake/host.md → Called by another skill`.

**A small fix** (one existing part, a clear goal, nothing new): `modes/part.md` with its own batch, and none of the steps below.

1. Classify, Mode to Surface, plus scope: screens, features, the part and its boundary (`intake/request.md → Intent or craft`), and the output (`intake/host.md` → Output). Unclear points join the routing question (`intake/request.md → Turns`).
2. One call: stage 1 batch plus `DESIGN.md`, `docs/DESIGN.md`, `design/DESIGN.md`, `docs/designs/`, token and theme files. `intake/request.md → Detect` finds more: one more batch.
3. Report the inventory (`intake/request.md → Inventory`), then ask.

**Extras.** `extras/index.md` in this folder is the full edition: read it in stage 1, except for `part`; it adds files to the batches below. Found two folders up instead, as the plugin has it: only its → Plugin section applies. In neither place: core. A request for an extra you don't have (an email, a GNOME, KDE or Qt look, a medium or heavy review, a component sheet, a file per component) gets one line that says so, then the best that core can do.

## Mode

- `sketch` (`modes/sketch.md`): new page, screen or app, no design yet. "Just the prompt" or "just a DESIGN.md": design-only, stop after the handoff.
- `part` (`modes/part.md`): "fix this button", "more space in this card". Unsure if it is small: `part`, whose first step finds out.
- `tune` (`modes/tune.md`): change, fix, restyle or add one component, section or screen in an existing product. Scopes, as `tune · <scope>`: `color`, `motion`, `density`, `icons`, `market`, `stress`, `order`, `finish`, `unify`, `versions` (their words: `intake/request.md` → Plain words).
- `mirror` (`modes/mirror.md`): "make it look like <URL / screenshot / app>", "extract this design". "An alternative to <app>" is `sketch`: what it does, not how it looks.
- `continue`: "continue", "next screen", "add the X screen", a pending pilot. The state found picks the mode, its files in one more batch: `intake/request.md` → Continue.
- `reshape` (`modes/reshape.md`): a new look for the whole product; `reshape · screen`: for one screen only.
- `review` (`modes/review.md`): critique, audit, "what is still open"; no build.

"Redesign" with no depth: `intake/questions.md → Redesign`. Unsure `sketch` or `tune` before detection: both mode files in stage 1.

## App type and targets

One or more.

- **web**: browser page or app, PWA: `platforms/web/basics.md`, `platforms/web/responsive.md`.
- **mobile**: iPhone, iPad, Android phone, tablet or foldable, native or hybrid: `products/mobile-app.md`, `platforms/ios/look.md` and/or `platforms/android/look.md`.
- **desktop**: native window on macOS or Windows: `products/desktop-app.md`, per target `platforms/macos/look.md`, `platforms/windows/look.md`.
- **email**: marketing, newsletter or transactional: an extra (Start).
- **inside another app**: browser extension, Shopify, Claude, ChatGPT or mini app, site widget: `products/hosted-app.md`.
- **game**: `products/game.md`. **TV**: `platforms/tv/look.md`. Both: `products/focus-app.md`.
- **terminal**: full-screen or command line: `products/terminal-app.md`.
- **anything else** (watch, car, kiosk): `products/unknown-device.md`. Never refused, never an invented number.

Guards:
- Responsive web on a phone, browser dashboard: web.
- Electron or Tauri: desktop chrome, web content; both profiles.
- Framework never changes the type (Flutter, React Native, MAUI): targets shipped decide.

## Surface

Web only, exactly one.

- `products/web/personal.md`: portfolio, personal site.
- `products/web/marketing.md`: marketing or product site.
- `products/web/application.md`: web app, dashboard, admin panel, internal tool. No hero questions unless the screen holds a product intro. Work with records all day (ERP, CRM, HR, finance, stock, cases): `products/web/line-of-business.md` too.
- `products/web/commerce.md`: shop, marketplace, real estate, job board, directory.
- `products/web/content.md`: blog, editorial, docs, knowledge base, changelog.
- `products/web/ai-chat.md`: AI chat, agent interface. A page about one: marketing.

Two surfaces: use the one that governs the design, say so; borrow only the other's Required context, never its catalog.

## Route line

The inventory's first line. `load N files`: stage 1, without SKILL.md and project files.

```text
Route: part · web · load 3 files
Route: tune · color · web · application · confirmed library · output: result · load 12 files
Route: sketch · web · content · new design · look: playful · output: result, whole app · load 13 files
```

## Load batches

- A stage is one parallel call at its start, never file by file; over the host's limit (`intake/host.md`): two or three. Stage 1 always adds `rules/base.md`, `rules/numbers.md`, `intake/request.md`, `intake/host.md`.
- `part` takes its own line only: not these additions, the bullets or the cases.
- **Later stages:** the open mode file → Load.
- No skill file outside the route's batches; none twice. Brackets limit a file to that case.
- **Profile:** every target's profile files, whatever the look (inside another app, game, TV, terminal: that file → Loads decides surface and check too), plus `platforms/multi-target.md` for a native target or several targets. **Surface:** the routed file, plus the Required context of a borrowed surface.
- **Check:** `checks/quick-check.md`, `platforms/duties/all.md` and the target's `platforms/duties/web.md`, `platforms/duties/mobile.md` or `platforms/duties/desktop.md`. A mirror report and a `tune` of color, copy or icons alone: no duties. Color alone: no surface and no `platforms/web/responsive.md` either.
- **Preview files**, when a preview draws a native screen: `platforms/<os>/frame.md` per target; `platforms/device-frames.md` for a device frame.
- **Comparison, kind and flow:** match them in `products/index.md`, then read only that heading of `products/comparison.md`, `products/kinds/web.md`, `products/kinds/mobile.md`, `products/kinds/desktop.md` or `products/flows.md`.
- **Layouts**, page structure open: the surface's heading of `products/web/layouts.md`.
- **States only:** the surface's Required states and Watch for, whichever it has.

| case | files |
|---|---|
| DESIGN.md, a library folder or design in code found | `intake/project.md` |
| a choice still open: options, level, redesign depth | `intake/questions.md` |
| native target with an open look, or reshape reopens it; never in `review` | `intake/look.md` |
| look question answered with a reference | `modes/mirror.md` |
| web, default look applies (`intake/look.md` → Look question) | `platforms/web/look.md` |
| `tune · color`, `tune · density`, color the only open slot, or mirror | `direction/palette-change.md` |
| work tool with records (Surface) | `products/web/line-of-business.md` |
| personal, marketing, commerce or content page | `rules/website-tells.md` |
| iPad, iPhone Duo, Android fold, tablet or laptop, or a resizable window in scope | the target's `platforms/ios/large.md`, `platforms/android/large.md` |
| device with no profile | `products/unknown-device.md` |
| money, addresses, law, script or the product's language depends on a country, or a product signal names one (`intake/request.md` → Market signals) | `intake/market.md` |
| `sketch` or `reshape`: the request or DESIGN.md names a look, a mood or a period ("retro", "playful"), or people make something in it (camera, photo, music, drawing, writing) | `direction/character.md` |
| "stress test", "will it hold up", `tune · stress` | `checks/stress.md` |
| DESIGN.md changed or shown, draft and exception lines too | `delivery/design-md.md`; new: `delivery/design-md-template.md` too |

### Stage 1

- **part**: `modes/part.md`, `rules/base.md`, `rules/numbers.md`
- **sketch** (steps 1–3): `modes/sketch.md`, `products/index.md`, profile, surface, `products/web/page-structures.md` (web, page structure open)
- **tune**: `modes/tune.md`, `products/index.md` (new screen), profile, surface (States only), `elements/components.md` (part adds to the shell), the scope's file: `direction/palette.md` and `rules/anti-slop.md` and `rules/usability.md` (color), `rules/comfort.md` (density), `elements/motion.md` and `platforms/web/motion.md` (motion), `elements/icons.md` (icons), `direction/pick.md` (icons, no set yet), `intake/market.md` (market, or a market-bound part whose market the user has not settled). After DESIGN.md: the target's design files, one batch (`intake/project.md → Load`)
- **mirror**: `modes/mirror.md`
- **reshape**: `modes/reshape.md`, `modes/sketch.md`, `products/index.md`, profile, surface, `elements/icons.md` (icon choice), `intake/market.md` (unsettled market)
- **review**: `modes/review.md`, `products/index.md`, profile, surface (States only)
