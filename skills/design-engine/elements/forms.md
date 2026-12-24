# Forms

Every screen that takes input: auth, checkout, settings, onboarding, filters, editors. Generated forms fail here most: placeholder labels, vague errors, validation that shouts while typing, Submit and Cancel at equal weight. Platform specifics: active profile.

## Ask less

- Each field is justified by a task in the brief. Remove an unjustified field; don't make it optional.
- Mark the minority: mostly required, mark the optional ones ("Optional"); mostly optional, mark the required ones. In text on the label, never by asterisk or color alone (`UX-H4`, `UX-F2`).
- Smart defaults from what the product knows (country from locale, last option used). Never a default that opts the user in (`UX-F3`).
- One column for a linear form. Group related fields under short headings. Share a row only for fields read together (city and postcode).
- Never ask twice in one process for what the user already gave (WCAG 3.3.7).

## Labels

- Persistent visible label plus programmatic one (`<label for>`, or native accessibility label). A placeholder is an example at most (`UX-H4`, scanner `placeholder-label`).
- Labels top-aligned by default. Follow the platform's form layout where it differs: macOS trailing-aligned labels, Kirigami `FormLayout`, GNOME `AdwEntryRow` titles, WinUI `Header`.
- Help text sits between label and field, tied with `aria-describedby`. Format hints ("DD/MM/YYYY") show before typing, not only in the error.

## Input types and tolerance

- Right type and hints: `type="email"`, `tel`, `url`, `search`; `inputmode="numeric"` for digit strings that aren't numbers (cards, codes, postcodes), never `type="number"` for those; `autocomplete` tokens for names, addresses, email, phone, payment, `one-time-code`. Native: iOS `textContentType` and keyboard type, Compose `KeyboardOptions`, WinUI `InputScope`, GTK `input-purpose` (scanner `input-type-missing`).
- Accept what people type: spaces and dashes in card, phone and IBAN numbers; outer spaces; any case in email. Normalize on submit, never reject.
- Paste and password managers always work (WCAG 3.3.8). Offer a "show password" control. No confirm-password field when "show password" exists.

## Validation timing

- On blur for fields that often go wrong (passwords, usernames, formatted IDs). All else on submit.
- Never validate on every keystroke before the user has left the field once (scanner `keystroke-validation`). Once an error shows, re-check on input so it clears when fixed.
- Password rules visible before typing; each ticks off when met.
- Disabled-until-valid submit: `rules/usability.md` → Rulings.

## Errors

- Next to the field, text plus icon, never border color alone (`UX-H5`, `UX-F2`). Set `aria-invalid`; tie the message with `aria-describedby`. Native: the platform's error API (`TextField` supporting text, `InfoBar`, `AdwEntryRow` error style).
- Wording: `elements/copy.md` → States.
- Submit with errors: focus moves to the first invalid field. Long forms add a summary on top that links each field.
- Never clear valid fields. Never clear the invalid one either: the user fixes it in place (`UX-H8`).

## Actions

- One primary action named by outcome ("Create account", "Pay €42.00"). Secondary actions quieter (`UX-S1`).
- No Reset button. Cancel never styled destructive. A destructive action is never the primary button of a data-entry form.
- Submit shows a pending state and blocks double submission (`UX-H6`). A slow submit names what is happening (`elements/copy.md` → States).
- After success: a closure state names what was created or changed, and the next step.

## Long forms and flows

- Split by topic, not field count. A multi-step flow shows where the user is and how many steps remain. It allows going back without losing input. It keeps a draft or warns before the user leaves (`UX-H8`).
- A review step before an irreversible multi-step submit (payment, legal submission).
- Settings follow the platform's apply model (profile → UX conventions → Settings apply model; KDE: `extras/platforms/kde/look.md`). Where Save or Apply is explicit, protect unsaved changes.

## Checks

Text field and Select rows in `elements/components.md` cover each field. On screen, the failure walk (`extras/checks/verify.md`) submits once empty, once with one invalid field, once valid, then goes back mid-flow.
