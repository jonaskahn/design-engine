# GOV.UK Design System
Source: https://design-system.service.gov.uk/ (colour, typeface, type scale, spacing, focus states, header, question pages) ; `govuk-frontend` 6.6.0 on npm (published)
Verified as of: 2026-12-31
Character: Clear, plain, and inclusive. Optimized for task completion by the widest possible public audience, not for brand expression.
Poor fit for: luxury/consumer brand sites
Palette roles (v6, 2026): canvas `#FFFFFF`, tinted surface `#F4F8FB`, text `#0B0C0C`, muted text `#484949`, border `#CECECE`, input border `#0B0C0C`, focus yellow `#FFDD00`, link `#1A65A6` (hover `#0F385C`, visited `#54319F`), brand and header blue `#1D70B8`, success green `#0F7A52`, error red `#CA3535`
Typography: GDS Transport, light and bold (GOV.UK services only — never ship it elsewhere). Off GOV.UK: Helvetica Neue → Helvetica → Arial. Body 19/25px; headings 24, 36, 48px on wide screens.
Shape & space: square corners on buttons and fields, 2px input borders; radios and checkboxes 40px, 44px target; 5px spacing base
Motion: none in the published styles
Signature moves: underlined links, yellow focus fill with a thick black bottom edge, blue header with the crown logo, green button with a solid bottom edge, "Question 3 of 9" caption only when testing shows a need, one-sentence hints
Licensing: code is MIT; the GOV.UK header and GDS Transport are for GOV.UK services only. Use the generic header elsewhere.
Slop overlap: none (explicitly plain; strong reference for anti-slop restraint)
Conflicts: older snapshot held muted `#505A5F`, link `#1D70B8`, success `#00703C`, error `#D4351C` (stale).
