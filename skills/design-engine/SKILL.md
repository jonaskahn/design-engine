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

1. Classify, Mode to Kind, plus scope: screens, features, the part and its boundary (`core/ask.md → Intent or craft`). Unclear points join the routing question (`core/ask.md → Turns`).
2. One call: stage 1 batch plus `DESIGN.md`, `docs/DESIGN.md`, `design/DESIGN.md`, `docs/designs/`, token and theme files. `core/ask.md → Detect` extras: one more batch.
3. Report the inventory (`core/ask.md → Inventory`), then ask.

## Mode

- `sketch` (`modes/sketch.md`): new page, screen or app, no design yet. "Just the prompt" or "just a DESIGN.md": design-only, stop after the handoff.
- `tune` (`modes/tune.md`): change, fix, restyle or add one component, section or screen in an existing product. Scopes: `tune · color`, `tune · motion`, `tune · density`, `tune · icons`, `tune · market` ("it's for Germany").
- `mirror` (`modes/mirror.md`): "make it look like <URL / screenshot / app>", "extract this design".
- `continue` (Continue): "continue", "next screen", "add the X screen", a pending pilot.
- `reshape` (`modes/reshape.md`): full visual overhaul of an existing experience.
- `review` (`modes/review.md`): critique, audit, score; no build.

Unsure `sketch` or `tune` before detection: both mode files in stage 1.

## Continue

By detected state (`core/ask.md → State`); batches follow the resolved mode. A new screen in a confirmed library or code-only design routes here too; `sketch` only if the user gives it its own direction, shell kept unless reopened.

- New design: `sketch` from the start.
- Code-only design: `tune` on the requested screen, with backfill.
- Pilot pending: `sketch` at the pilot, recorded direction; none picked: at the direction pick. A reshape's pilot (`previews/direction.md`, or a draft that says so): `modes/reshape.md` too.
- Named screen `planned` in the Screens index, or not in it: `tune` (`modes/tune.md → New screen`); build it when asked.
- Named screen `designed`, `built`, `verified` or `code only`: `tune` to finish or change it.
- No screen named: `tune`, asking which planned screen (`modes/tune.md → Next screen`).

## App type and targets

One or more; several types or OS targets: multi-target.

- **web**: browser page or app, PWA, any web framework: `apps/web/profile.md`, `apps/web/responsive.md`.
- **mobile**: iPhone, iPad, Android phone, tablet or foldable, native or hybrid: `apps/mobile/app.md`, `platforms/ios.md` and/or `platforms/android.md`, plus `platforms/qt.md` for Qt.
- **desktop**: native window on macOS, Windows, GNOME or KDE: `apps/desktop/app.md`, per target `platforms/macos.md`, `platforms/windows.md`, `platforms/gnome.md` or `platforms/kde.md`, plus `platforms/qt.md` for Qt.
- **email**: marketing, newsletter or transactional: `apps/email/app.md`, `platforms/email.md`.
- **watch, TV**: not supported yet (`apps/placeholders.md`).

Guards:
- Responsive web on a phone: web, mobile-first, not mobile. Browser dashboard: web (application), not desktop.
- Electron or Tauri: desktop for window and chrome, web for content; both profiles.
- Language and framework never change the type, only the API section. Flutter, React Native, Compose Multiplatform, MAUI: targets shipped decide.

## Surface

Web only, exactly one.

- `apps/web/surfaces/personal.md`: personal site, portfolio.
- `apps/web/surfaces/marketing.md`: marketing, product or conversion site.
- `apps/web/surfaces/application.md`: web app, dashboard, admin panel, internal tool. No hero questions unless the screen holds a product intro.
- `apps/web/surfaces/commerce.md`: e-commerce, marketplace, real estate, job board, directory.
- `apps/web/surfaces/content.md`: blog, editorial, docs, knowledge base, changelog.
- `apps/web/surfaces/ai-chat.md`: AI chat, assistant, agent interface. A page promoting an AI product is marketing.

Two surfaces: use the one governing the designed surface, say so; borrow only the other's Required context, never its catalog.

## Variant

0 or 1, only with a listed host.

- `variants/event-page.md` (marketing): event or conference page.
- `variants/nonprofit-donation.md` (marketing, commerce): nonprofit or donation page.
- `variants/booking.md` (marketing, application, mobile): booking or reservation flow.
- `variants/saas-onboarding.md` (application, marketing, mobile, desktop): SaaS onboarding and empty states.
- `variants/community-social.md` (application, content, mobile): community, social, forum.

## Kind

0 or 1, any type, when a heading names the product. It adds to the surface and variant, never replaces them (`apps/web/kinds.md → How a kind works`). Grep `apps/<type>/kinds.md` for `## ` headings with the project reads (email: none); load one match only. No match: no kind, nothing else changes. Two fit: name both in the routing question.

## Route line

The inventory's first line; a statement, not a question. `load N files`: stage 1, without SKILL.md and project files.

```text
Route: tune · color · web · application · confirmed library · load 10 files
Route: sketch · web · content · kind: Status page · new design · load 9 files
```

## Load batches

- A stage is one parallel call at its start, never file by file. Stage 1 always adds `core/rules.md`, `core/ask.md`.
- No skill file outside the route's batches; none twice. Brackets limit a file to that case.
- **Profile:** every target's profile files, whatever the look, plus `platforms/multi-target.md` for a native target or several targets. **Surface**, **variant**, **kind:** the routed file or heading, plus the Required context of a borrowed surface.
- **Look and contract**, with `quality/gate.md` (mirror report: neither; light `review`: only `quality/review/look.md` and `platforms/contract.md`): `quality/review/look.md`, `platforms/contract.md` and the target's `platforms/contract-web.md`, `platforms/contract-mobile.md`, `platforms/contract-desktop.md` or `platforms/contract-email.md`. `tune` that builds a flow, form, state or new screen: the contract already at stage 3.
- **Preview files**, when a preview draws a native screen: `platforms/<os>.preview.md` per target; `apps/mobile/devices.md` for a device frame.
- **States only:** the surface's Required states, Watch for and the slop guard of the archetype in use, whichever it has.
- **Market note:** `markets/<locale>.md`, only when the task touches formats, script, type or color meaning.
- **Case files:** the table below, in every mode. Load one only in its case, with that stage or beside the file that names it.
- Never read: `platforms/<os>.tokens.json` (the probe reads it), except the one group a platform file cites while drawing a preview. `references/brands/<slug>.tokens.json`: only at lock-in (`references/lock-in.md`). `quality/review/prompts/`: only the one being sent. `craft/ux-laws.md`, `craft/ux-people.md`: only inside their reviewer's packet, never by the builder.
- Email drops `craft/motion.md`, `apps/web/archetypes.md` and `apps/tells.md`; its tells: `platforms/email.md`.

| case | files |
|---|---|
| any web lookup (fact, palette, market, trend, kind, reference), file stale, `review` at medium or heavy, "research first" | `core/research.md` |
| DESIGN.md missing or leaving values open, code present | `core/detect.md` |
| native target with an open look, or reshape reopens it; never in `review` | `core/look.md` |
| look question answered with a reference | `modes/mirror.md` |
| web, default look applies (`core/look.md` → Look question) | `platforms/web.md` |
| cross-platform framework in use | `platforms/frameworks.md` |
| market without starter note, note written or refreshed, Nastaliq script, place named as a mood | `markets/details.md` |
| motion override, controls, accessibility or localization gate open | `direction/intake-gated.md` |
| trend snapshot older than about 3 months | `direction/trends-research.md` |
| `tune · color`, `tune · density`, color the only open slot, or mirror | `direction/palette-change.md` |
| reference **Recommended** in a bundle, or locked | `references/lock-in.md` |
| reference saved | `references/entry-format.md` |
| native target, not `review` | `craft/icons-native.md` |
| native component drawn or built | `craft/components-native.md` |
| native target previewed, built or running | `quality/verify-native.md` |
| native target, at a gate or review | `quality/review/native.md` |
| native target, app or build runs | `quality/capture-native.md` |
| Android, Windows, GNOME or KDE preview or build draws a part listed in the file | `platforms/<os>-parts.md` |
| native build asked, or a native Final Prompt with a Motion Map | `platforms/<os>-build.md` |
| Qt style other than Fusion or native | `platforms/qt-styles.md` |
| macOS app supports touch | `platforms/macos-changes.md` → Touch input |
| file refresh or release check (KDE: no file) | `platforms/<os>-changes.md` with `core/research.md` |
| probe runs and the screen has no spec yet | `templates/probe-spec.md` |
| probe units, a finding or an exit code needs its meaning | `scripts/probe/README.md` |
| DESIGN.md written or shown, its draft and exception lines included | `templates/design-md.md` |
| library file written | `templates/library-files.md` |
| email target, native code, or no Node | `quality/gate-limits.md` |
| comfort finding reported or waived | `craft/comfort-scanner.md` |
| tune, or a fix on an existing screen | `quality/verify-drift.md` |
| finding open after loop 2 | `quality/gate-open.md` |
| subagents unavailable or not permitted, or nothing rendered | `quality/review/fallbacks.md` |
| anything to save to the user store | `library/user-store.md` |
| elevation, shapes or iconography file, or multi-target screen | `templates/library-files-extra.md` |
| sheet work outside the pilot | `apps/web/component-sheet-sync.md` |
| component sheet created, not only updated | `templates/component-sheet.md` |

### sketch

- **1 Route** (steps 1–3): `modes/sketch.md`, profile, surface, variant, kind, `markets/index.md` (new design or unsettled market), `apps/web/archetypes.md` (web, page structure open), `library/library.md` (library exists)
- **2 Direction** (steps 4–7): `direction/brief.md`, `direction/creativity.md`, `direction/trends.md`, `direction/direction.md`, `direction/palette.md`, `direction/intake.md`, `references/index.md`, `craft/anti-slop.md`, `craft/anti-slop-plan.md`, `craft/comfort.md`, `craft/icons.md`, `craft/ux-rules.md`, market note, preview files (native). Range set: `references/styles.md` (style named or range Bold). Bundles name references: their `references/brands/<slug>.md`, one batch
- **3 Pilot** (steps 8–11): `core/build.md`, `library/build.md` (build asked), `craft/motion.md`, `apps/web/motion.md` (web), `craft/copy.md`, `craft/components.md`, `craft/forms.md` (pilot screen takes input), `apps/tells.md`, `library/library.md`, `library/pilot.md`, `quality/gate.md`, `quality/verify.md`, `quality/review/page.md`, `quality/review/context.md`, `quality/review/component.md` (web, email), `apps/web/component-sheet.md` (web). Resumed here without stage 2: also `craft/anti-slop.md`, `craft/comfort.md`, `craft/icons.md`, `craft/ux-rules.md`, preview files (native). At confirmation, one more batch: `library/user-store.md`, `library/handoff.md`, `templates/component-sheet.md` (web). No pilot: `library/handoff.md` before the handoff
- **4 Verify** (steps 12–13): `library/build.md` (build asked, not loaded yet), `craft/forms.md` (new screen takes input), `quality/review/page-later.md` (remaining screens); rest loaded

### tune

- **1 Route**: `modes/tune.md`, profile, surface (States only), variant (Required states only), kind (Watch for only), `library/library.md`, `craft/components.md` (part adds to the shell), the scope's file: `direction/palette.md`, `craft/anti-slop.md` and `craft/ux-rules.md` (color), `craft/comfort.md` (density), `craft/motion.md` and `apps/web/motion.md` (motion), `craft/icons.md` (icons), `markets/index.md` and the market note (market, or a market-bound part whose market the user has not settled). After DESIGN.md: the target's library files, one batch (`library/library.md → Load`)
- **3 Build**: `core/build.md`, `craft/anti-slop.md`, `craft/ux-rules.md`, `craft/components.md`, `craft/copy.md` (text added or edited), `craft/comfort.md` (spacing or type changes), `craft/forms.md` (part takes input), `craft/motion.md` and `apps/web/motion.md` (part moves, or a new screen; not email), `craft/icons.md` (part places icons, or a new screen), `apps/tells.md`, `quality/verify.md` (Baseline before any edit), `library/handoff.md`, `library/build.md` (build), `apps/web/component-sheet.md` (web; Catalog only without a component sheet), preview files (design-only native preview). Design-only: the same files, no Baseline and no stage 4 unless a preview is drawn
- **4 Verify**: `quality/gate.md`, `quality/review/page.md`, `quality/review/context.md`, `quality/review/page-later.md`, `quality/review/component.md` (web, email)

### mirror

- **1 Route**: `modes/mirror.md`, `references/index.md`
- **2 Extract and report**: `apps/web/responsive.md` (live URL), `craft/motion.md` (Motion Map), `direction/palette.md`, `quality/gate.md` (report only), `craft/anti-slop.md`, `craft/ux-rules.md`, `apps/tells.md`, profile (native app screenshot)
- **3–4**: after both picks: the next mode's batches from its stage 1, minus files already loaded; `library/user-store.md` when saving the reference

### reshape

- **1 Route**: `modes/reshape.md`, `modes/sketch.md`, profile, surface, variant, kind, `library/library.md`, `craft/icons.md` (icon choice), `markets/index.md` (unsettled market)
- **2–4**: sketch stages 2–4 (its steps 4–13), reopened slots only. Web structure reopened: `apps/web/archetypes.md` joins stage 2

### review

- **1 Route**: `modes/review.md`, profile, surface (States only), variant (Required states only), kind (Watch for only). Settle the level (`modes/review.md` → 2. Level) before stage 4
- **4 Report**, every level: `apps/tells.md`, `craft/anti-slop.md`, `craft/ux-rules.md`, `craft/copy.md`, `craft/forms.md` (a judged screen takes input), `craft/icons.md`, `quality/gate.md`, `quality/verify.md` (all but Tokens, Layout drift, Motion, Gate and Library sync), `quality/review/page.md`, `quality/review/context.md`, `quality/review/page-later.md`
- Medium and heavy add: `quality/review/component.md` and `craft/components.md` (web, email), `apps/web/component-sheet.md` (web; Catalog only)
