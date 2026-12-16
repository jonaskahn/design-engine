# Intake catalogs

Lazy. Load it when building the direction pick, whose bundle axes and same-turn questions come from here (`direction/direction.md`), or when one slot is asked directly. Never at session start.

Option catalogs to draw from. How to ask: `core/ask.md`. A locked design answers its own slots. A chosen reference supplies type, shape and motion. Color always goes through `direction/palette.md`.

In a new design the visual slots here (composition, density, cards, typography) are not asked one by one. They are the axes the bundles vary along, settled with one pick (`direction/direction.md`). Ask a catalog directly only for what the pick leaves open, in `tune`, or for a partial design with one open slot.

## Composition

**Character:** restrained and minimal · content-led · product-led · showcase-led · custom. Translate it into visible decisions on hierarchy, whitespace, imagery and emphasis. Never leave an adjective unexplained in the prompt.

**Organization:** a few high-priority modules · section-by-section explanation · card-based modules · alternating editorial sections · timeline or process narrative · dense information structure · custom.

**Density:** very spacious · light but sufficient · complete but clean · compact · information-dense. Maps to levels in `craft/comfort.md` → Levels. A dense card grid and a very spacious look need an explicit priority.

**Cards:** avoid where possible · one content type only · most modules · custom.

## Theme

Ask in web intake when open: it changes every palette decision after it. Email uses its own Dark mode decision (`apps/email/app.md`). Skip when a locked design settles it ("locked from <source>") or on a native target (both themes, following the system).

- Light only · dark only · **both (Recommended)**.
- Both: follow system `prefers-color-scheme` with a manual override (**Recommended**) · default light with toggle · default dark with toggle · force one mode.

## Typography

Choose two things.

- **Pairing:** single sans · serif display with sans body · sans with monospace for technical content · custom.
- **Voice:** neutral · editorial · technical · warm · expressive. State the visible consequence: x-height, stroke contrast, tracking, weight range, scale ratio.

Name a typeface only when the user supplied it, a lock or reference uses it, or licensing is understood and the target provides it. Never default to the reflex faces in `craft/anti-slop.md`.

## Imagery

Real people or photography · product screenshots or interface visuals · pattern or texture from the brand's own assets · illustration-led · 3D with a stated purpose only · video-led · mixed photography and product · minimal, layout-led · custom.

Record whether assets exist. Use explicit placeholders. Never invent photography, screenshots or brand art.

## Controls

Primary action style: rounded solid · rounded outline · square solid · square outline · text-only · solid primary with outline secondary · one oversized primary with quiet secondaries · custom. In application UI read this as the control language, not one style for every action. Radius comes from the locked or referenced shape scale.

## Motion

Never asked by default (`craft/motion.md` → Read the screen). Override vocabulary, when the brand, a lock or the user's words point elsewhere:

- no animation → level 0
- very subtle feedback only → level 1 everywhere
- noticeable but restrained → the context default
- strong sense of motion → browsing to 3 for one signature moment, moments 3; operating and reading stay 1 (`craft/motion.md` → Read the screen)
- highly dynamic showcase → 3 where context and range allow; eye-comfort rules still hold

## Device priority

Desktop first · mobile first · equally strong · custom. Native: the target set (plus tablets, foldables, resizable windows). How native targets look is asked once, in `core/look.md` → Look question. Ask only which target leads when targets pull the layout in different directions. Device priority changes composition and interaction priorities. It never permits a broken secondary layout.

## Accessibility target (gated)

A market legal floor applies without asking. Otherwise ask only on signals: regulated, public-sector or enterprise context; EU consumer product under the EAA (e-commerce, banking, transport, e-books, communications); EU procurement; a named standard. Else state WCAG 2.2 AA as `[default]`.

Options: WCAG 2.2 AA (default) · WCAG 2.2 AA plus a WCAG 2.1 AA citation (when a contract names 2.1) · WCAG 2.2 AAA for selected criteria · a named in-house standard. Reduced motion, focus and keyboard are already mandated. Don't re-ask them.

## Localization and direction (gated)

Ask only when the request mentions several languages, markets or regions, holds non-Latin content, or the code has i18n. Else the language and direction follow the market (`markets/index.md` → Choose): one language, its direction, layouts that tolerate longer strings without truncation, under the market's tag.

- **Scope:** single language · localizable now, one language first · multi-language from launch.
- **Direction:** LTR only · LTR and RTL (mirrored layout with logical properties, not just text alignment) · RTL primary.
- **Expansion:** fixed layouts (one language, controlled copy) · flexible, with room for expansion (`TEXT.expansion`; short UI strings expand far more).

RTL in scope: mirror layout, directional icons (`craft/icons.md` → Direction), and progress or timeline order. Record `text-direction: ltr + rtl` in DESIGN.md settings so the scanner checks physical properties (`rtl-physical`). Never bake translatable text into images.
