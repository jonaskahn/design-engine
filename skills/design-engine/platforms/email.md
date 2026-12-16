# Email default

Use this look for an HTML email when the user names no style, no reference and no brand, and the project has no design rules. Say so in one line in the reply and in Build Notes: "No style named: email default (`platforms/email.md`)." A named style, a reference or project rules always win.

Verified as of: 2026-12-15. Sources: docs/sources/email.md (maintainer notes in the source repository, not installed with the skill).

The hard constraints (tables, inline CSS, no JavaScript, Gmail clip, alt text) live in `apps/email/app.md` → Constraints. This file gives the look that fits inside them. It picks the Recommended answers of `apps/email/app.md` → Decisions, with numbers.

## Layout

- One column, fluid up to `max-width: 600px`. Classic Outlook ignores `max-width` ✓ caniemail: wrap the column in an MSO conditional "ghost" table fixed at 600px.
- Side padding 24px; 16px under 480px where the client honors media queries.
- Layout tables carry `role="presentation"`.
- Head: HTML5 doctype, `<meta name="color-scheme" content="light dark">`, `x-apple-disable-message-reformatting`, a viewport tag, and the MSO 96 dpi setting. The old `supported-color-schemes` name is deprecated: leave it out.
- Wrap the body in an element with `role="article"`, `aria-roledescription="email"`, `aria-label` set to the subject, plus `lang` and `dir` *(secondary, Good Email Code)*.

## Type

- Stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`.
- Add an MSO conditional that forces `Arial, sans-serif`: classic Outlook on Windows falls back to Times New Roman for a font it lacks ✓ caniemail.
- No web font as a requirement. Gmail desktop ignores `@font-face` ✓ caniemail.
- Body 16px with line-height 1.5. Write it as `font-size: medium; font-size: max(16px, 1rem)`: Apple Mail starts small otherwise *(secondary, Good Email Code)*.
- Headings: h1 24 / 32, h2 20 / 28. Fine print never under 14 / 20.

## Color

| role | value | note |
|---|---|---|
| page | #f4f5f7 | off-white, not pure white |
| card | #ffffff | content block |
| text | #1b1b1f | 15.7:1 on the page, 17.2:1 on the card |
| muted | #5c5f66 | 5.9:1 on the page |
| accent | #0b5cd5 | 5.99:1 on white; links and the button |

- Avoid pure black on pure white: both shift badly under forced dark modes *(secondary, Litmus)*.
- Links are underlined.
- Ratios are computed with the WCAG 2 formula. A brand accent replaces #0b5cd5 and must reach 4.5:1 on white.

## Button

- One primary call to action. It is live text, never an image.
- A link styled as a button: `display: inline-block`, padding 12px 24px, 16px text on a 20px line, so 44px tall.
- Radius 6px. Classic Outlook draws it square ✓ caniemail; that is acceptable.
- Give classic Outlook the padding through `mso-padding-alt` and spacer elements, or build the button as a table cell *(secondary, Good Email Code)*.

## Dark mode

Default: tolerate the client's inversion, and improve it where the client allows.

- Clients differ *(secondary, Litmus, chart of 2025-02)*: Apple Mail, Gmail desktop and Yahoo leave colors alone; Outlook.com, Outlook mobile and Gmail Android darken light backgrounds; classic Outlook on Windows, Gmail iOS and Windows Mail invert fully.
- `@media (prefers-color-scheme: dark)` works in Apple Mail, not in Gmail, and partly in Outlook, which adds `data-ogsc` and `data-ogsb` attributes you can target ✓ caniemail.
- Logos: transparent PNG with a light outline, or a dark-mode swap through the media query and `[data-ogsc]`.
- No text inside images. Keep the accent mid-tone so it survives inversion.
- Test in a full-invert client: classic Outlook on Windows and Gmail iOS.

## Images and limits

- No inline SVG: Gmail, classic Outlook and Outlook.com don't render it ✓ caniemail. Use PNG.
- Nothing essential in a background image.
- Alt text on every image.
- HTML under about 102 KB, or Gmail clips it *(secondary, ESP docs; Google publishes no number)*.
- No JavaScript and no forms. Send a plain-text part and a preheader.

## New Outlook

New Outlook for Windows renders with a browser engine, with reported preview-pane bugs: one corner radius applied to all corners, shorthand `background` broken, head styles ignored *(secondary, Customer.io 2026-04)*. One column, inline styles and a single radius on all four corners avoid them. Classic Outlook stays supported until at least 2029 ✓ Microsoft Learn: keep the MSO fallbacks.

## Tells

Add to Avoid when this look is used: a multi-column layout with no ghost table · a CTA drawn as an image · SVG icons · body text under 16px · pure #000 on #fff · copy carried by a background image.
