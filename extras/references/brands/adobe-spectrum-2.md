# Adobe Spectrum 2
Source: https://spectrum.adobe.com/ (rounding, background layers, grays, app frame, motion, type, fonts) , https://blog.adobe.com/en/publish/2023/12/12/adobe-unveils-spectrum-2-design-system-reimagining-user-experience-over-100-adobe-applications ; `@adobe/spectrum-tokens` 15.9.1 on npm (published)
Verified as of: 2026-12-31
Character: Professional creative-app UI, brighter, rounder and friendlier than Spectrum 1.
Poor fit for: emotive marketing, hospitality
Palette roles, light: base `#ffffff`, layer 1 `#f8f8f8`, pasteboard `#e9e9e9`, border `#dadada`, text `#292929`, muted text `#505050`, accent `#3b63fb` (hover `#274dea`), negative `#d73220`, positive `#05834e`, focus `#4b75ff`
Palette roles, dark: base `#111111`, layer 1 `#1b1b1b`, text `#dbdbdb`, accent fill `#4069fd`
Typography: Adobe Clean, Adobe Clean Serif (proprietary), Source Code Pro for code. Open fallback: Source Sans 3 (Adobe's own open face), Source Serif 4 for long-form. UI text 14px; no all-caps in components; tabular figures.
Shape & space: radius 4px small controls, 8px default, 10px panels and toolbars, 16px dialogs, full on buttons; spacing 8 / 12 / 16 / 24
Depth: gray layers first; shadow only on elevated panels, menus and popovers; 2px focus ring
Motion: purposeful and reduced-motion aware; no Spectrum 2 durations published yet
Signature moves: canvas on a gray pasteboard, floating rounded toolbars and panels, optional side navigation under a header, neutral dark buttons with one accent blue, heavier rounded icons
Licensing: Adobe Clean is restricted to Adobe products; the tokens package is Apache-2.0.
Conflicts: older snapshot held blue `#1473e6`, red `#d7373f` and 2–4px radii (stale).
