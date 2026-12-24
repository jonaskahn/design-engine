---
name: design-engine
description: Design user interfaces for web, mobile, desktop and email. Use it to sketch a new page, screen or app; change, restyle or add one part of an existing product; make a design look like a URL, screenshot or app; overhaul a product's look; or critique and score a UI. Covers browsers, iOS, Android, macOS, Windows, GNOME, KDE, Qt and email clients. Reads the request and the project first, asks only what changes the result, then gives a platform-correct direction, a DESIGN.md library, a reusable prompt and builds checked on the rendered screen. Not for implementing a complete spec as written.
license: GPL-3.0
metadata:
  version: "3.4.2"
---

# Design Engine

Paths are skill-relative. Commands run from the user's project: `<skill-dir>` is the folder that holds this file.

Contents: Start · Mode · Continue · App type and targets · Surface · Variant · Kind · Route line · Load batches

## Start

No request: ask in one line what to design, change or review, and load nothing first.

1. Classify, Mode to Kind, plus scope: screens, features, the part and its boundary (`intake/request.md → Intent or craft`). Unclear points join the routing question (`intake/request.md → Turns`).
2. One call: stage 1 batch plus `DESIGN.md`, `docs/DESIGN.md`, `design/DESIGN.md`, `docs/designs/`, token and theme files. `intake/request.md → Detect` extras: one more batch.
3. Report the inventory (`intake/request.md → Inventory`), then ask.

## Mode

- `sketch` (`modes/sketch.md`): new page, screen or app, no design yet. "Just the prompt" or "just a DESIGN.md": design-only, stop after the handoff.
- `tune` (`modes/tune.md`): change, fix, restyle or add one component, section or screen in an existing product. Scopes: `tune · color`, `tune · motion`, `tune · density`, `tune · icons`, `tune · market` ("it's for Germany").
- `mirror` (`modes/mirror.md`): "make it look like <URL / screenshot / app>", "extract this design".
- `continue` (Continue): "continue", "next screen", "add the X screen", a pending pilot.
- `reshape` (`modes/reshape.md`): full visual overhaul of an existing experience.
- `review` (`modes/review.md`): critique, audit, score; no build.

Unsure `sketch` or `tune` before detection: both mode files in stage 1.

## Continue

By detected state (`intake/request.md → State`); batches follow the resolved mode. A new screen in a confirmed library or code-only design routes here too; `sketch` only if the user gives it its own direction, shell kept unless reopened.

- New design: `sketch` from the start.
- Code-only design: `tune` on the requested screen, with backfill.
- Pilot pending: `sketch` at the pilot, recorded direction; none picked: at the direction pick. A reshape's pilot (`previews/direction.md`, or a draft that says so): `modes/reshape.md` too.
- Named screen `planned` in the Screens index, or not in it: `tune` (`modes/tune.md → New screen`); build it when asked.
- Named screen `designed`, `built`, `verified` or `code only`: `tune` to finish or change it.
- No screen named: `tune`, asking which planned screen (`modes/tune.md → Next screen`).

## App type and targets

One or more; several types or OS targets: multi-target.

- **web**: browser page or app, PWA, any web framework: `platforms/web/basics.md`, `platforms/web/responsive.md`.
- **mobile**: iPhone, iPad, Android phone, tablet or foldable, native or hybrid: `products/mobile-app.md`, `platforms/ios/look.md` and/or `platforms/android/look.md`, plus `extras/platforms/qt/look.md` for Qt.
- **desktop**: native window on macOS, Windows, GNOME or KDE: `products/desktop-app.md`, per target `platforms/macos/look.md`, `platforms/windows/look.md`, `extras/platforms/gnome/look.md` or `extras/platforms/kde/look.md`, plus `extras/platforms/qt/look.md` for Qt.
- **email**: marketing, newsletter or transactional: `products/email.md`, `platforms/email/look.md`.
- **watch, TV**: not supported yet (`extras/products/planned.md`).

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

## Variant

0 or 1, only with a listed host.

- `extras/products/flows/event-page.md` (marketing): event or conference page.
- `extras/products/flows/nonprofit-donation.md` (marketing, commerce): nonprofit or donation page.
- `extras/products/flows/booking.md` (marketing, application, mobile): booking or reservation flow.
- `extras/products/flows/saas-onboarding.md` (application, marketing, mobile, desktop): SaaS onboarding and empty states.
- `extras/products/flows/community-social.md` (application, content, mobile): community, social, forum.

## Kind

0 or 1, any type, when a heading names the product. It adds to the surface and variant, never replaces them (`extras/products/web-kinds.md → How a kind works`). Grep `extras/products/<type>-kinds.md` for `## ` headings with the project reads (email: none); load one match only. No match: no kind, nothing else changes. Two fit: name both in the routing question.

## Route line

The inventory's first line; a statement, not a question. `load N files`: stage 1, without SKILL.md and project files.

```text
Route: tune · color · web · application · confirmed library · load 10 files
Route: sketch · web · content · kind: Status page · new design · load 9 files
```

## Load batches

- A stage is one parallel call at its start, never file by file. Stage 1 always adds `rules/base.md`, `intake/request.md`, `intake/host.md`, `intake/output.md`.
- No skill file outside the route's batches; none twice. Brackets limit a file to that case.
- **Profile:** every target's profile files, whatever the look, plus `platforms/multi-target.md` for a native target or several targets. **Surface**, **variant**, **kind:** the routed file or heading, plus the Required context of a borrowed surface.
- **Quick check:** `checks/quick-check.md` wherever `extras/checks/gate.md` loads.
- **Look and contract**, with `extras/checks/gate.md` (mirror report: neither; light `review`: only `extras/checks/review/look.md` and `platforms/duties/all.md`): `extras/checks/review/look.md`, `platforms/duties/all.md` and the target's `platforms/duties/web.md`, `platforms/duties/mobile.md`, `platforms/duties/desktop.md` or `platforms/duties/email.md`. `tune` that builds a flow, form, state or new screen: the contract already at stage 3.
- **Preview files**, when a preview draws a native screen: `platforms/<os>/frame.md` or `extras/platforms/<os>/frame.md` per target; `platforms/device-frames.md` for a device frame.
- **States only:** the surface's Required states, Watch for and the slop guard of the archetype in use, whichever it has.
- **Market note:** `extras/markets/<locale>.md`, only when the task touches formats, script, type or color meaning.
- **Case files:** the table below, in every mode. Load one only in its case, with that stage or beside the file that names it.
- Never read: `extras/platforms/<os>/tokens.json` (the probe reads it), except the one group a platform file cites while drawing a preview. `extras/references/brands/<slug>.tokens.json`: only at lock-in (`extras/references/lock-in.md`). `extras/checks/review/prompts/`: only the one being sent. `extras/rules/psychology.md`, `extras/rules/perception.md`: only inside their reviewer's packet, never by the builder.
- Email drops `elements/motion.md`, `products/web/page-structures.md` and `checks/app-tells.md`; its tells: `platforms/email/look.md`.

| case | files |
|---|---|
| any web lookup (fact, palette, market, trend, kind, reference), file stale, `review` at medium or heavy, "research first" | `extras/intake/research.md` |
| DESIGN.md missing or leaving values open, code present | `intake/project.md` |
| native target with an open look, or reshape reopens it; never in `review` | `intake/look.md` |
| look question answered with a reference | `modes/mirror.md` |
| web, default look applies (`intake/look.md` → Look question) | `platforms/web/look.md` |
| cross-platform framework in use | `extras/platforms/frameworks.md` |
| market without starter note, note written or refreshed, Nastaliq script, place named as a mood | `extras/markets/research.md` |
| motion override, controls, accessibility or localization gate open | `extras/direction/option-lists-gated.md` |
| trend snapshot older than about 3 months | `extras/direction/trends-research.md` |
| `tune · color`, `tune · density`, color the only open slot, or mirror | `direction/palette-change.md` |
| reference **Recommended** in a bundle, or locked | `extras/references/lock-in.md` |
| reference saved | `extras/references/entry-format.md` |
| native target, not `review` | `extras/elements/icons-native.md` |
| native component drawn or built | `extras/elements/components-native.md` |
| native target previewed, built or running | `extras/checks/verify-native.md` |
| native target, at a gate or review | `extras/checks/review/native.md` |
| native target, app or build runs | `extras/checks/capture-native.md` |
| Android, Windows, GNOME or KDE preview or build draws a part listed in the file | `extras/platforms/<os>/parts.md` |
| native build asked, or a native Final Prompt with a Motion Map | `extras/platforms/<os>/build.md` |
| Qt style other than Fusion or native | `extras/platforms/qt/styles.md` |
| macOS app supports touch | `extras/platforms/macos/changes.md` → Touch input |
| file refresh or release check (KDE: no file) | `extras/platforms/<os>/changes.md` with `extras/intake/research.md` |
| probe runs and the screen has no spec yet | `extras/delivery/templates/probe-spec.md` |
| probe units, a finding or an exit code needs its meaning | `extras/scripts/probe/README.md` |
| DESIGN.md written or shown, its draft and exception lines included | `delivery/design-md.md` |
| library file written | `extras/delivery/templates/library-files.md` |
| email target | `extras/checks/gate-limits.md` |
| comfort finding reported or waived | `extras/rules/comfort-findings.md` |
| tune, or a fix on an existing screen | `extras/checks/layout-drift.md` |
| subagents unavailable or not permitted, or nothing rendered | `extras/checks/review/fallbacks.md` |
| anything to save to the user store | `extras/delivery/user-store.md` |
| elevation, shapes or iconography file, or multi-target screen | `extras/delivery/templates/library-files-extra.md` |
| sheet work outside the pilot | `extras/elements/component-sheet-sync.md` |
| component sheet created, not only updated | `extras/delivery/templates/component-sheet.md` |

### sketch

- **1 Route** (steps 1–3): `modes/sketch.md`, profile, surface, variant, kind, `intake/market.md` (new design or unsettled market), `products/web/page-structures.md` (web, page structure open), `extras/delivery/library.md` (library exists)
- **2 Direction** (steps 4–7): `direction/brief.md`, `direction/range.md`, `extras/direction/trends.md`, `direction/pick.md`, `direction/palette.md`, `extras/direction/option-lists.md`, `extras/references/index.md`, `rules/anti-slop.md`, `direction/plan-check.md`, `rules/comfort.md`, `elements/icons.md`, `rules/usability.md`, market note, preview files (native). Range set: `extras/references/styles.md` (style named or range Bold). Bundles name references: their `extras/references/brands/<slug>.md`, one batch
- **3 Pilot** (steps 8–11): `rules/build.md`, `extras/delivery/build.md` (build asked), `elements/motion.md`, `platforms/web/motion.md` (web), `elements/copy.md`, `elements/components.md`, `elements/forms.md` (pilot screen takes input), `checks/app-tells.md`, `extras/delivery/library.md`, `extras/delivery/pilot.md`, `extras/checks/gate.md`, `extras/checks/verify.md`, `extras/checks/review/page.md`, `extras/checks/review/context.md`, `extras/checks/review/component.md` (web, email), `extras/elements/component-sheet.md` (web). Resumed here without stage 2: also `rules/anti-slop.md`, `rules/comfort.md`, `elements/icons.md`, `rules/usability.md`, preview files (native). At confirmation, one more batch: `extras/delivery/user-store.md`, `delivery/handoff.md`, `extras/delivery/templates/component-sheet.md` (web). No pilot: `delivery/handoff.md` before the handoff
- **4 Verify** (steps 12–13): `extras/delivery/build.md` (build asked, not loaded yet), `elements/forms.md` (new screen takes input), `extras/checks/review/page-later.md` (remaining screens); rest loaded

### tune

- **1 Route**: `modes/tune.md`, profile, surface (States only), variant (Required states only), kind (Watch for only), `extras/delivery/library.md`, `elements/components.md` (part adds to the shell), the scope's file: `direction/palette.md`, `rules/anti-slop.md` and `rules/usability.md` (color), `rules/comfort.md` (density), `elements/motion.md` and `platforms/web/motion.md` (motion), `elements/icons.md` (icons), `intake/market.md` and the market note (market, or a market-bound part whose market the user has not settled). After DESIGN.md: the target's library files, one batch (`extras/delivery/library.md → Load`)
- **3 Build**: `rules/build.md`, `rules/anti-slop.md`, `rules/usability.md`, `elements/components.md`, `elements/copy.md` (text added or edited), `rules/comfort.md` (spacing or type changes), `elements/forms.md` (part takes input), `elements/motion.md` and `platforms/web/motion.md` (part moves, or a new screen; not email), `elements/icons.md` (part places icons, or a new screen), `checks/app-tells.md`, `extras/checks/verify.md` (Baseline before any edit), `delivery/handoff.md`, `extras/delivery/build.md` (build), `extras/elements/component-sheet.md` (web; Catalog only without a component sheet), preview files (design-only native preview). Design-only: the same files, no Baseline and no stage 4 unless a preview is drawn
- **4 Verify**: `extras/checks/gate.md`, `extras/checks/review/page.md`, `extras/checks/review/context.md`, `extras/checks/review/page-later.md`, `extras/checks/review/component.md` (web, email)

### mirror

- **1 Route**: `modes/mirror.md`, `extras/references/index.md`
- **2 Extract and report**: `platforms/web/responsive.md` (live URL), `elements/motion.md` (Motion Map), `direction/palette.md`, `extras/checks/gate.md` (report only), `rules/anti-slop.md`, `rules/usability.md`, `checks/app-tells.md`, profile (native app screenshot)
- **3–4**: after both picks: the next mode's batches from its stage 1, minus files already loaded; `extras/delivery/user-store.md` when saving the reference

### reshape

- **1 Route**: `modes/reshape.md`, `modes/sketch.md`, profile, surface, variant, kind, `extras/delivery/library.md`, `elements/icons.md` (icon choice), `intake/market.md` (unsettled market)
- **2–4**: sketch stages 2–4 (its steps 4–13), reopened slots only. Web structure reopened: `products/web/page-structures.md` joins stage 2

### review

- **1 Route**: `modes/review.md`, profile, surface (States only), variant (Required states only), kind (Watch for only). Settle the level (`modes/review.md` → 2. Level) before stage 4
- **4 Report**, every level: `checks/app-tells.md`, `rules/anti-slop.md`, `rules/usability.md`, `elements/copy.md`, `elements/forms.md` (a judged screen takes input), `elements/icons.md`, `extras/checks/gate.md`, `extras/checks/verify.md` (all but Tokens, Layout drift, Motion, Gate and Library sync), `extras/checks/review/page.md`, `extras/checks/review/context.md`, `extras/checks/review/page-later.md`
- Medium and heavy add: `extras/checks/review/component.md` and `elements/components.md` (web, email), `extras/elements/component-sheet.md` (web; Catalog only)
