# Web system default — sources and open items

Maintainer notes for `skills/design-engine/platforms/web/look.md`. Verified as of 2026-12-15. The look is a set of design defaults chosen for this skill; the sources back the scales it borrows and the browser facts it states.

## Sources
- Starting points for type (`direction/pick.md` → Build bundles), license field `OFL` read 2026-12-31 in https://github.com/google/fonts, folder `ofl/<name>/METADATA.pb`: Source Sans 3, Nunito Sans, Literata, IBM Plex Sans, Public Sans, Atkinson Hyperlegible Next, Alegreya Sans, Bitter, Vollkorn, Archivo, Big Shoulders, Anybody.

- Radix Themes type, spacing and radius scales (type steps, 4px space steps): https://www.radix-ui.com/themes/docs/theme/typography · https://www.radix-ui.com/themes/docs/theme/spacing · https://www.radix-ui.com/themes/docs/theme/radius
- Pico CSS variables (system stack, 0.25rem radius, close-to-native approach): https://picocss.com/docs/css-variables
- GOV.UK focus states (focus rigour): https://design-system.service.gov.uk/get-started/focus-states/
- USWDS spacing units and settings (scale and focus rigour): https://designsystem.digital.gov/design-tokens/spacing-units/ · https://designsystem.digital.gov/documentation/settings/
- shadcn/ui theming (rejected as default: stock kit counts as unset, ring below 3:1): https://ui.shadcn.com/docs/theming
- WCAG 2.2, 1.1.1 Non-text Content and 1.2.2 Captions (Prerecorded), both level A, read 2026-12-31: https://www.w3.org/TR/WCAG22/
- WCAG 2.2 target size minimum (2.5.8): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- WCAG 2.2 focus appearance (2.4.13): https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- MDN system colors, accent-color, font-family: https://developer.mozilla.org/en-US/docs/Web/CSS/system-color · https://developer.mozilla.org/en-US/docs/Web/CSS/accent-color · https://developer.mozilla.org/en-US/docs/Web/CSS/font-family
- MDN browser-compat-data (accent-color, `ui-*` families, `light-dark()`, `AccentColor`): https://github.com/mdn/browser-compat-data
- MDN keydown event → keydown events with IME (`checks/stress.md`: choosing a suggestion does not send; ignore keys while `isComposing` or `keyCode` 229), read 2026-12-31: https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event
- Contrast ratios: computed with the WCAG 2 relative-luminance formula from the hex values.
- Customizable `<select>` (`platforms/web/basics.md` → Select popup), read 2027-01-01: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select · support from MDN browser-compat-data 8.1.14 (`appearance: base-select`, `::picker`: Chrome and Edge 135, Safari 27; Firefox no). Tried in headless Chromium 158 only.

## Open items

- iOS Safari zoom on focus under 16px text: not re-checked against WebKit documentation.
- Open Props as a token source: not researched in depth.
