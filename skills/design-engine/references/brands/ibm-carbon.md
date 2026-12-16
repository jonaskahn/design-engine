# IBM Carbon Design System
Lesson: density and grid discipline
Fit: application, content, ai-chat · Poor fit: marketing landing pages, personal sites
Register: dense · Theme: both, four themes
Source: https://carbondesignsystem.com/ ; `@carbon/themes` 11.87.0, `@carbon/colors`, `@carbon/styles` 1.121.0, `@carbon/motion` on npm (published) · Verified: 2026-12-16
Colour, light (White): background `#ffffff` · layer-01 `#f4f4f4` · text-primary `#161616` · text-secondary `#525252` · border-subtle `#c6c6c6` · interactive and focus `#0f62fe` (hover `#0050e6`, pressed `#002d9c`) · success `#24a148` · warning `#f1c21b` · error `#da1e28`
Colour, dark (G100): background `#161616` · layer-01 `#262626` · text-primary `#f4f4f4` · text-secondary `#c6c6c6` · interactive `#4589ff` · link `#78a9ff` · focus `#ffffff` · error `#fa4d56` · success `#42be65`
Type: IBM Plex Sans, Mono, Serif (OFL). Display often at Light 300; fixed productive scale. Fallback if Plex is unavailable: Source Sans 3.
Shape: radius 0 on buttons, fields, tiles and modals in v11; tags are pills; the v12 flag moves fields to 4px and modals to 8px (published). 8px grid, 16px base unit, dense rows.
Depth: layer tokens step the background; shadows only on floating menus
Motion: fast-01 70ms, fast-02 110ms, moderate-01 150ms; productive standard `cubic-bezier(0.2, 0, 0.38, 0.9)` (published); functional only
Signature: square controls; left icon rail with flyouts; inline status tags; high-contrast table headers; Blue 60 alone on grey
Do: tabular figures · layer tokens for depth · one interactive blue
Don't: round buttons · decorative motion · a second accent hue
Slop overlap: one-sided hairline dividers and bottom-border fields are Hard tells, even here: build spacing, tonal steps and full field borders (`references/index.md` → Choose)
Licensing: Plex is OFL, but the IBM Plex trademark limits use beyond the font licence.
