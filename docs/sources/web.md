# Web system default — sources and open items

Maintainer notes for `skills/design-engine/platforms/web.md` and `web.tokens.json`. Verified as of 2026-12-15. The look is a set of design defaults chosen for this skill; the sources back the scales it borrows and the browser facts it states.

## Sources

- Radix Themes type, spacing and radius scales (type steps, 4px space steps): https://www.radix-ui.com/themes/docs/theme/typography · https://www.radix-ui.com/themes/docs/theme/spacing · https://www.radix-ui.com/themes/docs/theme/radius
- Pico CSS variables (system stack, 0.25rem radius, close-to-native approach): https://picocss.com/docs/css-variables
- GOV.UK focus states (focus rigour): https://design-system.service.gov.uk/get-started/focus-states/
- USWDS spacing units and settings (scale and focus rigour): https://designsystem.digital.gov/design-tokens/spacing-units/ · https://designsystem.digital.gov/documentation/settings/
- shadcn/ui theming (rejected as default: stock kit counts as unset, ring below 3:1): https://ui.shadcn.com/docs/theming
- WCAG 2.2 target size minimum (2.5.8): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- WCAG 2.2 focus appearance (2.4.13): https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- MDN system colors, accent-color, font-family: https://developer.mozilla.org/en-US/docs/Web/CSS/system-color · https://developer.mozilla.org/en-US/docs/Web/CSS/accent-color · https://developer.mozilla.org/en-US/docs/Web/CSS/font-family
- MDN browser-compat-data (accent-color, `ui-*` families, `light-dark()`, `AccentColor`): https://github.com/mdn/browser-compat-data
- Contrast ratios: computed with the WCAG 2 relative-luminance formula from the hex values.

## Open items

- Reading width "about 70ch" is a design default, not sourced; align it with the scanner's MEASURE table.
- iOS Safari zoom on focus under 16px text: not re-checked against WebKit documentation.
- Open Props as a token source: not researched in depth.
