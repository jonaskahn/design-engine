# Router

Runs first, after `kernel/detect.md` → Look. Output: one route line and a load list. Read no file outside the list.

## Intent

Classify each item below from the request, attachments, codebase and detect inventory. Anything still unclear goes into the routing question (`kernel/questions.md` → Turns).

### Action → mode

| request | mode | file |
|---|---|---|
| new page, screen or app, with no design yet | `sketch` | `modes/sketch.md` |
| change, fix, restyle, or add one component, section or screen inside something that exists | `tune` | `modes/tune.md` |
| "make it look like <URL / screenshot / app>", "extract this design" | `mirror` | `modes/mirror.md` |
| next screen, resume a pilot | `continue` | `modes/continue.md` |
| full visual overhaul of an existing experience | `reshape` | `modes/reshape.md` |
| critique, audit, "what's wrong with this", score it; no build | `review` | `modes/review.md` |

- Tune scopes: `tune · color`, `tune · motion`, `tune · density`, `tune · icons`, `tune · market`. "It's for Germany", "drop the Vietnam rules" is `tune · market`. "Make it warmer", "new accent" is `tune · color`. "Add transitions", "make it smoother" is `tune · motion`.
- "Just the prompt", "just a DESIGN.md": `sketch`, design-only. Stop after the handoff.
- A detected state can settle the mode: a pilot pending means `continue`.
- A design exists (confirmed library or code-only design): a new screen or page is `tune` (`modes/tune.md` → New screen), or `continue` when the Screens index plans it. `sketch` only when the user says the new area gets its own direction. Its shell stays the product's unless they reopen it.

### App type and targets

One or more.

| signal | type | profile files |
|---|---|---|
| browser page, web app, PWA, responsive site, any web framework | web | `apps/web/profile.md` + `apps/web/responsive.md` |
| iPhone, iPad, Android phone, tablet or foldable; native or hybrid | mobile | `apps/mobile/app.md` + `apps/mobile/ios.md` and/or `apps/mobile/android.md`; + `apps/mobile/devices.md` when a preview draws a device frame |
| native window on macOS, Windows, GNOME or KDE | desktop | `apps/desktop/app.md` + one of `macos.md`, `windows.md`, `gnome.md`, `kde.md` per target; + `apps/desktop/qt.md` when the framework is Qt |
| marketing, newsletter or transactional email | email | `apps/email/app.md` |
| watch, TV | placeholder | not supported yet: say so in one line, use the mobile type, list the gap in Build Notes (`apps/_template/README.md`) |

Each OS profile brings its default look: `design/<platform>.md` for every native target (`design/ios.md`, `design/android.md`, `design/macos.md`, `design/windows.md`, `design/gnome.md`, `design/kde.md`), plus `design/qt.md` with `apps/desktop/qt.md`. They count as profile files. Under `settings.look: reference` or `custom` they still load, for structure, targets and system parts.

Guards:
- A responsive web page on a phone is web, mobile-first. Not mobile.
- A browser dashboard is web (application surface). Not desktop.
- Electron or Tauri: desktop for window and chrome, web for content. Both profiles.
- Language and framework never change the type. They pick only the API section, except Qt, which adds its framework profile (style per target). Flutter, React Native, Compose Multiplatform, MAUI: the type follows the targets shipped.
- Several types, or several OS targets in one type: multi-target. Add `_shared/multi-target.md`. One DESIGN.md for all targets.

### Surface (web only, exactly one)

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
- Mobile and desktop screens use their `app.md`. Email has no surface.

### Variant (0 or 1, only with its host)

| variant | hosts | file |
|---|---|---|
| event or conference page | marketing | `_shared/variants/event-page.md` |
| nonprofit or donation page | marketing | `_shared/variants/nonprofit-donation.md` |
| booking or reservation flow | marketing, application, mobile | `_shared/variants/booking.md` |
| SaaS onboarding and empty states | application, marketing, mobile, desktop | `_shared/variants/saas-onboarding.md` |
| community, social, forum | application, mobile | `_shared/variants/community-social.md` |

### Kind (0 or 1, all types)

A kind adds open points for a product the surfaces and variants don't name: questions, research, risks. It never sets a layout. Match the request to one heading in `apps/<type>/kinds.md` and read that heading only, e.g. `apps/web/kinds.md` → Status page. No match: no kind. A kind and a variant can both apply. Unsure between two: name both in the routing question.

| type | headings |
|---|---|
| web | Learning and courses · Public service and government forms · Local business · Media and streaming · Public community or forum site · Status page · Sign-in and account pages · Pricing page · Crowdfunding and auctions · Developer portal and API docs · Help center |
| mobile | Messaging · Shopping · On-demand: delivery, rides, local services · Money: wallets, banking, payments · Health and fitness · Media player: audio, video, podcasts · Camera and photo · Maps, navigation and travel · News and reading · Learning · Productivity: notes, tasks, calendar · Smart home and devices · Games · AI assistant · Widgets, live updates and companion surfaces |
| desktop | Document and office editor · Code editor and IDE · Creative canvas: design, photo, video, audio · Media library and player · File manager and utilities · Communication: chat, mail, meetings · Menu bar and tray utility · Terminal and developer tools · Launcher and command palette · Monitoring dashboard · Installer and setup · AI assistant |
| email | none yet |

### Scope

Screens, features, the part and its boundary. Take them from the request, codebase or library. Otherwise offer options (`kernel/questions.md` → Options).

## Route line

First line of the inventory (`kernel/detect.md` → Inventory). A statement, not a question.

```text
Route: tune · color · web · application · confirmed library · load 6 files
Route: sketch · web + ios · marketing + event-page · new design · load 19 files
Route: sketch · web · content · kind: Status page · new design · load 18 files
```

## Load lists

The kernel is always loaded. "Profile" means the profile files of every target (table above). "Surface" means the routed surface file. Each mode file names the step where each file loads. Never load a file the route skips.

| route | files |
|---|---|
| `sketch` | `modes/sketch.md` · profile · surface · variant · kind heading · `apps/<type>/tells.md` · `_shared/direction/*` · `_shared/markets/index.md` (+ one note) · `_shared/references/index.md` (+ picked brands) · `_shared/craft/anti-slop.md` · `_shared/craft/ux-rules.md` · `_shared/motion.md` · `_shared/icons.md` · `_shared/library/library.md` · `_shared/library/user-store.md` at confirmation · `templates/*` when writing · web: `apps/web/component-sheet.md` at confirmation · `_shared/quality/*` · `_shared/handoff.md` · `apps/web/archetypes.md` when web structure is open |
| `sketch` · email | as `sketch`, without `_shared/motion.md`, archetypes and `tells.md` (email tells live in its `app.md`; same for every route below) |
| `tune` | `modes/tune.md` · profile · the surface or `app.md`, Required states only · the scope file only (`_shared/direction/palette.md`, `_shared/motion.md`, `_shared/craft/comfort.md`, `_shared/icons.md` or `_shared/markets/index.md` + one note) · `_shared/library/library.md` · when building: `_shared/craft/components.md`, `_shared/craft/anti-slop.md`, `_shared/craft/ux-rules.md`, `apps/<type>/tells.md`, `_shared/quality/verify.md`, `_shared/quality/gate.md`, `_shared/quality/review-agents.md` · `_shared/handoff.md` · web library with a component sheet: `apps/web/component-sheet.md` → Keep in step |
| `mirror` | `modes/mirror.md` · `_shared/references/index.md` · `_shared/direction/palette.md` · `_shared/motion.md` → Motion Map · `_shared/quality/gate.md` (report only) · `_shared/library/user-store.md` when saving the reference, then the next mode's list |
| `continue` | `modes/continue.md`, then the `tune` or `sketch` list |
| `reshape` | `modes/reshape.md` · the `sketch` files for reopened slots only |
| `review` | `modes/review.md` · profile · web: the component sheet when the library has one · kind heading (Watch for only) · `apps/<type>/tells.md` · `_shared/craft/anti-slop.md` · `_shared/craft/ux-rules.md` · `_shared/craft/copy.md` · `_shared/icons.md` · `_shared/quality/gate.md` · `_shared/quality/review-agents.md` |
| multi-target | + `_shared/multi-target.md` |

Load at build or verify time only: `_shared/craft/copy.md`, `_shared/craft/forms.md` (a screen that takes input), `_shared/craft/comfort.md`, `_shared/craft/components.md`.

Market: detection runs every time (`kernel/detect.md` → Market signals). A new design or an unsettled market loads `_shared/markets/index.md` for the routing Market line. A settled market uses its recorded line and stays open to `tune · market`. Load its note only when the task touches formats, script, type or color meaning.
