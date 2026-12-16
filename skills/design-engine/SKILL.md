---
name: design-engine
description: Design user interfaces for web, mobile, desktop and email. Use it to sketch a new page, screen or app; change, restyle or add one part of an existing product; make a design look like a URL, screenshot or app; overhaul a product's look; or critique and score a UI. Covers browsers, iOS, Android, macOS, Windows, GNOME, KDE, Qt and email clients. Reads the request and the project first, asks only what changes the result, then gives a platform-correct direction, a DESIGN.md library, a reusable prompt and builds checked on the rendered screen. Not for implementing a complete spec as written.
license: GPL-3.0
metadata:
  version: "3.2.0"
---

# Design Engine

Product intent in, interface direction out: specific to this product, correct for its platform, free of AI defaults, usable at a glance. Conventional skeleton, specific skin (`craft/ux-rules.md → Layers`).

Contents: Start · Mode · Continue · App type and targets · Surface · Variant · Kind · Scope · Route line · Load batches · Market

## Start

1. Classify the request with the tables below, Mode to Scope. Anything still unclear goes into the routing question (`core/ask.md → Turns`).
2. Read the mode's stage 1 batch (Load batches) in one parallel tool call. Put the project reads in the same call: `DESIGN.md`, `docs/DESIGN.md`, `design/DESIGN.md`, the library folder `docs/designs/`, token and theme files. The full detection list is `core/ask.md → Detect`; read what it adds in one more batch.
3. Report the inventory with the route line first (`core/ask.md → Inventory`), then ask the routing question.
4. Each later stage is one more batch, read when the stage starts.

Paths are from this skill's folder. `file.md → Heading` means that heading in that file. Checks judge the rendered screen, not the source (`core/build.md → Screen is the truth`).

## Mode

Classify each item from the request, attachments, codebase and the detection inventory.

| request | mode | file |
|---|---|---|
| new page, screen or app, with no design yet | `sketch` | `modes/sketch.md` |
| change, fix, restyle, or add one component, section or screen inside something that exists | `tune` | `modes/tune.md` |
| "make it look like <URL / screenshot / app>", "extract this design" | `mirror` | `modes/mirror.md` |
| "continue", "next screen", "pick up where we left off", "add the X screen", resume a pilot | `continue`: resolves to `sketch` or `tune` | Continue, below |
| full visual overhaul of an existing experience | `reshape` | `modes/reshape.md` |
| critique, audit, "what's wrong with this", score it; no build | `review` | `modes/review.md` |

- Tune scopes: `tune · color`, `tune · motion`, `tune · density`, `tune · icons`, `tune · market`. "It's for Germany", "drop the Vietnam rules" is `tune · market`. "Make it warmer", "new accent" is `tune · color`. "Add transitions", "make it smoother" is `tune · motion`.
- "Just the prompt", "just a DESIGN.md": `sketch`, design-only. Stop after the handoff.
- A detected state can settle the mode: a pilot pending means `continue`.
- A design exists (confirmed library or code-only design): a new screen or page is `tune` (`modes/tune.md → New screen`), or `continue` when the Screens index plans it. `sketch` only when the user says the new area gets its own direction. Its shell stays the product's unless they reopen it.
- Unsure between `sketch` and `tune` until detection runs: put both mode files in the stage 1 batch.

## Continue

Starts from the detected state (`core/ask.md → State`).

| state or request | route |
|---|---|
| new design | `sketch` from the start |
| code-only design | `tune` for the requested screen, with backfill |
| pilot pending, direction picked | `sketch` at the pilot step, with the recorded direction |
| pilot pending, no direction picked | `sketch` at the direction pick |
| named screen, `planned` in the Screens index | `tune` scoped to that screen (`modes/tune.md → New screen`); build it when asked. Unclear content: feature options first |
| named screen, `designed`, `built` or `verified` | `tune` to finish or change it |
| no screen named | `tune`, asking which planned screen first (`modes/tune.md → Next screen`) |
| a screen not in the index | a new screen inside the confirmed design: `tune` (`modes/tune.md → New screen`) |

The route line names the resolved mode. From here on, `continue` follows that mode's batches.

## App type and targets

One or more.

| signal | type | profile files |
|---|---|---|
| browser page, web app, PWA, responsive site, any web framework | web | `apps/web/profile.md` · `apps/web/responsive.md` · `platforms/web.md` |
| iPhone, iPad, Android phone, tablet or foldable; native or hybrid | mobile | `apps/mobile/app.md` · `platforms/ios.md` and/or `platforms/android.md` |
| native window on macOS, Windows, GNOME or KDE | desktop | `apps/desktop/app.md` · per target one of `platforms/macos.md`, `platforms/windows.md`, `platforms/gnome.md`, `platforms/kde.md` · `platforms/qt.md` when the framework is Qt |
| marketing, newsletter or transactional email | email | `apps/email/app.md` · `platforms/email.md` |
| watch, TV | placeholder | not supported yet: say so in one line, use the mobile type, list the gap in Build Notes (`apps/placeholders.md`) |

Each `platforms/<os>.md` is that OS's profile and default look. Under `settings.look: reference` or `custom` it still loads, for structure, targets and system parts.

Guards:
- A responsive web page on a phone is web, mobile-first. Not mobile.
- A browser dashboard is web (application surface). Not desktop.
- Electron or Tauri: desktop for window and chrome, web for content. Both profiles.
- Language and framework never change the type. They pick only the API section, except Qt, which adds `platforms/qt.md` (style per target). Flutter, React Native, Compose Multiplatform, MAUI: the type follows the targets shipped.
- Several types, or several OS targets in one type: multi-target. Add `platforms/multi-target.md`. One DESIGN.md for all targets.

## Surface

Web only, exactly one.

| surface | file |
|---|---|
| personal site, portfolio | `apps/web/surfaces/personal.md` |
| marketing, product or conversion site | `apps/web/surfaces/marketing.md` |
| web app, dashboard, admin panel, internal tool | `apps/web/surfaces/application.md` |
| e-commerce, marketplace, real estate, job board, directory | `apps/web/surfaces/commerce.md` |
| blog, editorial, docs, knowledge base, changelog | `apps/web/surfaces/content.md` |
| AI chat, assistant, agent interface | `apps/web/surfaces/ai-chat.md` |

- AI chat is the interface itself. A page that promotes an AI product is marketing.
- Application UI gets no hero questions unless the screen really holds a product intro.
- Request spans two surfaces: use the one that governs the designed surface, say so, borrow only the other's Required context, never its catalog.
- Mobile and desktop screens use their `apps/<type>/app.md`. Email has no surface.

## Variant

0 or 1, only with its host.

| variant | hosts | file |
|---|---|---|
| event or conference page | marketing | `variants/event-page.md` |
| nonprofit or donation page | marketing | `variants/nonprofit-donation.md` |
| booking or reservation flow | marketing, application, mobile | `variants/booking.md` |
| SaaS onboarding and empty states | application, marketing, mobile, desktop | `variants/saas-onboarding.md` |
| community, social, forum | application, mobile | `variants/community-social.md` |

## Kind

0 or 1, all types. A kind adds open points for a product the surfaces and variants don't name: questions, research, risks. It never sets a layout (`apps/web/kinds.md → How a kind works`, for every type). Match the request to one heading in `apps/<type>/kinds.md` and use that heading only, e.g. `apps/web/kinds.md → Status page`. No match: no kind. A kind and a variant can both apply. Unsure between two: name both in the routing question. Its Ask lines count toward the routing question's cap (`core/ask.md → Turns`).

| type | headings |
|---|---|
| web | Learning and courses · Public service and government forms · Local business · Media and streaming · Public community or forum site · Status page · Sign-in and account pages · Pricing page · Crowdfunding and auctions · Developer portal and API docs · Help center |
| mobile | Messaging · Shopping · On-demand: delivery, rides, local services · Money: wallets, banking, payments · Health and fitness · Media player: audio, video, podcasts · Camera and photo · Maps, navigation and travel · News and reading · Learning · Productivity: notes, tasks, calendar · Smart home and devices · Games · AI assistant · Widgets, live updates and companion surfaces |
| desktop | Document and office editor · Code editor and IDE · Creative canvas: design, photo, video, audio · Media library and player · File manager and utilities · Communication: chat, mail, meetings · Menu bar and tray utility · Terminal and developer tools · Launcher and command palette · Monitoring dashboard · Installer and setup · AI assistant |
| email | none yet |

## Scope

Screens, features, the part and its boundary. Take them from the request, codebase or library. Otherwise offer options (`core/ask.md → Options`).

## Route line

First line of the inventory (`core/ask.md → Inventory`). A statement, not a question. `load N files` counts the stage 1 batch, SKILL.md and project files excluded.

```text
Route: tune · color · web · application · confirmed library · load 9 files
Route: sketch · web + ios · marketing + event-page · new design · load 13 files
Route: sketch · web · content · kind: Status page · new design · load 10 files
```

## Load batches

- A stage is one batch: issue every read of the stage in one parallel tool call. Never read its files one by one.
- Every stage 1 also loads `core/rules.md` and `core/ask.md`.
- Read no skill file outside the route's batches. A file stays loaded once read: never read it twice.
- A condition in brackets limits that file to the case named.
- **Profile** is the profile files of every target (App type and targets), plus `platforms/multi-target.md` for multi-target. **Surface** is the routed surface file, **variant** the routed variant file, **kind** the routed `apps/<type>/kinds.md` heading.
- **Preview files**, when a preview draws a native screen: `platforms/<os>.preview.md` per target, plus `apps/mobile/devices.md` for a device frame.
- **Market note:** `markets/<locale>.md`, only when the task touches formats, script, type or color meaning.
- **Lazy files**, read only in the case named, in the batch of the stage that meets it: `markets/details.md` (a market with no starter note, a note written or refreshed, a Nastaliq script, a place named as a mood) · `craft/comfort-scanner.md` (a comfort finding reported or waived) · `core/research.md` (a fact missing or a file stale) · `core/look.md` (a native target with an open look, or `tune · color` or reshape reopening it) · `core/detect.md` (DESIGN.md missing or leaving values open) · `quality/gate-limits.md` (an email or native target, or no Node).
- Not read by the agent: `platforms/<os>.tokens.json` (the probe reads it). `references/brands/<slug>.tokens.json` is read only at lock-in of that reference (`references/index.md → Lock-in`). The prompts in `quality/review/prompts/` go to review subagents: read only the one being sent, when it is sent.
- Email drops `craft/motion.md`, `apps/web/archetypes.md` and `apps/tells.md` everywhere: its tells live in `apps/email/app.md`.

### sketch

| stage | steps (`modes/sketch.md`) | batch |
|---|---|---|
| 1 Route | 1–3 | `modes/sketch.md` · profile · surface · variant · kind · `markets/index.md` (new design or unsettled market) · `apps/web/archetypes.md` (web, page structure open) · `library/library.md` (a library exists) |
| 2 Direction | 4–7 | `direction/brief.md` · `direction/creativity.md` · `direction/trends.md` · `direction/direction.md` · `direction/palette.md` · `direction/intake.md` · `references/index.md` · `references/styles.md` · `craft/anti-slop.md` · `craft/comfort.md` · market note. Once bundles name references: their `references/brands/<slug>.md` files, in one batch |
| 3 Pilot | 8–11 | `core/build.md` · `craft/motion.md` · `craft/icons.md` · `craft/ux-rules.md` · `craft/copy.md` · `craft/components.md` · `craft/forms.md` (a pilot screen takes input) · `apps/tells.md` · `library/library.md` · `quality/gate.md` · `quality/verify.md` · `quality/review/page.md` · `quality/review/component.md` · preview files. At confirmation, one more batch: `templates/design-md.md` · `templates/library-files.md` · `templates/probe-spec.md` (the probe runs) · `library/user-store.md` · `library/handoff.md` · web: `templates/component-sheet.md` · `apps/web/component-sheet.md` |
| 4 Verify | 12–13 | `craft/forms.md` (a new screen takes input); everything else is loaded |

### tune

| stage | batch |
|---|---|
| 1 Route | `modes/tune.md` · profile · surface (Required states only) · `library/library.md` · `craft/components.md` (a part that adds to the shell) · scope file: `direction/palette.md` (color) · `craft/comfort.md` (density) · `craft/motion.md` (motion) · `craft/icons.md` (icons) · `markets/index.md` and the market note (market). Once DESIGN.md is read: the target's library files, in one batch (`library/library.md → Load`) |
| 2 Direction | none: tune has no direction pick |
| 3 Build | `core/build.md` · `craft/anti-slop.md` · `craft/ux-rules.md` · `craft/components.md` · `craft/copy.md` (the change adds or edits text) · `craft/comfort.md` (spacing or type changes) · `craft/forms.md` (the part takes input) · `apps/tells.md` · `quality/verify.md` (Baseline comes before any edit) · `library/handoff.md` · `apps/web/component-sheet.md` (web library with a component sheet) · preview files (a design-only preview of a native screen). Design-only: `library/handoff.md` and the preview files alone |
| 4 Verify | `quality/gate.md` · `quality/review/page.md` · `quality/review/component.md` |

### mirror

| stage | batch |
|---|---|
| 1 Route | `modes/mirror.md` · `references/index.md` |
| 2 Extract and report | `quality/verify.md` (Visual widths) · `craft/motion.md` (Motion Map) · `direction/palette.md` · `quality/gate.md` (report only) · `craft/anti-slop.md` · `craft/ux-rules.md` · `apps/tells.md` · profile (a native app screenshot) |
| 3–4 | after both picks: the batches of the next mode from the stage it enters · `library/user-store.md` when saving the reference |

### reshape

| stage | batch |
|---|---|
| 1 Route | `modes/reshape.md` · profile · surface · `library/library.md` · `craft/icons.md` (icon choice) · `markets/index.md` (unsettled market) |
| 2–4 | the sketch batches of stages 2–4, for reopened slots only. Web structure reopened: `apps/web/archetypes.md` joins stage 2 |

### review

| stage | batch |
|---|---|
| 1 Route | `modes/review.md` · profile |
| 4 Report | `core/build.md` · kind (Watch for only) · `apps/tells.md` · `craft/anti-slop.md` · `craft/ux-rules.md` · `craft/copy.md` · `craft/icons.md` · `craft/components.md` · `quality/gate.md` · `quality/verify.md` · `quality/review/page.md` · `quality/review/component.md` · web with a component sheet: the project's `previews/components.html` |

## Market

Detection runs every time (`core/ask.md → Market signals`). A new design or an unsettled market loads `markets/index.md` for the routing Market line. A settled market uses its recorded line and stays open to `tune · market`.
