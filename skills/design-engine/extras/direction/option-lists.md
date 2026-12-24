# Intake catalogs

Load for the direction pick (bundle axes, same-turn questions) or a slot asked directly; never at session start. How to ask: `intake/request.md`.

A locked design answers its own slots; a chosen reference supplies type, shape and motion; color always goes through `direction/palette.md`. New design: composition, density, cards and typography are bundle axes of one pick (`direction/pick.md`), never asked one by one. Ask a catalog directly only for what the pick leaves open, in `tune`, or for a partial design with one open slot.

## Composition

- **Character:** restrained and minimal · content-led · product-led · showcase-led · custom. Turn it into visible decisions on hierarchy, whitespace, imagery and emphasis; never an unexplained adjective in the prompt.
- **Organization:** a few high-priority modules · section-by-section explanation · card-based modules · alternating editorial sections · timeline or process narrative · dense information structure · custom.
- **Density:** very spacious · light but sufficient · complete but clean · compact · information-dense; maps to `rules/comfort.md` → Levels. A dense card grid with a very spacious look needs an explicit priority.
- **Cards:** avoid where possible · one content type only · most modules · custom.

## Theme

Web, when open: it changes every later palette decision. Skip when a lock settles it ("locked from <source>") or on a native target (both themes, following the system). Email: its own Dark mode decision (`products/email.md`).

- Light only · dark only · **both (Recommended)**.
- Both: follow system `prefers-color-scheme` with a manual override (**Recommended**) · default light with toggle · default dark with toggle · force one mode.

## Typography

- **Pairing:** single sans · serif display with sans body · sans with monospace for technical content · custom.
- **Voice:** neutral · editorial · technical · warm · expressive. State the visible consequence: x-height, stroke contrast, tracking, weight range, scale ratio.

Name a typeface only when the user supplied it, a lock or reference uses it, or licensing is understood and the target provides it. Never default to the reflex faces in `rules/anti-slop.md`.

## Imagery

Real people or photography · product screenshots or interface visuals · pattern or texture from the brand's own assets · illustration-led · 3D with a stated purpose only · video-led · mixed photography and product · minimal, layout-led · custom.

Record whether assets exist; use explicit placeholders. Never invent photography, screenshots or brand art.

## Controls

Primary action style, asked only directly: `extras/direction/option-lists-gated.md` → Controls.

## Motion

Never asked by default (`elements/motion.md` → Read the screen). Brand, lock or the user's words point elsewhere: `extras/direction/option-lists-gated.md` → Motion.

## Device priority

Desktop first · mobile first · equally strong · custom. Native: the target set (plus tablets, foldables, resizable windows); look asked once (`intake/look.md` → Look question). Ask which target leads only when targets pull the layout apart; else the first target the request names leads. Priority changes composition and interaction priorities; it never permits a broken secondary layout.

## Accessibility target (gated)

A market legal floor applies without asking. Otherwise ask only on signals (options: `extras/direction/option-lists-gated.md`): regulated, public-sector or enterprise context; EU consumer product under the EAA (e-commerce, banking, transport, e-books, communications); EU procurement; a named standard. Else state WCAG 2.2 AA as `[default]`.

## Localization and direction (gated)

Ask only when the request mentions several languages, markets or regions, holds non-Latin content, or the code has i18n: options in `extras/direction/option-lists-gated.md`. Else language and direction follow the market (`intake/market.md` → Choose): one language, its direction, layouts that tolerate longer strings without truncation, under the market's tag.
