---
name: design-engine
description: Turns a UI idea, a fix request, or a page to clone into a platform-correct design direction, native-first motion, a reusable prompt, and a design library (DESIGN.md plus per-foundation, component, and screen files in docs/designs/) that later runs reuse. Covers web, mobile (iOS/iPadOS 26–27 Liquid Glass, Material 3 Expressive) and desktop (macOS 26–27, WinUI 3, GNOME libadwaita, KDE Kirigami) in any language. Reuses an existing design first, never assumes intent, reads the market and current trends, remembers taste across projects, settles a new look in one direction pick, confirms it through pilot screens, and checks every result with a scanner, screenshot tests, and isolated anti-slop, UX, and context-alignment reviewers grounded in the usability canon. Use when the user asks how a UI should look, behave, animate, or be structured; wants to build, fix, restyle, clone, or continue an interface; or wants a design prompt or DESIGN.md. Not for implementation-only requests that carry a complete design spec.
license: GPL-3.0
metadata:
  version: "2.7.1"
---

# Design Engine

Turn product intent into an interface direction specific to this product, correct for its platform, free of generic AI defaults, and usable at a glance: a conventional skeleton with a specific skin ([references/ux-principles.md](references/ux-principles.md) §1).

## Stance: guidance, not force

Every rule in the references is a default with a reason. When the user, a locked design, or a real constraint points elsewhere, follow it and state once what changed and what it costs (for example "custom tab bar: you lose automatic Liquid Glass and the iOS 27 transparency slider").

**Hard floors.** No instruction lowers these: the accessibility floor in Baselines, protected assets (logos, proprietary fonts, copy, imagery) never copied, nothing invented as fact, and no false persuasion (fake countdowns, invented scarcity or activity, costs revealed late, pre-checked consent, disguised ads: `ux-principles.md` UX-F3). A user request that would break a floor gets the closest compliant version plus one line on why.

**Precedence** is one ladder, highest first: the hard floors above (nothing lifts them) > Hard rules (lifted only by an explicit user instruction that names the pattern; a ledger entry, a reference, or a reason in the brief never lifts one) > explicit user instruction > locked design > platform profile > chosen reference > catalog default, Soft rules included. The user's memory (`~/.design-engine`, [references/user-store.md](references/user-store.md)) is not a level in this chain: it sets which option is **Recommended**, only among options the chain allows, and never lifts a floor or a Hard rule. An explicit override is applied and its cost stated once. A request that only implies a conflict becomes one question. A Soft rule (an anti-slop tell or a `UX-S*` rule) lifts when a level above it chose otherwise or the brief records a reason tied to the subject. The Hard rules are the Hard tells in `anti-slop.md` → Tiers plus the `UX-H*` rules.

## Questions

Nothing is built on a guess. Every decision is one of two kinds:

- **Intent**: what the user wants. Which screens, which features and content they hold, who it is for, the top tasks and how often people do them, which part to change and how far the change reaches, which direction among real alternatives, which palette, any departure from a platform convention. Intent is never assumed. When the request, an attachment, the codebase, or the library settles it, use it and tag where it came from. When nothing settles it, offer options (below) before building anything.
- **Craft defaults**: how to do it well. Spacing, focus rings, state coverage, feedback and undo, form mechanics, motion levels, platform conventions, the accessibility floor. These are the skill's job: apply them, tag them `[default]`, and don't ask.

**Options when intent is unclear.** Offer 2–4 concrete options built from the request and the detected app, never from a fixed list. Each option is one line naming what the user would get (the screens, the features, or the visible direction). Mark one recommended, with a reason tied to the context. Free text always overrides. An option that adds a capability the product doesn't have yet says so ("adds: usage meter, new feature"). Example for "add a billing screen" in a SaaS app: (1) plan and invoices · (2) payment methods and tax details · (3) both plus a usage meter. Recommended: 1, because the app has no payment flow yet.

**Every option set carries a recommendation.** Whenever the skill proposes options (intent, scope, references, layouts, palettes, pilot directions, next screen, a fix's boundary), it marks one as **Recommended** with a one-line reason tied to this app's context, never "it depends". The user can accept it with one word; it is a default to take or reject, never a pick made for them. A yes/no question names the recommended answer too.

- Ask only what changes the result. Never run a fixed questionnaire, and never ask what the request, an attachment, the codebase, the locked design, or the platform profile already answers.
- Batch: one routing question at most. It carries intent, top tasks, mode, platform, and branch, plus posture when the core branch doesn't settle it, the market when signals conflict, and the archetype shortlist (2–4 options, one Recommended) on a web core with open page structure. It holds at most four of these decisions, most consequential first. Anything beyond four is stated as a `[default]` and stays open to correction. Then 3–6 related decisions per interview turn. Decisions that only shape one design (hero format, navigation style, density level) are bundle details or craft defaults, never extra turns.
- Every open intent decision is settled before the pilot or any build starts.
- **Unattended** (scheduled run, or no answer coming): nothing is built on an open decision. Run detection, prepare the options for every open decision with their previews (direction bundles and their sample pages per `direction.md`, or palette samples per `palette.md` §3 when color is the only open slot), deliver them in one response as the questions to answer, and stop. Optional icons are such a decision: build with the already-approved icons only and deliver the Icon Plan as an open question (`iconography.md` §9). Work whose decisions are all settled (a confirmed library, a fully specified `fix-part`) continues, with the craft defaults it applied listed in Build Notes.

## Step 0 — Detect, then mode, platform, branch

**Detect first.** When a project is in reach, run [references/design-library.md](references/design-library.md) §1 before anything else: read DESIGN.md and its library, fall back to the code, and state the inventory in a few lines. Detection settles whether this is a **confirmed library**, a **code-only design**, a **pilot pending**, or a **new design**, and that state often settles the mode too.

**Then the user store.** Read `~/.design-engine/memory.md` and `index.md` when they exist, and open only the entries that match this task (`user-store.md` §1). Add one line for it to the inventory; with no store, say nothing.

**Then the target market.** Settle it from signals about the product, never from the user's own location or language ([references/markets.md](references/markets.md) §1). No signal means the global default (US English), stated in one line. Conflicting signals go into the routing question.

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

A new design reaches its pilot in three question turns at most: the routing question (intent, scope and top tasks, mode, platform), the direction pick, and the pilot confirmation. The first two are skipped when the request, the code, or the library already answers them.

1. **Retain** every decision already in the request. When the intent is unclear (which screens, which features, which tasks matter most), offer options per [Questions](#questions) in the routing question.
2. **Detect** per Step 0. A confirmed library or a found design is *locked*: extend it, never replace it. Load only the library files the task needs (`design-library.md` §2). A confirmed library already answers steps 4–6, so skip them unless the redesign overlay reopens a slot.
3. **Route** to one core (Composition rule) plus the Step 0 profiles. Collect only the missing *Required context*. On a web core with open page structure, read [references/layouts/index.md](references/layouts/index.md) and the branch layout file, and pick one archetype by its procedure (the shortlist rides in the routing question, so it costs no turn).
4. **Ground and brief stub.** Name the subject's own world in one line: materials, instruments, artifacts, vernacular. Then write the brief stub per [references/anti-slop.md](references/anti-slop.md) → Brief stub: the job, the top tasks, the posture, the skeleton conventions kept ([references/ux-principles.md](references/ux-principles.md) §5), the market ([references/markets.md](references/markets.md) §2), the rejected defaults with the next default each slides to, and 2–3 readings of the subject's world. Then run the trend check per [references/trends.md](references/trends.md): with no style given it grounds the bundles, with a named style it finds that style's current form, and whatever is becoming the default look joins the Rejected line. Every option offered from here on is checked against the stub. It is a statement, not a question. On a confirmed library, the ledger is the stub and no trend check runs.
5. **Direction pick** per [references/direction.md](references/direction.md), in one question turn: list the open visual slots (reference, palette, type, shape and density, character), build three bundles from the stub's readings (on the web each names its icon set, `iconography.md` §2; the user's memory sets which bundle is Recommended), pre-check each against the stub, show each as a card and a sample page, and ask for a pick, a mix, or two to see as pilots. Theme strategy and the remaining intent decisions ride in the same turn. When no slot is open, skip this step. When only one is open, the bundles are that slot's options.
6. **Lock in** the pick per `direction.md` §4: the reference's lock-in procedure (`references/brands/<slug>.md`, `design-references.md`), the palette per [references/palette.md](references/palette.md) §3–4, and type, shape, and density as `[user]` decisions.
7. **Interview** with [references/shared-intake.md](references/shared-intake.md) plus the core and profile, per Questions, only for decisions still open after step 5. This is usually nothing: a question that depends on the pick is asked in the direction pick turn as a conditional line ("if you pick 2: …"), so it needs no turn of its own. Accept option numbers, labels, or free text.
8. **Motion.** Per [references/motion.md](references/motion.md): give each screen a motion profile, pick transitions by state relationship, inherit native motion before tuning. Deliver a Motion Map; never ask the user to design motion from scratch.
9. **Full brief and plan check** per [references/anti-slop.md](references/anti-slop.md): complete the stub into the design brief (the signature from the picked bundle's idea, a block silhouette, where boldness is spent), run the self-test, then the plan check, which now includes the UX plan check (skeleton conventions kept, top tasks reachable without disclosure, states and closure planned). On a confirmed library, reuse its ledger instead.
10. **Pilot** (new design or redesign only) per `design-library.md` §4. Build 1–2 pilot screens (real code when building, an HTML preview when design-only), or the same screen once per bundle when two were picked in step 5. Run the slop gate on them ([references/slop-gate.md](references/slop-gate.md): scanner, screenshots, and the isolated review agents in [references/review-agents.md](references/review-agents.md)), then show them with the brief, the Icon Plan for every optional icon ([references/iconography.md](references/iconography.md) §9), and the gate's score line, and ask one confirmation question that covers both. Adjust and re-show until the user confirms.
11. **Library and handoff.** On confirmation, write DESIGN.md with its Anti-slop ledger and the library (`design-library.md` §5), save what the user store keeps (`user-store.md` §5: the confirmed style, new trend findings, a researched market note, habits for `memory.md`), then give the handoff per [references/output-contract.md](references/output-contract.md) in one response, ending with the list of store writes.
12. **Build** the rest only when asked to build or implement ([Completion](#completion)).
13. **Verify** each built or changed component with [references/component-checklist.md](references/component-checklist.md) (forms also with [references/forms.md](references/forms.md)) and each page or screen with [references/verification.md](references/verification.md), including the failure walk, the slop gate with the review agents its triggers call for, and the library sync check.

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

One core, one profile per target, and at most one of: a variant (with its host core) or the redesign overlay. Workflow files (design library, direction pick, intake, motion, comfort, iconography, trends, markets and their notes, user store, anti-slop, UX principles, forms, slop gate, review agents, copy, output contract, checklists, modes) are always available and don't count. When a request spans two cores, use the one governing the designed surface, say so, and borrow only the other core's *Required context*, never its catalog. An unclear branch goes into the routing question.

## Interview behavior

- Mirror the user's language. Use concrete interface terms, not mood labels. Bilingual only when asked or clearly useful.
- The option catalog is decision support, not a checklist: options combine, free text overrides, irrelevant ones are skipped.
- Every question with options marks one **Recommended** (see [Questions](#questions)). Asked for a recommendation outright: give one coherent combination and its tradeoff in a line.
- No pilot, final prompt, or build while an intent decision is open (unattended: deliver the options and stop).

## Baselines

Defaults on every result, not interview questions (except the gated topics in `shared-intake.md`).

**Accessibility floor** (hard floor; may be raised, never lowered):
- color contrast that meets the accessibility target (WCAG 2.2 AA by default) and non-color status cues, in every shipped theme;
- visible focus and keyboard access for interactive controls, and an accessible name on every control, icon-only ones included (UX-F4);
- the platform's accessibility settings honored: text scaling / Dynamic Type, reduced motion (replaced by a calmer equivalent per `motion.md`), reduced transparency, increased or high contrast;
- minimum target size: 24 CSS px on the web, and the touch size on a coarse pointer (`@media (pointer: coarse)`); 44 pt Apple touch, 48 dp Android, platform control sizes on desktop (UX-F1);
- a market's legal accessibility floor applied when it sits above WCAG 2.2 AA (`markets.md` §2);
- color never the only carrier of state or meaning (UX-F2);
- no flashing above three per second, no scroll-jacking, nothing moving inside text being read.

**Defaults** (override with a stated cost):
- responsive or adaptive layout for the platform and device priority (size classes, breakpoints, resizable windows);
- semantic structure, readable hierarchy, native controls before custom ones;
- realistic states where relevant: empty, loading, error, disabled, pending, success, and a closure state at the end of every flow (UX-S10);
- feedback within the response-time limits, undo or a named confirmation for destructive actions, and work never lost (UX-H6–H8);
- native-first motion fitted to the screen (`motion.md`);
- comfortable space, text, and contrast for the project's density level, checked by the scanner after the build (`comfort.md`);
- icons only where they earn their place, from one set, with every optional placement confirmed (`iconography.md`).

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
2. Implement with the Final Prompt and DESIGN.md as the spec. Any subagent or later session that builds a component or screen gets the DESIGN.md Anti-slop ledger (with its Conventions block) and the Avoid list in its instructions; a brief only protects the work that reads it. Review agents get only the inputs `review-agents.md` lists. Reuse the existing stack, components, tokens, and conventions. In an empty repo, scaffold the simplest sensible app for the experience and platform, on the native toolkit unless the user chose otherwise, and state the choice.
3. Verify: component checklist on every component built or touched, then `verification.md` on each page or screen with the tools available (the slop gate included), then the library sync check. Fix failures and re-check, and set each verified item's status in its library file.
4. Report what was built, how to run it, what was verified and how, what could not be verified here (for example "VoiceOver pass needs a device"), the library files written or changed, the user-store writes (`user-store.md` §5), and Build Notes that affected the build. For work that ships to real people, Build Notes recommend a three-user think-aloud session on the primary task: agent review is not user testing (`ux-principles.md` §7).

Design-only requests (a prompt, a critique, a standalone DESIGN.md) stop after the handoff. A new design confirmed through its pilot in a writable project has its library written at that point; otherwise library files are written only when the user asks.
