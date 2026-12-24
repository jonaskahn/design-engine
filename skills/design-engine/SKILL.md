---
name: design-engine
description: Design user interfaces for web, mobile, desktop and email. Use it to sketch a new page, screen or app; change, restyle or add one part of an existing product; make a design look like a URL, screenshot or app; give a screen or a whole product a new look; or critique and score a UI. Covers browsers, iOS, Android, macOS, Windows and email clients (GNOME, KDE and Qt with the full edition). Reads the request and the project first, asks only what changes the result, then gives only the output the user wants, such as the changed screen, an HTML mockup, a prompt for another tool, or a DESIGN.md. Not for implementing a complete spec as written.
license: GPL-3.0
metadata:
  version: "3.4.2"
---

# Design Engine

Paths are skill-relative. Commands run from the user's project: `<skill-dir>` is the folder that holds this file.

Contents: Start · Mode · Continue · App type and targets · Surface · Route line · Load batches

## Start

No request: ask in one line what to design, change or review, and load nothing first.

1. Classify, Mode to Surface, plus scope: screens, features, the part and its boundary (`intake/request.md → Intent or craft`), and the output (`intake/output.md`). Unclear points join the routing question (`intake/request.md → Turns`).
2. One call: stage 1 batch plus `DESIGN.md`, `docs/DESIGN.md`, `design/DESIGN.md`, `docs/designs/`, token and theme files. `intake/request.md → Detect` finds more: one more batch.
3. Report the inventory (`intake/request.md → Inventory`), then ask.

**Extras.** `extras/index.md` exists: read it in stage 1; it adds files to the batches below. Not there: this is the core edition. A request that needs an extra (GNOME, KDE or Qt look, a medium or heavy review, a component sheet, a file per component) gets one line that says so, then the best that core can do.

## Mode

- `sketch` (`modes/sketch.md`): new page, screen or app, no design yet. "Just the prompt" or "just a DESIGN.md": design-only, stop after the handoff.
- `tune` (`modes/tune.md`): change, fix, restyle or add one component, section or screen in an existing product. Scopes: `tune · color`, `tune · motion`, `tune · density`, `tune · icons`, `tune · market` ("it's for Germany").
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
- **email**: marketing, newsletter or transactional: `products/email.md`, `platforms/email/look.md`.
- **watch, TV**: not supported yet.

Guards:
- Responsive web on a phone: web, mobile-first, not mobile. Browser dashboard: web (application), not desktop.
- Electron or Tauri: desktop for window and chrome, web for content; both profiles.
- Language and framework never change the type, only the API section. Flutter, React Native, Compose Multiplatform, MAUI: targets shipped decide.

## Surface

Web only, exactly one.

- `products/web/personal.md`: personal site, portfolio.
- `products/web/marketing.md`: marketing, product or conversion site.
- `products/web/application.md`: web app, dashboard, admin panel, internal tool. No hero questions unless the screen holds a product intro.
- `products/web/commerce.md`: e-commerce, marketplace, real estate, job board, directory.
- `products/web/content.md`: blog, editorial, docs, knowledge base, changelog.
- `products/web/ai-chat.md`: AI chat, assistant, agent interface. A page promoting an AI product is marketing.

Two surfaces: use the one governing the designed surface, say so; borrow only the other's Required context, never its catalog.

## Route line

The inventory's first line; a statement, not a question. `load N files`: stage 1, without SKILL.md and project files.

```text
Route: tune · color · web · application · confirmed library · output: result · load 11 files
Route: sketch · web · content · new design · output: unclear · load 10 files
```

## Load batches

- A stage is one parallel call at its start, never file by file; over the host's read limit (`intake/host.md`): two or three calls. Stage 1 always adds `rules/base.md`, `intake/request.md`, `intake/host.md`, `intake/output.md`.
- No skill file outside the route's batches; none twice. Brackets limit a file to that case.
- **Profile:** every target's profile files, whatever the look, plus `platforms/multi-target.md` for a native target or several targets. **Surface:** the routed file, plus the Required context of a borrowed surface.
- **Check:** `checks/quick-check.md`, `platforms/duties/all.md` and the target's `platforms/duties/web.md`, `platforms/duties/mobile.md`, `platforms/duties/desktop.md` or `platforms/duties/email.md`. A mirror report and a `tune` of color, copy or icons alone: no duties.
- **Preview files**, when a preview draws a native screen: `platforms/<os>/frame.md` per target; `platforms/device-frames.md` for a device frame.
- **States only:** the surface's Required states, Watch for and the slop guard of the archetype in use, whichever it has.
- Email drops `elements/motion.md`, `products/web/page-structures.md` and `checks/app-tells.md`; its tells: `platforms/email/look.md`.

| case | files |
|---|---|
| DESIGN.md, a library folder or design in code found | `intake/project.md` |
| native target with an open look, or reshape reopens it; never in `review` | `intake/look.md` |
| look question answered with a reference | `modes/mirror.md` |
| web, default look applies (`intake/look.md` → Look question) | `platforms/web/look.md` |
| `tune · color`, `tune · density`, color the only open slot, or mirror | `direction/palette-change.md` |
| DESIGN.md written or shown, its draft and exception lines included | `delivery/design-md.md` |

### sketch

- **1 Route** (steps 1–3): `modes/sketch.md`, profile, surface, `intake/market.md` (new design or unsettled market), `products/web/page-structures.md` (web, page structure open)
- **2 Direction** (steps 4–7): `direction/brief.md`, `direction/range.md`, `direction/pick.md`, `direction/palette.md`, `rules/anti-slop.md`, `direction/plan-check.md`, `rules/comfort.md`, `elements/icons.md`, `rules/usability.md`, preview files (native, sample pages asked)
- **3 Pilot** (steps 8–11): `rules/build.md`, `elements/motion.md`, `platforms/web/motion.md` (web), `elements/copy.md`, `elements/components.md`, `elements/forms.md` (pilot screen takes input), `checks/app-tells.md`, check, preview files (native). Resumed here without stage 2: also `rules/anti-slop.md`, `rules/comfort.md`, `elements/icons.md`, `rules/usability.md`. At confirmation, or with no pilot: `delivery/handoff.md`. No pilot and no build: only the motion, copy, duties and handoff files
- **4 Verify** (steps 12–13): `elements/forms.md` (new screen takes input); rest loaded

### tune

- **1 Route**: `modes/tune.md`, profile, surface (States only), `elements/components.md` (part adds to the shell), the scope's file: `direction/palette.md`, `rules/anti-slop.md` and `rules/usability.md` (color), `rules/comfort.md` (density), `elements/motion.md` and `platforms/web/motion.md` (motion), `elements/icons.md` (icons), `intake/market.md` (market, or a market-bound part whose market the user has not settled). After DESIGN.md: the target's design files, one batch (`intake/project.md → Load`)
- **3 Build**: `rules/build.md`, `rules/anti-slop.md`, `rules/usability.md`, `elements/components.md`, `elements/copy.md` (text added or edited), `rules/comfort.md` (spacing or type changes), `elements/forms.md` (part takes input), `elements/motion.md` and `platforms/web/motion.md` (part moves, or a new screen; not email), `elements/icons.md` (part places icons, or a new screen), `checks/app-tells.md`, check, `delivery/handoff.md`, preview files (design-only native preview)
- **4 Verify**: rest loaded

### mirror

- **1 Route**: `modes/mirror.md`
- **2 Extract and report**: `platforms/web/responsive.md` (live URL), `elements/motion.md` (Motion Map), `direction/palette.md`, `rules/anti-slop.md`, `rules/usability.md`, `checks/app-tells.md`, check, profile (native app screenshot)
- **3–4**: after both picks: the next mode's batches from its stage 1, minus files already loaded

### reshape

- **1 Route**: `modes/reshape.md`, `modes/sketch.md`, profile, surface, `elements/icons.md` (icon choice), `intake/market.md` (unsettled market)
- **2–4**: sketch stages 2–4 (its steps 4–13), reopened slots only. Web structure reopened: `products/web/page-structures.md` joins stage 2

### review

- **1 Route**: `modes/review.md`, profile, surface (States only)
- **3–4 Check and report**: `checks/app-tells.md`, `rules/anti-slop.md`, `rules/usability.md`, `elements/copy.md`, `elements/forms.md` (a judged screen takes input), `elements/icons.md`, check
