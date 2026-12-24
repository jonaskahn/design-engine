# Email default — sources and open items

Maintainer notes for `skills/design-engine/platforms/email/look.md`. Verified as of 2026-12-15. The look is a set of design defaults chosen for this skill; the sources back the client facts it states.

## Sources

- Classic Outlook support lifetime: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/guide-product-availability
- *(secondary)* Classic Outlook opt-out date reporting: https://www.techrepublic.com/de/article/news-microsoft-extends-classic-outlook-retirement-deadline/
- *(secondary)* New Outlook rendering issues (2026-04-29): https://customer.io/learn/message-composing/new-outlook-rendering-issues
- caniemail features (`<style>`, `prefers-color-scheme`, `border-radius`, `max-width`, `<svg>`, `@font-face`): https://www.caniemail.com/features/html-style/ · https://www.caniemail.com/features/css-at-media-prefers-color-scheme/ · https://www.caniemail.com/features/css-border-radius/ · https://www.caniemail.com/features/css-max-width/ · https://www.caniemail.com/features/html-svg/ · https://www.caniemail.com/features/css-at-font-face/ · raw data https://github.com/hteumeuleu/caniemail
- *(secondary)* Litmus dark mode guide (client behaviour chart, 2025-02): https://www.litmus.com/blog/the-ultimate-guide-to-dark-mode-for-email-marketers
- *(secondary)* Good Email Code template and link button: https://www.goodemailcode.com/email-code/template · https://www.goodemailcode.com/email-code/link-button
- Gmail bulk sender rules: https://support.google.com/mail/answer/81126
- *(secondary)* Gmail clipping size: https://mailjet.com/blog/how-to-prevent-gmail-from-clipping-your-email
- Contrast ratios: computed with the WCAG 2 relative-luminance formula from the hex values.

## Open items

- caniemail tests for `<style>` (2023-07), `@font-face` (2023-12) and SVG (2020) are old: re-test before relying on a change.
- Litmus dark-mode chart dates from 2025-02: check for a newer chart.
- Gmail publishes no clip size; about 102 KB comes from ESP documentation.
- Enterprise opt-out from classic Outlook: press reports at least April 2027; no first-party date found.
