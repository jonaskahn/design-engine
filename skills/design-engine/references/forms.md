# Forms

Forms are where generated UI fails most: placeholder labels, vague errors, validation that shouts while the user is still typing, and Submit and Cancel at equal weight. This file covers every screen that takes input: auth, checkout, settings, onboarding, search filters, editors. Rule IDs refer to `ux-principles.md`. Platform specifics come from the active profile.

## Ask less

- Every field is justified by one of the brief's tasks. A field nobody can justify is removed, not made optional.
- Mark the minority: when most fields are required, mark the optional ones ("Optional"), and the reverse. In text on the label, never by an asterisk or color alone (UX-H4, UX-F2).
- Smart defaults from what the product already knows (country from locale, the last used option), never a default that opts the user into something (UX-F3).
- One column for a linear form. Group related fields under short headings; put fields that belong together on one row only when they are read together (city and postcode).
- Don't ask twice for what the user already gave in this session (WCAG 3.3.7).

## Labels

- A persistent visible label for every input, and a programmatic one (`<label for>`, or the native accessibility label). A placeholder is an example at most, never the label (UX-H4, scanner `placeholder-label`).
- Top-aligned labels by default: fastest for familiar data and robust to translation. Follow the platform form layout where it differs (macOS forms with trailing-aligned labels, Kirigami `FormLayout`, GNOME `AdwEntryRow` titles, WinUI `Header`).
- Help text sits between the label and the field, tied with `aria-describedby`. Format hints ("DD/MM/YYYY") are visible before typing, not revealed by an error.

## Input types and tolerance

- The right type and hints: `type="email"`, `tel`, `url`, `search`; `inputmode="numeric"` for digit strings that are not numbers (card numbers, codes, postcodes), never `type="number"` for those; `autocomplete` tokens for names, addresses, email, phone, payment, and `one-time-code`. Native: iOS `textContentType` and keyboard type, Compose `KeyboardOptions`, WinUI `InputScope`, GTK `input-purpose` (scanner `input-type-missing`).
- Accept what people type: spaces and dashes in card, phone, and IBAN numbers; leading and trailing spaces; any letter case in email. Normalize on submit, never reject (Postel).
- Paste always works, password managers always work (WCAG 3.3.8). Show password is offered; no confirm-password field when show password exists.

## Validation timing

- Validate on blur for fields that often go wrong (passwords, usernames, formatted IDs); everything else on submit.
- Never validate on every keystroke before the field has been left once (scanner `keystroke-validation`). Once an error shows, re-check on input so it clears the moment it is fixed.
- Password rules are visible before typing, and each one ticks off as it is met.
- **Disabled-until-valid submit** is Soft: allowed only when the missing requirement is stated next to the button. Otherwise the button stays enabled and submit shows the errors (`ux-principles.md` §3).

## Errors

- Next to the field, in text with an icon, never by a border color alone (UX-H5, UX-F2). Set `aria-invalid` and tie the message with `aria-describedby`; native: the platform's error API (`TextField` supporting text, `InfoBar`, `AdwEntryRow` error style).
- What happened and how to fix it, in the field's own terms: "Enter a date after today", not "Invalid input" (`copy.md` → States).
- On submit with errors: move focus to the first invalid field; for long forms, add a summary at the top with links to each field.
- Never clear valid fields, and never clear the invalid one either: the user fixes it in place (UX-H8).

## Actions

- One primary action named by its outcome ("Create account", "Pay €42.00"), secondary actions visually quieter (UX-S1, `copy.md` → Actions).
- No Reset button. Cancel is never styled as destructive, and a destructive action is never the primary button of a data-entry form.
- The submit button shows a pending state and blocks double submission; a slow submit says what is happening after about 2 s (UX-H6).
- After success: a closure state that names what was created or changed, and the next step (P9).

## Long forms and flows

- Split by topic, not by field count. A multi-step flow shows where the user is and how many steps remain, allows going back without losing input, and keeps a draft or warns before leaving (UX-H8).
- Review before an irreversible submit (payment, legal submission) when the form spans steps.
- Settings follow the platform's apply model (`## UX conventions` in each profile): instant apply on iOS, Android, macOS, and GNOME, so no Save button there; explicit Save or Apply where the platform or a web form expects it, with unsaved changes protected. On the web, grouped fields share one Save and a single toggle applies at once with a visible saved state (`platforms/web.md`).

## Checks

The component checklist's Text field and Select rows cover each field (`component-checklist.md`). On the screen: the UX lens's failure walk submits once empty, once with one invalid field, and once valid, then goes back mid-flow (`review-agents.md` → UX lens step 6).
