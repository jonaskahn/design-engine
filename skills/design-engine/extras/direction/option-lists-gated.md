# Intake: gated topics

Lazy: load when a gate in `extras/direction/option-lists.md` opens (motion override, accessibility or localization signal) or controls are asked directly. Asked as same-turn lines of the direction pick, or in `tune`.

## Motion

Override vocabulary, when the brand, a lock or the user's words point away from the context default:

- no animation: level 0
- very subtle feedback only: level 1 everywhere
- noticeable but restrained: the context default
- strong sense of motion: the Bold ceiling (`elements/motion.md` → Read the screen), moments 3
- highly dynamic showcase: 3 where context and range allow; eye-comfort rules still hold

## Controls

Primary action style: rounded solid · rounded outline · square solid · square outline · text-only · solid primary with outline secondary · one oversized primary with quiet secondaries · custom. Application UI: this is the control language, not one style for every action. Radius comes from the locked or referenced shape scale.

## Accessibility target

Options: WCAG 2.2 AA (default) · WCAG 2.2 AA plus a WCAG 2.1 AA citation (when a contract names 2.1) · WCAG 2.2 AAA for selected criteria · a named in-house standard. Reduced motion, focus and keyboard are already mandated; don't re-ask them.

## Localization and direction

- **Scope:** single language · localizable now, one language first · multi-language from launch.
- **Direction:** LTR only · LTR and RTL (mirrored layout with logical properties, not just text alignment) · RTL primary.
- **Expansion:** fixed layouts (one language, controlled copy) · flexible, with room for expansion (`TEXT.expansion`; short UI strings expand far more).

RTL in scope: mirror layout, directional icons (`elements/icons.md` → Direction), and progress or timeline order. Record `text-direction: ltr + rtl` in DESIGN.md settings so the scanner checks physical properties (`rtl-physical`). Never bake translatable text into images.
