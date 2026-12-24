# Email default

Use for an HTML email only when the user names no style, reference or brand, the project has no design rules, and no direction pick runs (`intake/look.md` → Look question). Say so in one line in reply and Build Notes: "No style named: email default (`extras/platforms/email/look.md`)." A named style, a reference or project rules always win.

Verified as of: 2026-12-15. Sources: docs/sources/email.md (maintainer notes, not installed).

Hard constraints (tables, inline CSS, no JavaScript, alt text, background images): `extras/products/email.md` → Constraints. This file gives the look inside them: the Recommended answers of `extras/products/email.md` → Decisions, with numbers.

## Layout

- One column, fluid up to `max-width: 600px`. Classic Outlook ignores `max-width` ✓ caniemail: wrap the column in an MSO conditional "ghost" table fixed at 600px.
- Side padding 24px; 16px under 480px where media queries work.
- Layout tables carry `role="presentation"`.
- Head: HTML5 doctype, `<meta name="color-scheme" content="light dark">`, `x-apple-disable-message-reformatting`, a viewport tag, the MSO 96 dpi setting. Leave out the deprecated `supported-color-schemes` name.
- Body wrapper: `role="article"`, `aria-roledescription="email"`, `aria-label` set to the subject, plus `lang` and `dir` *(secondary, Good Email Code)*.

## Type

- Stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`.
- An MSO conditional forces `Arial, sans-serif`: classic Outlook on Windows falls back to Times New Roman for a missing font ✓ caniemail.
- No web font as a requirement. Gmail desktop ignores `@font-face` ✓ caniemail.
- Body 16px, line-height 1.5, written `font-size: medium; font-size: max(16px, 1rem)`: Apple Mail starts small otherwise *(secondary, Good Email Code)*.
- Headings: h1 24/32, h2 20/28. Fine print never under 14/20.

## Color

| role | value | note |
|---|---|---|
| page | #f4f5f7 | off-white, not pure white |
| card | #ffffff | content block |
| text | #1b1b1f | 15.7:1 on page, 17.2:1 on card |
| muted | #5c5f66 | 5.9:1 on page |
| accent | #0b5cd5 | 5.99:1 on white; links and button |

- No pure black on pure white: both shift badly under forced dark modes *(secondary, Litmus)*.
- Links are underlined.
- Ratios: WCAG 2 formula. A brand accent replaces #0b5cd5 and must reach 4.5:1 on white.

## Button

- One primary call to action, live text, never an image.
- Build it as a link: `display: inline-block`, padding 12px 24px, 16px text on a 20px line, so 44px tall.
- Radius 6px. Classic Outlook draws it square ✓ caniemail; acceptable.
- Classic Outlook: padding through `mso-padding-alt` and spacers, or a table-cell button *(secondary, Good Email Code)*.

## Dark mode

Default: tolerate client inversion; improve it where allowed.

- Clients differ *(secondary, Litmus, chart of 2025-02)*: Apple Mail, Gmail desktop, Yahoo leave colors alone; Outlook.com, Outlook mobile, Gmail Android darken light backgrounds; classic Outlook on Windows, Gmail iOS, Windows Mail invert fully.
- `@media (prefers-color-scheme: dark)` works in Apple Mail, not in Gmail, partly in Outlook, which adds targetable `data-ogsc` and `data-ogsb` attributes ✓ caniemail.
- Logos: transparent PNG with a light outline, or a dark-mode swap through the media query and `[data-ogsc]`.
- No text inside images. Keep the accent mid-tone so it survives inversion.
- Test in a full-invert client: classic Outlook on Windows, Gmail iOS.

## Images and limits

- No inline SVG: Gmail, classic Outlook and Outlook.com don't render it ✓ caniemail. Use PNG.
- Gmail clips at about 102 KB *(secondary, ESP docs; Google publishes no number)*.
- No forms. Send a plain-text part and a preheader.

## New Outlook

New Outlook for Windows uses a browser engine; reported preview-pane bugs: one corner radius applied to all corners, shorthand `background` broken, head styles ignored *(secondary, Customer.io 2026-04)*. One column, inline styles and one radius on all four corners avoid them. Classic Outlook stays supported until at least 2029 ✓ Microsoft Learn: keep the MSO fallbacks.

## Tells

Add to Avoid: multi-column layout with no ghost table · CTA drawn as an image · SVG icons · full-bleed gradient hero carrying critical copy · body text under 16px · pure #000 on #fff · critical copy in an image or a background image.
