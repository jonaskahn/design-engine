<div align="center">
  <img src="logo.png" alt="Design Engine" width="140" />

# ▓▓ DESIGN ENGINE ▓▓

`[ idea · fix · clone :: adaptive interview :: platform-correct direction :: prompt · DESIGN.md :: verified build ]`

[![version](https://img.shields.io/badge/version-2.3.1-10b981?style=flat-square)](.claude-plugin/plugin.json)
[![format](https://img.shields.io/badge/format-agent_skill-10b981?style=flat-square)](https://agentskills.io)
[![license](https://img.shields.io/badge/license-GPL--3.0-10b981?style=flat-square)](LICENSE)

</div>
<br/>

```text
MODE + PLATFORM → INTAKE → DECIDE → DIRECTION → PROMPT → BUILD → VERIFY
```

An Agent Skill that turns *"I need a ___ but don't know how it should
look"*, *"fix this one screen"*, or *"make it look like this page"* into a
concrete interface direction that is correct for the platform it runs on:
web, iOS/iPadOS, Android, macOS, Windows, GNOME, or KDE, in any language
or framework. It asks only for what's missing, treats every rule as
guidance with a reason rather than a mandate, and hands back a prompt you
can reuse in any generation or implementation tool.

<br/>

### ▸ install

```text
npx skills add jonaskahn/design-engine       # this project
npx skills add jonaskahn/design-engine -g -y # every project
```

Claude Code native marketplace:

```text
/plugin marketplace add jonaskahn/design-engine
/plugin install design-engine@design-engine
```

Either path installs [`skills/design-engine`](skills/design-engine/SKILL.md)
— or drop that folder into any skills directory by hand, no build step, no
dependencies.

<br/>

### ▸ usage

No command, no flags. Just describe what you want.

> Help me design a landing page for a privacy-focused calendar app.
> Freelancers, main action is starting a trial, should feel calm not techy.

> The settings screen in our SwiftUI app looks off next to the rest — fix it.

> Make our pricing page look like linear.app/pricing.

#### ▸ modes — picked from the request

| mode | what happens |
|---|---|
| `build-new` | full intake → direction → Selected UI Direction · Final Prompt · DESIGN.md · Build Notes; builds only if you asked to build |
| `fix-part` | harvests and locks the existing design around the part, changes only that part, and confirms nothing else moved |
| `clone` | extracts colors, type, spacing, radius, elevation, components, and layout from a URL or screenshot, reports them, swaps protected assets for open ones, then offers to save the result as a new reference in the skill |

#### ▸ platform profiles — dated, with official sources

| target | profile covers |
|---|---|
| Web | WCAG 2.2 AA, EAA, modern CSS (container queries, `:has`, anchor positioning, view transitions, `light-dark()`, customizable `<select>`), DTCG tokens |
| iOS / iPadOS 26–27 | Liquid Glass, transparency slider, concentric shapes, Dynamic Type, SwiftUI/UIKit APIs |
| Android | Material 3 Expressive (Compose Material3 1.5.0), motion schemes, shapes, window size classes |
| macOS 26–27 | Liquid Glass on the Mac, control sizes, sidebars, menus and shortcuts |
| Windows | WinUI 3 / Windows App SDK 2.x / Fluent 2, Mica/Acrylic, type ramp, theme resources |
| GNOME | GTK 4 / libadwaita 1.9, adaptive widgets, accent variables, Adwaita Sans |
| KDE | Plasma 6 / Qt 6 / Kirigami, Units and Theme roles, Breeze, Union |

Each profile has defaults with the reason behind them, when to deviate
and what it costs, APIs per language, verification tools, and a list of
platform-specific slop tells. A cross-platform guide covers what Flutter,
React Native, Compose Multiplatform, MAUI, Avalonia, Tauri/Electron, and
Qt can render natively versus imitate.

#### ▸ experience types — auto-routed, pick one

| type | for |
|---|---|
| `personal` | portfolios, resumes, personal sites |
| `marketing` | landing pages, product sites, conversion pages |
| `application-ui` | web dashboards, admin panels, internal tools |
| `ecommerce` | storefronts, marketplaces, real estate, job boards, directories |
| `content-docs` | blogs, docs, knowledge bases, changelogs |
| `mobile-app` | native / hybrid app screens |
| `desktop-app` | native desktop windows (macOS, Windows, GNOME, KDE, Electron/Tauri chrome) |
| `ai-chat` | chat, assistant, agent interfaces |
| `email-template` | campaign, newsletter, transactional email |

`redesign` overlays onto whichever type matches the surface.

#### ▸ web layout archetypes

When page structure is open on a web type, the skill picks a structural
archetype before styling: cinematic storytelling, product-as-hero,
document-style, changelog-as-homepage, configurator, list + detail,
command-palette-first, record page, canvas, price-first grid, editorial
commerce, scrollytelling, three-pane docs, index portfolio, chat +
artifact, agent task queue, and more (`references/layouts/`). It
shortlists from your real content, then picks with you, or by a seed
from the brief when nobody's there to ask, so it doesn't land on the
same favorite every time.

#### ▸ variants — layered on a type, at most one

- `event-page`, `nonprofit-donation` → on `marketing`
- `booking` → on `marketing`, `application-ui`, or `mobile-app`
- `saas-onboarding` → on `application-ui`, `marketing`, `mobile-app`, or `desktop-app`
- `community-social` → on `application-ui` or `mobile-app`

#### ▸ always asked vs. only when it matters

- **theme** (light / dark / both) — every web and email intake,
  unless an existing design settles it; native targets follow the system
- **accessibility target**, **localization / RTL**, **platform
  deviation** — only when the request signals it; otherwise a stated
  default is assumed

<br/>

### ▸ motion and transitions

Motion is suggested per screen, never one fixed style. Each screen is
read for task mode (operating, reading, browsing, immersive, moment),
how often it repeats, and the surface it runs on, and gets a motion
level from feedback-only to expressive. Transitions are chosen by how
two states relate (hierarchy, the same object persisting, peers,
sequence, a temporary task, an in-place change), and the platform's own
motion comes first: SwiftUI springs and zoom transitions, M3 Expressive
motion schemes and predictive back, WinUI navigation transitions and
connected animations, libadwaita and Kirigami animations, and web view
transitions. Custom motion is tuned with the platform's tokens, and at
most one signature moment is allowed. Eye-comfort rules (small travel,
one focus at a time, no flashes or bright fades in dark themes, no
scroll-jacking, nothing moving in text being read) and reduced-motion
*replacements* are built in. Each handoff carries a Motion Map: moment,
pattern, native source or token, and the reduced-motion version.

<br/>

### ▸ every component, every page

After a build or fix, each component built or touched goes through a
checklist (anatomy, all states, tokens, target size, text scaling,
themes, motion and reduced motion, RTL, semantics, keyboard) with native
equivalents per platform. Then each page or screen is verified with
token conformance, automated accessibility, a slowed-down motion and interruption check (axe, Lighthouse, XCUITest
audits, Accessibility Scanner, Accessibility Insights, Accerciser), a
screenshot matrix, and manual passes. Anything that needs a device or a
person is reported, not skipped.

### ▸ palette

No fixed palette list. An existing palette is followed and locked. With
no palette, it researches the brand, category, and market on the web
(built-in derivation rules when offline), proposes one role-based
palette with contrast checked, asks you to confirm, locks it, and writes
it to DESIGN.md with its sources.

### ▸ existing design

Point the skill at a codebase, URL, screenshot, or brand guide and it
locks what's already there: palette, type, tokens, components, and native
resources (asset catalogs, Compose themes, XAML resources, GTK CSS,
Kirigami theme). It builds on top of that instead of inventing over it.

### ▸ reference design languages

No existing design? It offers 2-3 named references tuned to the
experience type, platform, and audience. On native targets the
platform's own system (Apple HIG, Material 3 Expressive, Fluent 2,
Adwaita, Breeze) is the recommended default. Designs you clone and save
join the library under "Saved references". v2.1 adds big-tech and
editorial systems: AWS Cloudscape, SAP Horizon, Uber Base, Pinterest
Gestalt, Twilio Paste, Supabase, Google Sans Flex / M3 Expressive,
Duolingo, Mailchimp, Klarna, IKEA, Aesop, Polestar, FT, The Guardian,
The New York Times, plus Anthropic, filed mainly to explain why its
cream-and-clay look is banned by default.

### ▸ anti-slop

Generic AI defaults (purple gradients, Inter-everywhere, cream +
terracotta, pill buttons, glass blur, "Elevate your workflow") and
platform idiom leaks (fake glass off Apple, FAB on iOS, hamburger on
macOS, traffic lights on Windows) are banned by default. Tells are tracked in three
generations: the 2022 look (purple, glass, glow), paper editorial
(beige, italic serif, `01` labels), and neo-brutal (hard shadows, bold
borders, sticker badges). Jumping from one wave to the next doesn't
count as an escape. Directions are grounded in the subject's own world
and carry one justified risk. If you choose a banned pattern
deliberately, it keeps it and notes it once in Build Notes.

<br/>

### ▸ what it won't do

- invent copy, prices, testimonials, metrics, or brand assets — missing
  ones stay labeled placeholders
- copy a reference or cloned site's logo, trademark, copy, imagery, or
  unlicensed proprietary typeface — inspiration only
- present generic AI-default styling unless you explicitly chose it
- send secrets, private URLs, or customer data into an external prompt
  without you saying so
- build unasked — a design-only request ends at the handoff

<br/>

### ▸ layout

```text
design-engine/
├── .claude-plugin/          plugin + marketplace manifests
└── skills/design-engine/
    ├── SKILL.md             entrypoint: modes, platforms, workflow, routing
    └── references/          loaded on demand
        ├── modes/                fix-part.md, clone.md
        ├── platforms/            web, ios-ipados, android-m3e, macos,
        │                         windows-winui, gnome-adwaita,
        │                         kde-kirigami, cross-platform
        ├── motion.md             motion profiles, transitions, eye comfort,
        │                         native motion map per platform
        ├── component-checklist.md
        ├── verification.md
        ├── existing-design.md    discover + lock an existing design
        ├── design-references.md  reference index + research procedure
        ├── anti-slop.md          banned-by-default catalog + check
        ├── design-md-template.md DESIGN.md skeleton
        ├── shared-intake.md
        ├── output-contract.md    handoff per mode
        ├── <experience-type>.md  one per experience type
        ├── redesign.md
        ├── layouts/              web page-structure archetypes per type
        ├── brands/               reference token files (+ saved clones)
        └── variants/
```
