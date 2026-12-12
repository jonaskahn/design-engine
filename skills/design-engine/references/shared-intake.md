# Shared Intake

Catalog of decisions to draw from after the branch and core product facts are known. Ask only about unresolved decisions that will materially change the result. A locked existing design answers its own questions (see `existing-design.md`); a chosen reference design supplies type, shape, and motion choices; color always goes through `palette.md`.

In a new design, the visual slots in this catalog (composition character, density, card usage, typography) are not asked one by one. They are the axes the direction bundles vary along, and the user settles them all with one pick (`direction.md`). Theme strategy and the remaining intent decisions are asked in that same turn. The catalog is asked directly only for what the pick leaves open, in `fix-part`, and for a partial design with a single open slot.

## Contents

- Core fact support
- Scope and features
- Top tasks and posture
- Grouping
- Composition
- Color system (`palette.md`)
- Theme strategy
- Typography
- Imagery
- Controls
- Motion
- Device priority
- Accessibility target
- Target market
- Localization and text direction
- Completion check

## Core fact support

Ask for goals and audiences in free form. Offer examples only when the user needs choices, and do not force them when the real goal or audience is more specific.

## Scope and features

When the request doesn't say which screens or which features, never fill them in. Offer 2–4 scope options per `SKILL.md` → Questions, built from the request and the detected app: each names the screens or features it includes, one is recommended with a reason, and any option that adds a capability the product doesn't have says so. The user's pick becomes `[user]` in the direction.

## Top tasks and posture

Both ride in the routing question (`SKILL.md` → Questions) and feed the brief's Tasks and Posture lines (`ux-principles.md` §5).

- **Top tasks:** the user goal and the three tasks people do most, ranked. Intent: take them from the request, an attachment, or the existing app's navigation and analytics the user shares; otherwise offer 2–4 rankings built from the request, one **Recommended**. They decide what stays visible and what may sit behind a disclosure.
- **Posture:** sovereign (used for hours, daily) · transient (in and out for one task) · occasional (now and then, often first-time), plus the users' expertise. The core branch usually settles it: application UI and desktop tools lean sovereign, mobile utilities transient, marketing and onboarding occasional. State it with its origin tag. Ask only when the core doesn't settle it (a web app that could be daily or monthly). Posture bounds density in the direction pick (`direction.md` §1).

## Grouping

Group related decisions instead of asking one at a time.

1. composition, organization, and density;
2. theme strategy, asked in the direction pick turn (`direction.md` §3), or with the palette confirmation when color is the only open slot (`palette.md` §3);
3. typography and imagery;
4. controls, motion, and device priority;
5. accessibility target and localization, only when gated.

## Composition

### Character

- Restrained and minimal
- Content-led
- Product-led
- Showcase-led
- Custom direction

Translate the character into visible decisions about hierarchy, whitespace, imagery, and emphasis. Do not leave abstract adjectives unexplained in the final prompt.

### Content organization

- A few high-priority modules
- Vertical section-by-section explanation
- Card-based modules
- Alternating editorial sections
- Timeline or process narrative
- Dense information structure
- Custom organization

### Information density

The posture sets which of these the bundles may use (`direction.md` §1).

- Very spacious with little information
- Light but sufficient
- Complete but clean
- Compact and efficiency-first
- Information-dense

These map to the density levels in `comfort.md` §1: the first two to comfortable, "complete but clean" to regular, the last two to compact. A web product with no stated preference gets regular. Reconcile organization and density when they conflict. A dense card grid and a very spacious presentation need an explicit priority.

### Card usage

- Avoid cards where possible
- Cards for one content type only (projects, proof, or summaries)
- Cards for most modules
- Custom

## Color system

No fixed palette list. Follow `palette.md`: an existing palette is locked. Otherwise, in a new design, each direction bundle carries one palette (`direction.md`). When color is the only open slot, build 3–5 options from context, show quick-pick swatches and a small sample page per option, and lock the user's pick before the rest of the interview.

## Theme strategy

Ask in every web and email intake, because it changes every palette decision that follows. Skip it when a locked design settles it (state "locked from <source>") or on a native target, where the profile settles it: both themes, following the system setting.

### Theme support

- Light mode only
- Dark mode only
- Both light and dark (recommended)

### Default behavior (if both)

- Follow system `prefers-color-scheme` with a manual override (recommended)
- Default light with a manual toggle
- Default dark with a manual toggle
- Force one mode regardless of system setting

Dark surfaces, elevation, and the dark palette follow `palette.md` §2.

## Typography

Choose two things.

**Pairing:** single sans family; serif display with sans body; sans with monospace for technical content; custom.

**Voice:** neutral, editorial, technical, warm, expressive. State the visible consequence of the voice: x-height, stroke contrast, tracking, weight range, and scale ratio.

Describe hierarchy, weight, scale, and reading character. Name a typeface only when the user supplied it, a locked design or chosen reference uses it, or licensing is understood and the target environment provides it. Never default to the typefaces listed in `anti-slop.md`.

## Imagery

- Real people or photography
- Product screenshots or interface visuals
- Pattern or texture derived from the brand's own assets
- Illustration or graphic-led visuals
- 3D visuals, only with a stated purpose
- Video or moving-image-led visuals
- Mixed photography and product visuals
- Minimal imagery with layout-led presentation
- Custom imagery direction

Record whether assets already exist. Use explicit placeholders instead of inventing photography, screenshots, or brand artwork.

## Controls

### Primary action style

- Rounded solid button
- Rounded outline button
- Square solid button
- Square outline button
- Text-only action
- Solid primary with outline secondary
- One oversized primary action with secondary actions de-emphasized
- Custom control style

For application interfaces, read this as the broader control language rather than styling every action identically. Corner radius should come from the locked or referenced shape scale.

## Motion

Don't ask for motion by default. Derive each screen's motion profile from `motion.md` (task mode, repetition, surface), state it with the Motion Map, and ask only when the brand's character, a locked design, or the user's words point to a different intensity. These options are the override vocabulary, mapped to motion levels:

- No animation → level 0
- Very subtle feedback only → level 1 everywhere
- Noticeable but restrained → the context default from `motion.md`
- Strong sense of motion → browsing screens go to level 3; moment screens stay at 3; operating and reading stay at level 1
- Highly dynamic showcase motion → level 3 on marketing pages and immersive surfaces only; eye-comfort rules and the one-signature-moment limit still hold
- Custom motion direction

Motion gives orientation, feedback, or continuity. Decorative animation that competes with the main task is excluded.

## Device priority

- Desktop first
- Mobile first
- Equally strong on desktop and mobile
- Custom device or platform priority

For native apps, device priority is the set of platform targets from `SKILL.md` Step 0 (and tablets, foldables, or resizable windows within them). Ask only which target leads when the targets would pull the layout in different directions.

## Platform deviation

Ask only when the request hints at it ("make it look the same everywhere", "our own style"): follow each platform's native design, share a layout with native chrome, or one custom brand shell. Recommend native per platform and state the cost of the others once (see `platforms/cross-platform.md`).

Device priority changes composition and interaction priorities; it never permits a broken secondary layout.

## Accessibility target (gated)

A legal floor on the Market line (`markets.md`) applies without asking. Otherwise ask only when the request signals a regulated, public-sector, or enterprise context; an EU consumer-facing product covered by the European Accessibility Act (e-commerce, banking, transport, e-books, communications); EU procurement; or a named standard. Otherwise state WCAG 2.2 AA as the `[default]` and move on.

- Best-effort baseline
- WCAG 2.2 AA (default when asked)
- WCAG 2.1 AA (only when a contract or regulation cites it explicitly)
- WCAG 2.2 AAA for selected criteria
- A named in-house or client standard

Reduced motion, focus visibility, and keyboard access are already mandated by the skill's baselines, so do not re-ask them. Escalate detail only for AAA or a named in-house standard.

## Target market

Settled at Step 0 from signals about the product, never from the user's location (`markets.md` §1), and stated on the brief's Market line. Ask only when the signals conflict, in the routing question, with **Recommended: global (US English)** unless the product clearly serves one place. The Market line decides the defaults below (language, direction, formats) and can raise the accessibility target; the gated questions here then cover only what it leaves open.

## Localization and text direction (gated)

Ask only when the request mentions multiple languages, markets, or regions; contains non-Latin content; or the codebase already has i18n infrastructure. Otherwise state as `[default]`: a single language, left-to-right, and layouts that tolerate longer strings without truncation.

### Language scope

- Single language only
- Build localizable now, ship one language first
- Multi-language from launch

### Text direction

- Left-to-right only
- Left-to-right and right-to-left (mirrored layout using logical CSS properties, not just text alignment)
- Right-to-left primary

### Expansion tolerance

- Fixed layouts (single language, controlled copy)
- Flexible layouts that tolerate roughly 35% text expansion (short UI strings can expand far more)

When right-to-left is in scope, mirror layout, directional icons (`iconography.md` §7), and progress or timeline order, not only text alignment, and record `Text direction: ltr + rtl` in DESIGN.md so the scanner checks physical properties (`rtl-physical`). Never bake translatable text into images.

## Completion check

Before the handoff, confirm the choices form one coherent system. Reconcile theme strategy with palette, the accessibility target with the theme's contrast ratios, and everything with the locked design and chosen reference. Ask one targeted question if a conflict would otherwise force the final prompt to guess.
