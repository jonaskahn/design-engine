# Forms

Every screen that takes input: auth, checkout, settings, onboarding, filters, editors. Generated forms fail here most: placeholder labels, vague errors, validation that shouts while typing, Submit and Cancel at equal weight. Platform specifics come from the active profile.

## Ask less

- Every field is justified by one of the brief's tasks. An unjustified field is removed, not made optional.
- Mark the minority: mostly required → mark the optional ones ("Optional"), and the reverse. In text on the label, never by asterisk or color alone (`UX-H4`, `UX-F2`).
- Smart defaults from what the product knows (country from locale, last option used). Never a default that opts the user in (`UX-F3`).
- One column for a linear form. Group related fields under short headings. Share a row only for fields read together (city and postcode).
- Never ask twice for what the user gave in this session (WCAG 3.3.7).

## Labels

- A persistent visible label and a programmatic one (`<label for>`, or the native accessibility label). A placeholder is an example at most (`UX-H4`, scanner `placeholder-label`).
- Labels top-aligned by default. Follow the platform form layout where it differs: macOS trailing-aligned labels, Kirigami `FormLayout`, GNOME `AdwEntryRow` titles, WinUI `Header`.
- Help text sits between label and field, tied with `aria-describedby`. Format hints ("DD/MM/YYYY") show before typing, not only in an error.

## Input types and tolerance

- Right type and hints: `type="email"`, `tel`, `url`, `search`; `inputmode="numeric"` for digit strings that aren't numbers (cards, codes, postcodes), never `type="number"` for those; `autocomplete` tokens for names, addresses, email, phone, payment, `one-time-code`. Native: iOS `textContentType` and keyboard type, Compose `KeyboardOptions`, WinUI `InputScope`, GTK `input-purpose` (scanner `input-type-missing`).
- Accept what people type: spaces and dashes in card, phone and IBAN numbers; outer spaces; any letter case in email. Normalize on submit, never reject.
- Paste and password managers always work (WCAG 3.3.8). Offer show password. No confirm-password field when show password exists.

## Validation timing

- On blur for fields that often go wrong (passwords, usernames, formatted IDs). Everything else on submit.
- Never validate on every keystroke before the field was left once (scanner `keystroke-validation`). Once an error shows, re-check on input so it clears when fixed.
- Password rules visible before typing; each ticks off when met.
- Disabled-until-valid submit: only with the missing requirement stated next to the button (`_shared/craft/ux-rules.md` → Rulings).

## Errors

- Next to the field, text plus icon, never border color alone (`UX-H5`, `UX-F2`). Set `aria-invalid`, tie the message with `aria-describedby`. Native: the platform's error API (`TextField` supporting text, `InfoBar`, `AdwEntryRow` error style).
- What happened and how to fix it, in the field's own terms (`_shared/craft/copy.md` → States).
- On submit with errors: focus moves to the first invalid field. Long forms add a summary at the top with links to each field.
- Never clear valid fields. Never clear the invalid one either: the user fixes it in place (`UX-H8`).

## Actions

- One primary action named by outcome ("Create account", "Pay €42.00"). Secondary actions quieter (`UX-S1`).
- No Reset button. Cancel never styled destructive. A destructive action is never the primary button of a data-entry form.
- Submit shows a pending state and blocks double submission. A slow submit names what is happening (`UX-H6`, wording: `_shared/craft/copy.md` → States).
- After success: a closure state naming what was created or changed, and the next step.

## Long forms and flows

- Split by topic, not field count. A multi-step flow shows where the user is and how many steps remain, allows going back without losing input, and keeps a draft or warns before leaving (`UX-H8`).
- Review step before an irreversible multi-step submit (payment, legal submission).
- Settings follow the platform's apply model (profile → UX conventions): instant apply on iOS, Android, macOS, GNOME and WinUI settings pages on Windows, no Save button; KDE uses explicit Apply (`apps/desktop/kde.md`). Explicit Save or Apply where the platform or a web form expects it, with unsaved changes protected. Web: grouped fields share one Save; a single toggle applies at once with a visible saved state.

## Checks

Text field and Select rows in `_shared/craft/components.md` cover each field. On the screen, the UX lens's failure walk submits once empty, once with one invalid field, once valid, then goes back mid-flow.
