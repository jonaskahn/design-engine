# Forms

Every screen that takes input: auth, checkout, settings, onboarding, filters, editors. Generated forms fail here most: placeholder labels, vague errors, validation that shouts while typing, Submit and Cancel at equal weight. Platform specifics: active profile.

## Ask less

- Each field is justified by brief task. An unjustified field is removed, not made optional.
- Mark minority: mostly required → mark optional ones ("Optional"), and reverse. In text on label, never by asterisk or color alone (`UX-H4`, `UX-F2`).
- Smart defaults from what product knows (country from locale, last option used). Never default that opts user in (`UX-F3`).
- One column for linear form. Group related fields under short headings. Share row only for fields read together (city and postcode).
- Never ask twice for what user gave this session (WCAG 3.3.7).

## Labels

- A persistent visible label plus programmatic one (`<label for>`, or native accessibility label). A placeholder is example at most (`UX-H4`, scanner `placeholder-label`).
- Labels top-aligned by default. Follow platform form layout where it differs: macOS trailing-aligned labels, Kirigami `FormLayout`, GNOME `AdwEntryRow` titles, WinUI `Header`.
- Help text sits between label and field, tied with `aria-describedby`. Format hints ("DD/MM/YYYY") show before typing, not only in error.

## Input types and tolerance

- Right type and hints: `type="email"`, `tel`, `url`, `search`; `inputmode="numeric"` for digit strings that aren't numbers (cards, codes, postcodes), never `type="number"` for those; `autocomplete` tokens for names, addresses, email, phone, payment, `one-time-code`. Native: iOS `textContentType` and keyboard type, Compose `KeyboardOptions`, WinUI `InputScope`, GTK `input-purpose` (scanner `input-type-missing`).
- Accept what people type: spaces and dashes in card, phone and IBAN numbers; outer spaces; any case in email. Normalize on submit, never reject.
- Paste and password managers always work (WCAG 3.3.8). Offer show password. No confirm-password field when show password exists.

## Validation timing

- On blur for fields that often go wrong (passwords, usernames, formatted IDs). All else on submit.
- Never validate on every keystroke before field was left once (scanner `keystroke-validation`). Once error shows, re-check on input so it clears when fixed.
- Password rules visible before typing; each ticks off when met.
- Disabled-until-valid submit: only with missing requirement stated next to button (`craft/ux-rules.md` → Rulings).

## Errors

- Next to field, text plus icon, never border color alone (`UX-H5`, `UX-F2`). Set `aria-invalid`; tie message with `aria-describedby`. Native: platform's error API (`TextField` supporting text, `InfoBar`, `AdwEntryRow` error style).
- What happened and how to fix it, in field's terms (`craft/copy.md` → States).
- Submit with errors: focus moves to first invalid field. Long forms add top summary linking each field.
- Never clear valid fields. Never clear invalid one either: user fixes it in place (`UX-H8`).

## Actions

- One primary action named by outcome ("Create account", "Pay €42.00"). Secondary actions quieter (`UX-S1`).
- No Reset button. Cancel never styled destructive. A destructive action is never primary button of data-entry form.
- Submit shows pending state and blocks double submission. A slow submit names what is happening (`UX-H6`, wording: `craft/copy.md` → States).
- After success: closure state naming what was created or changed, and next step.

## Long forms and flows

- Split by topic, not field count. A multi-step flow shows where user is and how many steps remain, allows going back without losing input, and keeps draft or warns before leaving (`UX-H8`).
- Review step before irreversible multi-step submit (payment, legal submission).
- Settings follow platform's apply model (profile → UX conventions → Settings apply model; KDE: `platforms/kde.md`). Where Save or Apply is explicit, protect unsaved changes.

## Checks

Text field and Select rows in `craft/components.md` cover each field. On screen, UX lens's failure walk submits once empty, once with one invalid field, once valid, then goes back mid-flow.
