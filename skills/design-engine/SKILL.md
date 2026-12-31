---
name: design-engine
description: Design, redesign, fix or review a UI, screen, page or app for web, iOS, Android, macOS and Windows (email, GNOME, KDE and Qt in the plugin or with the full edition). Use it to sketch something new, fix or restyle one part, match a URL, screenshot or app, give a product a new look, or critique and score a design. Gives only the output the user wants, such as the changed code, a mockup, a prompt or a DESIGN.md. Not for implementing a complete spec as written.
license: GPL-3.0
metadata:
  version: "4.3.0"
---

# Design Engine

Paths are skill-relative. Commands run from the user's project: `<skill-dir>` is the folder that holds this file.

Contents: Start · Mode · Continue · App type and targets · Surface · Route line · Load batches

## Start

No request: ask in one line what to design, change or review, naming the modes, and load nothing first. A brief from another skill is the request: `intake/host.md → Called by another skill`.

**A small fix** (one existing part, a clear goal, nothing new): `modes/part.md` with its own batch, and none of the steps below.

1. Classify, Mode to Surface, plus scope: screens, features, the part and its boundary (`intake/request.md → Intent or craft`), and the output (`intake/output.md`). Unclear points join the routing question (`intake/request.md → Turns`).
2. One call: stage 1 batch plus `DESIGN.md`, `docs/DESIGN.md`, `design/DESIGN.md`, `docs/designs/`, token and theme files. `intake/request.md → Detect` finds more: one more batch.
3. Report the inventory (`intake/request.md → Inventory`), then ask.

**Extras.** `extras/index.md` in this folder is the full edition: read it in stage 1, except for `part`; it adds files to the batches below. Found two folders up instead, as the plugin has it: only its → Plugin section applies. In neither place: core. A request for an extra you don't have (an email, a GNOME, KDE or Qt look, a medium or heavy review, a component sheet, a file per component) gets one line that says so, then the best that core can do.

## Mode

- `sketch` (`modes/sketch.md`): new page, screen or app, no design yet. "Just the prompt" or "just a DESIGN.md": design-only, stop after the handoff.
- `part` (`modes/part.md`): "fix this button", "more space in this card". Unsure if it is small: `tune`.
- `tune` (`modes/tune.md`): change, fix, restyle or add one component, section or screen in an existing product. Scopes: `tune · color`, `tune · motion`, `tune · density`, `tune · icons`, `tune · market` ("it's for Germany"), `tune · stress` ("make it survive real data").
- `mirror` (`modes/mirror.md`): "make it look like <URL / screenshot / app>", "extract this design".
- `continue` (Continue): "continue", "next screen", "add the X screen", a pending pilot.
- `reshape` (`modes/reshape.md`): a new look for the whole product; `reshape · screen`: for one screen only.
- `review` (`modes/review.md`): critique, audit, score; no build.

"Redesign" with no depth: `intake/request.md → Redesign`. Unsure `sketch` or `tune` before detection: both mode files in stage 1.

## Continue

By detected state (`intake/request.md → State`); batches follow the resolved mode. A new screen in a confirmed library or code-only design routes here too; `sketch` only if the user gives it its own direction, shell kept unless reopened.

- New design: `sketch` from the start.
- Code-only design: `tune` on the requested screen.
- Pilot pending: `sketch` at the pilot, recorded direction; none picked: at the direction pick. A reshape's pilot (`previews/direction.md`, or a draft that says so): `modes/reshape.md` too.
- Named screen `planned` in the Screens index, or not in it: `tune` (`modes/tune.md → New screen`); build it when asked.
- Named screen `designed`, `built`, `verified` or `code only`: `tune` to finish or change it.
- No screen named: `tune`, asking which planned screen (`modes/tune.md → Next screen`).

## App type and targets

One or more; several types or OS targets: multi-target.

- **web**: browser page or app, PWA, any web framework: `platforms/web/basics.md`, `platforms/web/responsive.md`.
- **mobile**: iPhone, iPad, Android phone, tablet or foldable, native or hybrid: `products/mobile-app.md`, `platforms/ios/look.md` and/or `platforms/android/look.md`.
- **desktop**: native window on macOS or Windows: `products/desktop-app.md`, per target `platforms/macos/look.md`, `platforms/windows/look.md`.
- **email**: marketing, newsletter or transactional: an extra (Start).
- **anything else** (watch, TV, car, kiosk, a device nobody listed): `products/unknown-device.md`. Never refused, never an invented number.

Guards:
- Responsive web on a phone: web, mobile-first, not mobile. Browser dashboard: web (application), not desktop.
- Electron or Tauri: desktop for window and chrome, web for content; both profiles.
- Language and framework never change the type, only the API section. Flutter, React Native, Compose Multiplatform, MAUI: targets shipped decide.

## Surface

Web only, exactly one.

- `products/web/personal.md`: personal site, portfolio.
- `products/web/marketing.md`: marketing, product or conversion site.
- `products/web/application.md`: web app, dashboard, admin panel, internal tool. No hero questions unless the screen holds a product intro. Work with records all day (ERP, CRM, HR, finance, stock, cases): `products/web/line-of-business.md` too.
- `products/web/commerce.md`: e-commerce, marketplace, real estate, job board, directory.
- `products/web/content.md`: blog, editorial, docs, knowledge base, changelog.
- `products/web/ai-chat.md`: AI chat, assistant, agent interface. A page promoting an AI product is marketing.

Two surfaces: use the one governing the designed surface, say so; borrow only the other's Required context, never its catalog.

## Route line

The inventory's first line; a statement, not a question. `load N files`: stage 1, without SKILL.md and project files.

```text
Route: part · web · load 3 files
Route: tune · color · web · application · confirmed library · output: result · load 14 files
Route: sketch · web · content · new design · output: unclear · load 12 files
```

## Load batches

- A stage is one parallel call at its start, never file by file; over the host's read limit (`intake/host.md`): two or three calls. Stage 1 always adds `rules/base.md`, `rules/numbers.md`, `intake/request.md`, `intake/host.md`, `intake/output.md`.
- `part` takes its own line only: not these additions, the bullets or the cases.
- **Later stages:** the open mode file → Load.
- No skill file outside the route's batches; none twice. Brackets limit a file to that case.
- **Profile:** every target's profile files, whatever the look, plus `platforms/multi-target.md` for a native target or several targets. **Surface:** the routed file, plus the Required context of a borrowed surface.
- **Check:** `checks/quick-check.md`, `platforms/duties/all.md` and the target's `platforms/duties/web.md`, `platforms/duties/mobile.md` or `platforms/duties/desktop.md`. A mirror report and a `tune` of color, copy or icons alone: no duties.
- **Preview files**, when a preview draws a native screen: `platforms/<os>/frame.md` per target; `platforms/device-frames.md` for a device frame.
- **Kind and flow:** match the product in `products/index.md`, then read that one heading of `products/kinds/web.md`, `products/kinds/mobile.md`, `products/kinds/desktop.md` or `products/flows.md`.
- **States only:** the surface's Required states, Watch for and the slop guard of the archetype in use, whichever it has.

| case | files |
|---|---|
| DESIGN.md, a library folder or design in code found | `intake/project.md` |
| native target with an open look, or reshape reopens it; never in `review` | `intake/look.md` |
| look question answered with a reference | `modes/mirror.md` |
| web, default look applies (`intake/look.md` → Look question) | `platforms/web/look.md` |
| `tune · color`, `tune · density`, color the only open slot, or mirror | `direction/palette-change.md` |
| work tool with records (Surface) | `products/web/line-of-business.md` |
| target with no profile (App type) | `products/unknown-device.md` |
| "stress test", "edge cases", "will it hold up", `tune · stress` | `checks/stress.md` |
| DESIGN.md written or shown, its draft and exception lines included | `delivery/design-md.md` |

### Stage 1

- **part**: `modes/part.md`, `rules/base.md`, `rules/numbers.md`
- **sketch** (steps 1–3): `modes/sketch.md`, `products/index.md`, profile, surface, `intake/market.md` (new design or unsettled market), `products/web/page-structures.md` (web, page structure open)
- **tune**: `modes/tune.md`, `products/index.md` (new screen), profile, surface (States only), `elements/components.md` (part adds to the shell), the scope's file: `direction/palette.md` and `rules/anti-slop.md` and `rules/usability.md` (color), `rules/comfort.md` (density), `elements/motion.md` and `platforms/web/motion.md` (motion), `elements/icons.md` (icons), `intake/market.md` (market, or a market-bound part whose market the user has not settled). After DESIGN.md: the target's design files, one batch (`intake/project.md → Load`)
- **mirror**: `modes/mirror.md`
- **reshape**: `modes/reshape.md`, `modes/sketch.md`, `products/index.md`, profile, surface, `elements/icons.md` (icon choice), `intake/market.md` (unsettled market)
- **review**: `modes/review.md`, `products/index.md`, profile, surface (States only)
