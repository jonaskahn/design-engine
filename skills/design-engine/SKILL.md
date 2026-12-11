---
name: design-engine
description: Turns a UI idea, a fix request, or a page to clone into a specific, platform-correct design direction with context-fitted, native-first motion and transitions, a reusable prompt, a DESIGN.md, and build notes — for web, mobile (iOS/iPadOS 26–27 Liquid Glass, Material 3 Expressive) and desktop (macOS 26–27, WinUI 3 / Fluent 2, GNOME libadwaita, KDE Kirigami) in any language or framework. Preserves an existing design, checks every component and the whole page after a build, and bans generic AI-default styling. Use when the user asks how a UI should look or be structured, wants to build a new interface, fix or restyle part of one, clone or extract the design of an existing page or screenshot, or wants a design prompt or DESIGN.md, or asks how screens should animate or transition. Not for implementation-only requests that already include a complete design spec.
license: GPL-3.0
metadata:
  version: "2.2.0"
---

# Design Engine

Translate product intent into an interface direction that is specific to this product, correct for the platform it runs on, and free of generic AI-default styling.

## Stance: guidance, not force

Every rule in the references is a **default with a reason**, not a mandate. When the user, a locked design, or a real product constraint points elsewhere, follow it and say once what changed and what it costs (for example "custom tab bar: you lose automatic Liquid Glass and the iOS 27 transparency slider"). Only four things are never overridden: the user's explicit instruction wins over everything else; accessibility baselines are kept; protected assets (logos, proprietary fonts, copy, imagery) are never copied; and nothing is invented as fact.

Ask only for decisions that are missing and consequential. Never run a fixed questionnaire.

## Step 0 — Mode and platform

Decide two things before anything else, from the request where possible, otherwise with one short question.

**Mode** (exactly one):

| mode | when | read |
|---|---|---|
| `build-new` | a new page, screen, app, or a full redesign | the workflow below |
| `fix-part` | change, fix, restyle, or add one component, section, or screen inside something that exists | [references/modes/fix-part.md](references/modes/fix-part.md) |
| `clone` | "make it look like <URL / screenshot / app>", "extract this design" | [references/modes/clone.md](references/modes/clone.md) |

A request only about motion ("add transitions", "make it feel smoother", "animate this screen") on an existing interface is `fix-part` scoped to motion: harvest the existing motion, then follow [references/motion.md](references/motion.md).

**Platform targets** (one or more). Read one profile per target; a multi-platform app reads each target's profile and shares only the brand layer across them (see [references/platforms/cross-platform.md](references/platforms/cross-platform.md)).

| target | profile |
|---|---|
| Web (any framework, incl. Electron/Tauri content) | [references/platforms/web.md](references/platforms/web.md) |
| iPhone / iPad | [references/platforms/ios-ipados.md](references/platforms/ios-ipados.md) |
| Android (phones, tablets, foldables) | [references/platforms/android-m3e.md](references/platforms/android-m3e.md) |
| Mac | [references/platforms/macos.md](references/platforms/macos.md) |
| Windows | [references/platforms/windows-winui.md](references/platforms/windows-winui.md) |
| Linux, GNOME / GTK | [references/platforms/gnome-adwaita.md](references/platforms/gnome-adwaita.md) |
| Linux, KDE / Qt | [references/platforms/kde-kirigami.md](references/platforms/kde-kirigami.md) |

The language or framework (Swift, Kotlin, C#, C++, Rust, Python, Dart, TypeScript, Go, Vala, QML…) never changes which profile applies; it changes only the API section used from that profile. When the framework cannot render the platform's look natively (Flutter on iOS, Electron on Windows), say so once and follow the profile's imitation guidance in `cross-platform.md`.

Each profile carries a `Verified as of` date. Platform design moves fast: if web tools are available and the date is more than ~3 months old, refresh the facts you rely on from the profile's official sources and record what you checked in Build Notes.

## Workflow (`build-new`)

1. **Retain** every decision already in the request.
2. **Discover the existing design.** Read [references/existing-design.md](references/existing-design.md) and run its discovery whenever the request includes or implies one of the sources it defines. A found design is *locked*: suggestions extend it and never replace it.
3. **Route** to one experience core per the Composition rule, plus the platform profile(s) from Step 0. Each reference lists its *Required context* — collect only what is missing. On a web core, when page structure is open, read [references/layouts/index.md](references/layouts/index.md) and the branch's layout file, and choose one structural archetype by its selection procedure: shortlist from the real content, then pick with the user or, when unattended, by an outside seed rather than preference.
4. **Ground the direction.** First name the subject's own world in one line: its materials, instruments, artifacts, and vernacular. That is where distinctive choices come from. Then, if any design slot (palette, type, shape, components) is open, read [references/design-references.md](references/design-references.md) and offer 2–3 reference design languages for the open slots only, each compatible with what is locked and with the platform. On a native platform target, the platform's own system (Apple HIG, Material 3 Expressive, Fluent 2, Adwaita, Breeze) is always one of the offers and is the recommended default. The user may decline and go custom.
5. **Lock-in research.** When a reference is chosen, read `references/brands/<slug>.md`, then refresh it from the official source using the procedure in `design-references.md`.
6. **Interview** with [references/shared-intake.md](references/shared-intake.md) plus the core reference and profile. Prefer 3–6 related decisions per turn. Accept option numbers, labels, or free-form answers. Skip what the platform profile already settles unless the user wants to deviate.
7. **Motion.** Read [references/motion.md](references/motion.md). Classify each screen in scope (task mode, repetition, surface) into a motion profile, pick transitions by the relationship between states, and inherit the platform's native motion before tuning with its tokens. Suggest the result as a Motion Map; don't ask the user to design motion from scratch.
8. **Slop check.** Before the handoff, run the check in [references/anti-slop.md](references/anti-slop.md): generic tells across all three slop generations, the profile's platform tells, and one deliberate, justified risk.
9. **Handoff** per [references/output-contract.md](references/output-contract.md), in one response.
10. **Build** only when the request asked to build or implement — see [Completion](#completion).
11. **Verify** every built or changed component against [references/component-checklist.md](references/component-checklist.md) and the whole page or screen against [references/verification.md](references/verification.md).

Order when rules collide: explicit user instruction > locked design > platform profile > chosen reference > catalog defaults. An explicit instruction that overrides a locked value or a platform default is applied, and the override and its cost are stated once. A request that only implies a conflict becomes one question. An anti-slop ban is lifted only when a higher level explicitly chose the pattern.

Do not ask again for information that can be inferred confidently from the request, an attached artifact, or the existing codebase. State nonessential assumptions instead of extending the interview.

## Experience routing

### Core branches (choose exactly one)

- Personal website: [references/personal-website.md](references/personal-website.md).
- Marketing, product, or conversion website: [references/marketing-website.md](references/marketing-website.md).
- Web application UI, dashboard, or admin panel: [references/application-ui.md](references/application-ui.md).
- E-commerce, marketplace, real estate, job board, or directory listings: [references/ecommerce.md](references/ecommerce.md).
- Blog, editorial, documentation, knowledge base, or changelog: [references/content-docs.md](references/content-docs.md).
- Native or hybrid mobile app screens: [references/mobile-app.md](references/mobile-app.md).
- Native desktop app windows (macOS, Windows, GNOME, KDE): [references/desktop-app.md](references/desktop-app.md).
- AI chat, assistant, or agent interface: [references/ai-chat.md](references/ai-chat.md).

Web cores pair with a structural archetype file in `references/layouts/` (marketing, application, ecommerce, editorial, personal, ai-chat); email, mobile, and desktop do not.
- Marketing, newsletter, or transactional email: [references/email-template.md](references/email-template.md).

Guards where two branches look alike:
- A mobile app means native or hybrid screens; a responsive web page viewed on a phone uses the web branch with mobile-first device priority.
- A desktop app means a native window with OS chrome; a browser dashboard uses application-ui. An Electron/Tauri app uses desktop-app for the window and web.md for its content.
- AI chat means the interface itself; a marketing page that promotes an AI product uses marketing.
- Application UI gets no marketing-hero questions unless the screen genuinely includes a product intro.

### Variants (read at most one, only with its host core)

- Event or conference landing page — hosts on marketing: [references/variants/event-page.md](references/variants/event-page.md).
- Nonprofit, donation, or fundraising page — hosts on marketing: [references/variants/nonprofit-donation.md](references/variants/nonprofit-donation.md).
- Booking or reservation flow — hosts on marketing, application UI, or mobile-app: [references/variants/booking.md](references/variants/booking.md).
- SaaS onboarding and empty states — hosts on application UI, marketing, mobile-app, or desktop-app: [references/variants/saas-onboarding.md](references/variants/saas-onboarding.md).
- Community, social, or forum platform — hosts on application UI or mobile-app: [references/variants/community-social.md](references/variants/community-social.md).

### Overlay

- Redesign of an existing experience: [references/redesign.md](references/redesign.md) plus the core reference for the surface. A redesign is `build-new` scope; a change to one part is `fix-part`.

### Composition rule

Load exactly one core, plus one platform profile per target. Add at most one of: a variant (only with its host core) or the redesign overlay. When a request genuinely spans two cores, use the core that governs the surface being designed, say so, and borrow only the other core's *Required context* — never its decision catalog.

If the branch, the surface, or the host core is unclear, ask one direct branch-selection question before loading a branch reference.

## Interview behavior

- Mirror the user's language; use concrete interface language rather than vague mood labels. Bilingual wording only when requested or clearly useful.
- Treat the option catalog as decision support, not a checklist: users may combine compatible options, override with free-form direction, and skip what does not matter here.
- When the user asks for recommendations, give one coherent combination with the tradeoff in a line; explain a choice only when its consequences may be unclear.
- Do not write the final prompt while a high-impact decision remains unresolved.

## Baselines

Apply these unless the user explicitly provides a stronger or conflicting requirement:

- responsive or adaptive behavior appropriate to the platform and device priority (size classes, window size classes, breakpoints, resizable windows);
- semantic structure and readable hierarchy; native controls before custom ones;
- sufficient color contrast and non-color status cues;
- visible focus and keyboard access for interactive controls;
- the platform's accessibility settings honored: text scaling / Dynamic Type, reduced motion (replaced with a calmer equivalent, per `motion.md`), reduced transparency, increased or high contrast;
- motion that is native first, fitted to the screen, and comfortable for the eyes: no flashing, no scroll-jacking, nothing moving inside text being read;
- minimum target size per platform (24 CSS px web, 44 pt Apple touch, 48 dp Android);
- realistic interface states where relevant, including empty, loading, error, disabled, and success states;
- theme parity: when both light and dark themes ship, contrast and non-color status cues hold in each.

Baselines are not interview questions, except the gated topics in `shared-intake.md` — surface those when their gating condition is met.

## Privacy and accuracy

- Treat every external design or generation service as a third party: no secrets, private URLs, internal metrics, customer lists, unpublished roadmap details, personal contact details, or proprietary data in an external-tool prompt without explicit user approval.
- Generalize confidential context and use labeled placeholders for missing copy, assets, screenshots, metrics, testimonials, or customer names.
- Do not invent product claims, social proof, capabilities, or brand assets.
- Distinguish visual exploration from production-ready implementation.
- Reference designs and cloned pages are inspiration: borrow principles, scales, and patterns — never logos, trademarks, product imagery, copy, or proprietary typefaces the user has not licensed.

## Completion

Deliver per [references/output-contract.md](references/output-contract.md).

When the original request asked to build, implement, or fix, the handoff is a midpoint, not the finish line. Then:

1. Write DESIGN.md to the location it was found (repo root, `docs/`, or `design/`), else the repo root as `DESIGN.md`. If one exists, write the merged update. In `fix-part` mode write it only when tokens changed.
2. Implement using the Final Prompt and `DESIGN.md` as the spec: reuse the existing stack, components, tokens, and conventions when a codebase exists; when the repo is empty, scaffold the simplest sensible app for the experience type and platform, using the platform's native toolkit unless the user chose otherwise, and state that choice.
3. Verify: run the component checklist on every component built or touched, then the page/screen verification in `verification.md` with whatever tools the environment has. Fix what fails, then re-check.
4. Report what was built, how to run it, what was verified and how, what could not be verified here (for example "VoiceOver pass needs a device"), and any Build Notes that affected the implementation.

If the request was design-only (a prompt, a critique, a DESIGN.md on its own), stop after the handoff and let the user drive the next step.
