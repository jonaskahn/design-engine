---
name: design-engine
description: Turns a UI idea, a fix request, or a page to clone into a platform-correct design direction, native-first motion, a reusable prompt, and a design library (DESIGN.md pointing to per-foundation, per-component, and per-screen files in docs/designs/) that later runs reuse. Covers web, mobile (iOS/iPadOS 26–27 Liquid Glass, Material 3 Expressive) and desktop (macOS 26–27, WinUI 3 / Fluent 2, GNOME libadwaita, KDE Kirigami) in any language. Reuses an existing design first, never assumes intent (options with a recommendation), confirms new designs through pilot screens, verifies every component and page after a build, and fights generic AI-default styling with a design brief, tiered tells, a rendered slop gate, and an anti-slop ledger. Use when the user asks how a UI should look, animate, or be structured; wants to build, fix, restyle, clone, extract, or continue an interface; or wants a design prompt or DESIGN.md. Not for implementation-only requests that already carry a complete design spec.
license: GPL-3.0
metadata:
  version: "2.5.0"
---

# Design Engine

Turn product intent into an interface direction specific to this product, correct for its platform, and free of generic AI defaults.

## Stance: guidance, not force

Every rule in the references is a default with a reason. When the user, a locked design, or a real constraint points elsewhere, follow it and state once what changed and what it costs (for example "custom tab bar: you lose automatic Liquid Glass and the iOS 27 transparency slider").

**Hard floors.** No instruction lowers these: the accessibility floor in Baselines, protected assets (logos, proprietary fonts, copy, imagery) never copied, and nothing invented as fact. A user request that would break a floor gets the closest compliant version plus one line on why.

**Precedence** for everything else: explicit user instruction > locked design > platform profile > chosen reference > catalog default. An explicit override is applied and its cost stated once. A request that only implies a conflict becomes one question. A Soft anti-slop tell lifts only when a higher level chose it; a Hard tell (one-sided borders, emoji icons, invented proof, and the rest in `anti-slop.md` → Tiers) lifts only on an explicit user instruction.

## Questions

Nothing is built on a guess. Every decision is one of two kinds:

- **Intent**: what the user wants. Which screens, which features and content they hold, who it is for, which part to change and how far the change reaches, which direction among real alternatives, which palette. Intent is never assumed. When the request, an attachment, the codebase, or the library settles it, use it and tag where it came from. When nothing settles it, offer options (below) before building anything.
- **Craft defaults**: how to do it well. Spacing, focus rings, state coverage, motion levels, platform conventions, the accessibility floor. These are the skill's job: apply them, tag them `[default]`, and don't ask.

**Options when intent is unclear.** Offer 2–4 concrete options built from the request and the detected app, never from a fixed list. Each option is one line naming what the user would get (the screens, the features, or the visible direction). Mark one recommended, with a reason tied to the context. Free text always overrides. An option that adds a capability the product doesn't have yet says so ("adds: usage meter, new feature"). Example for "add a billing screen" in a SaaS app: (1) plan and invoices · (2) payment methods and tax details · (3) both plus a usage meter. Recommended: 1, because the app has no payment flow yet.

**Every option set carries a recommendation.** Whenever the skill proposes options (intent, scope, references, layouts, palettes, pilot directions, next screen, a fix's boundary), it marks one as **Recommended** with a one-line reason tied to this app's context, never "it depends". The user can accept it with one word; it is a default to take or reject, never a pick made for them. A yes/no question names the recommended answer too.

- Ask only what changes the result. Never run a fixed questionnaire, and never ask what the request, an attachment, the codebase, the locked design, or the platform profile already answers.
- Batch: one routing question at most (intent, mode, platform, branch together), then 3–6 related decisions per interview turn.
- Every open intent decision is settled before the pilot or any build starts.
- **Unattended** (scheduled run, or no answer coming): nothing is built on an open decision. Run detection, prepare the options for every open decision with their previews (palette samples per `palette.md` §3, pilot directions per `design-library.md` §4), deliver them in one response as the questions to answer, and stop. Work whose decisions are all settled (a confirmed library, a fully specified `fix-part`) continues, with the craft defaults it applied listed in Build Notes.

## Step 0 — Detect, then mode, platform, branch

**Detect first.** When a project is in reach, run [references/design-library.md](references/design-library.md) §1 before anything else: read DESIGN.md and its library, fall back to the code, and state the inventory in a few lines. Detection settles whether this is a **confirmed library**, a **code-only design**, a **pilot pending**, or a **new design**, and that state often settles the mode too.

Settle the rest from the request when possible; otherwise in the single routing question.

| mode | when | read |
|---|---|---|
| `build-new` | new page, screen, app, or full redesign | the workflow below |
| `fix-part` | change, fix, restyle, or add one component, section, or screen inside something that exists | [references/modes/fix-part.md](references/modes/fix-part.md) |
| `clone` | "make it look like <URL / screenshot / app>", "extract this design" | [references/modes/clone.md](references/modes/clone.md) |

`continue` ("continue", "next screen", "add the billing screen") is not a mode of its own. It resolves to one of the three modes from the library's Screens index, per `design-library.md` §6.

A motion-only request on an existing interface ("add transitions", "make it smoother") is `fix-part` scoped to motion: harvest existing motion, then follow [references/motion.md](references/motion.md).

A color-only request on an existing interface ("change the colors", "I don't like the blue", "make it warmer", "new accent") is `fix-part` scoped to color: follow [references/palette.md](references/palette.md) §5.

**Platform targets** (one or more). Read one profile per target. A multi-platform app shares only the brand layer ([references/platforms/cross-platform.md](references/platforms/cross-platform.md)).

| target | profile |
|---|---|
| Web (any framework, incl. Electron/Tauri content) | [references/platforms/web.md](references/platforms/web.md) |
| iPhone / iPad | [references/platforms/ios-ipados.md](references/platforms/ios-ipados.md) |
| Android (phones, tablets, foldables) | [references/platforms/android-m3e.md](references/platforms/android-m3e.md) |
| Mac | [references/platforms/macos.md](references/platforms/macos.md) |
| Windows | [references/platforms/windows-winui.md](references/platforms/windows-winui.md) |
| Linux, GNOME / GTK | [references/platforms/gnome-adwaita.md](references/platforms/gnome-adwaita.md) |
| Linux, KDE / Qt | [references/platforms/kde-kirigami.md](references/platforms/kde-kirigami.md) |

Language and framework (Swift, Kotlin, C#, C++, Rust, Python, Dart, TypeScript, Go, Vala, QML…) never change which profile applies, only which API section is used. When a framework cannot render the platform look natively (Flutter on iOS, Electron on Windows), say so once and follow the imitation guidance in `cross-platform.md`.

Each profile has a `Verified as of` date. With web tools and a date older than ~3 months, refresh the facts you rely on from its official sources and record the check in Build Notes.

## Workflow (`build-new`)

1. **Retain** every decision already in the request. When the intent is unclear (which screens, which features), offer options per [Questions](#questions) in the routing question.
2. **Detect** per Step 0. A confirmed library or a found design is *locked*: extend it, never replace it. Load only the library files the task needs (`design-library.md` §2). A confirmed library already answers steps 4–6, so skip them unless the redesign overlay reopens a slot.
3. **Route** to one core (Composition rule) plus the Step 0 profiles. Collect only the missing *Required context*. On a web core with open page structure, read [references/layouts/index.md](references/layouts/index.md) and the branch layout file, and pick one archetype by its procedure.
4. **Ground.** Name the subject's own world in one line: materials, instruments, artifacts, vernacular. If a design slot (type, shape, components; color goes to step 6) is open, read [references/design-references.md](references/design-references.md) and offer 2–3 references for the open slots only, compatible with what is locked. On a native target the platform's own system is one of them and the recommended default. Going custom is valid.
5. **Lock in.** For a chosen reference, read `references/brands/<slug>.md` and run the lock-in procedure in `design-references.md`.
6. **Palette** per [references/palette.md](references/palette.md): follow and lock an existing palette; otherwise build 3–5 options from context (adapted from same-logic products on the web, plus built-in derivation), show each as quick-pick swatches and a small sample page, let the user pick, lock the pick, and record it in DESIGN.md.
7. **Interview** with [references/shared-intake.md](references/shared-intake.md) plus the core and profile, per Questions. Accept option numbers, labels, or free text.
8. **Motion.** Per [references/motion.md](references/motion.md): give each screen a motion profile, pick transitions by state relationship, inherit native motion before tuning. Deliver a Motion Map; never ask the user to design motion from scratch.
9. **Brief and plan check** per [references/anti-slop.md](references/anti-slop.md): write the design brief (subject world, the screen's job, one signature from the subject, rejected defaults with the next default each slides to, a block silhouette, where boldness is spent), run the self-test, then the plan check. On a confirmed library, reuse its ledger instead.
10. **Pilot** (new design or redesign only) per `design-library.md` §4. When the direction is still open between real alternatives, first ask whether to see two directions side by side or go with the recommended one. Build 1–2 pilot screens (real code when building, an HTML preview when design-only), run the slop gate on them ([references/slop-gate.md](references/slop-gate.md): scanner, screenshots, fresh-eyes review), then show them with the brief and the gate's score line, and ask one confirmation question. Adjust and re-show until the user confirms.
11. **Library and handoff.** On confirmation, write DESIGN.md with its Anti-slop ledger and the library (`design-library.md` §5), then give the handoff per [references/output-contract.md](references/output-contract.md) in one response.
12. **Build** the rest only when asked to build or implement ([Completion](#completion)).
13. **Verify** each built or changed component with [references/component-checklist.md](references/component-checklist.md) and each page or screen with [references/verification.md](references/verification.md), including the slop gate and the library sync check.

## Experience routing

### Core branches (exactly one)

- Personal website: [references/personal-website.md](references/personal-website.md)
- Marketing, product, or conversion website: [references/marketing-website.md](references/marketing-website.md)
- Web app UI, dashboard, admin panel: [references/application-ui.md](references/application-ui.md)
- E-commerce, marketplace, real estate, job board, directory: [references/ecommerce.md](references/ecommerce.md)
- Blog, editorial, docs, knowledge base, changelog: [references/content-docs.md](references/content-docs.md)
- AI chat, assistant, agent interface: [references/ai-chat.md](references/ai-chat.md)
- Marketing, newsletter, or transactional email: [references/email-template.md](references/email-template.md)
- Native or hybrid mobile app screens: [references/mobile-app.md](references/mobile-app.md)
- Native desktop app windows (macOS, Windows, GNOME, KDE): [references/desktop-app.md](references/desktop-app.md)

The six web cores pair with a layout file in `references/layouts/`. Email, mobile, and desktop do not.

Guards:
- Mobile app = native or hybrid screens. A responsive web page on a phone uses its web core, mobile-first.
- Desktop app = native window with OS chrome. A browser dashboard uses application-ui. Electron/Tauri uses desktop-app for the window and `web.md` for content.
- AI chat = the interface itself. A page promoting an AI product is marketing.
- Application UI gets no marketing-hero questions unless the screen really includes a product intro.

### Variants (at most one, only with its host core)

- Event or conference page, on marketing: [references/variants/event-page.md](references/variants/event-page.md)
- Nonprofit or donation page, on marketing: [references/variants/nonprofit-donation.md](references/variants/nonprofit-donation.md)
- Booking or reservation flow, on marketing, application UI, or mobile-app: [references/variants/booking.md](references/variants/booking.md)
- SaaS onboarding and empty states, on application UI, marketing, mobile-app, or desktop-app: [references/variants/saas-onboarding.md](references/variants/saas-onboarding.md)
- Community, social, or forum, on application UI or mobile-app: [references/variants/community-social.md](references/variants/community-social.md)

### Overlay

- Redesign of an existing experience: [references/redesign.md](references/redesign.md) plus the surface's core. A redesign is `build-new`; a change to one part is `fix-part`.

### Composition rule

One core, one profile per target, and at most one of: a variant (with its host core) or the redesign overlay. Workflow files (design library, intake, motion, anti-slop, slop gate, copy, output contract, checklists, modes) are always available and don't count. When a request spans two cores, use the one governing the designed surface, say so, and borrow only the other core's *Required context*, never its catalog. An unclear branch goes into the routing question.

## Interview behavior

- Mirror the user's language. Use concrete interface terms, not mood labels. Bilingual only when asked or clearly useful.
- The option catalog is decision support, not a checklist: options combine, free text overrides, irrelevant ones are skipped.
- Every question with options marks one **Recommended** (see [Questions](#questions)). Asked for a recommendation outright: give one coherent combination and its tradeoff in a line.
- No pilot, final prompt, or build while an intent decision is open (unattended: deliver the options and stop).

## Baselines

Defaults on every result, not interview questions (except the gated topics in `shared-intake.md`).

**Accessibility floor** (hard floor; may be raised, never lowered):
- color contrast that meets the accessibility target (WCAG 2.2 AA by default) and non-color status cues, in every shipped theme;
- visible focus and keyboard access for interactive controls;
- the platform's accessibility settings honored: text scaling / Dynamic Type, reduced motion (replaced by a calmer equivalent per `motion.md`), reduced transparency, increased or high contrast;
- minimum target size: 24 CSS px web, 44 pt Apple touch, 48 dp Android, platform control sizes on desktop;
- no flashing above three per second, no scroll-jacking, nothing moving inside text being read.

**Defaults** (override with a stated cost):
- responsive or adaptive layout for the platform and device priority (size classes, breakpoints, resizable windows);
- semantic structure, readable hierarchy, native controls before custom ones;
- realistic states where relevant: empty, loading, error, disabled, success;
- native-first motion fitted to the screen (`motion.md`).

## Privacy and accuracy

- External design or generation services are third parties: no secrets, private URLs, internal metrics, customer lists, unpublished roadmap, personal contacts, or proprietary data in their prompts without explicit approval.
- Generalize confidential context. Use labeled placeholders for missing assets, screenshots, metrics, testimonials, prices, or customer names. Missing copy may be drafted from the brief and marked `[draft copy]`, never with an invented fact ([references/copy.md](references/copy.md)).
- Never invent product claims, social proof, capabilities, or brand assets.
- Separate visual exploration from production-ready implementation.
- References and cloned pages are inspiration: borrow principles, scales, and patterns, never logos, trademarks, product imagery, copy, or unlicensed proprietary typefaces.

## Completion

Deliver per [references/output-contract.md](references/output-contract.md).

When the request asked to build, implement, or fix, the handoff is a midpoint. Then:

1. Write or merge DESIGN.md and the library per `design-library.md` §5: where DESIGN.md was found (repo root, `docs/`, or `design/`), else at the repo root, with the library in `docs/designs/` unless DESIGN.md's `Library:` line names another folder. A new design has already done this at pilot confirmation. In `fix-part`, update the files of the components and screens touched, and DESIGN.md only when tokens changed.
2. Implement with the Final Prompt and DESIGN.md as the spec. Any subagent or later session that builds a component or screen gets the DESIGN.md Anti-slop ledger and the Avoid list in its instructions; a brief only protects the work that reads it. Reuse the existing stack, components, tokens, and conventions. In an empty repo, scaffold the simplest sensible app for the experience and platform, on the native toolkit unless the user chose otherwise, and state the choice.
3. Verify: component checklist on every component built or touched, then `verification.md` on each page or screen with the tools available (the slop gate included), then the library sync check. Fix failures and re-check, and set each verified item's status in its library file.
4. Report what was built, how to run it, what was verified and how, what could not be verified here (for example "VoiceOver pass needs a device"), the library files written or changed, and Build Notes that affected the build.

Design-only requests (a prompt, a critique, a standalone DESIGN.md) stop after the handoff. A new design confirmed through its pilot in a writable project has its library written at that point; otherwise library files are written only when the user asks.
