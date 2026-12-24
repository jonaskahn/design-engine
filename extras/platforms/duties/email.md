# Platform contract: email

Duties in a mail client. Rule and judging: `platforms/duties/all.md`. Sizes and client limits live in `extras/platforms/email/look.md`; this file says what must survive. Verified as of: 2026-12-22.

| item | duty |
|---|---|
| text | body and fine print at or above `extras/platforms/email/look.md` → Type; key text is live text, never only in an image |
| images off | the message, the offer and the button still read; every image has alt text |
| target | every button is a link at least 44 px tall; links in text are underlined |
| dark mode | text and logo stay readable when the client inverts colors |
| screen reader | `lang` and `dir` set, layout tables marked `role="presentation"`, headings in order *(secondary)* |
| narrow screen | one column at 360 px, no sideways scroll |
| plain text | the plain-text part carries the same message and links |
| leaving | marketing and newsletters: a visible unsubscribe link in the body and one-click unsubscribe in the header ✓ Google sender rules (over 5,000 mails a day) |
| clipping | the whole mail, unsubscribe link included, stays under the Gmail clip size (`extras/platforms/email/look.md` → Images and limits) |

## Between screens

| item | duty |
|---|---|
| landing | the button opens the exact page it names; a signed-out reader signs in once, then lands there ◌ |
| late opening | an expired link or offer says so and offers the next step ◌ |
