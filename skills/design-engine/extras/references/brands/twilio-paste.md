# Twilio Paste
Source: https://paste.twilio.design (official; tokens in `@twilio-paste/design-tokens`)
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`extras/references/lock-in.md` → Lock-in) before relying on values
Character: Accessibility-first developer product UI. Tokens only — Paste primitives refuse raw hex, font sizes, or pixel values.
Poor fit for: expressive marketing, luxury, editorial
Palette roles: primary `#006dfa`, text `#121c2d`, text tiers `color-text` / `-weak` / `-weaker` / `-weakest` (official names, observed values); marketing site differs: navy `#000d25` text, crimson `#db132a` CTA
Typography: Twilio Sans Text / Display / Mono. Headings Semibold with −0.02rem tracking, body Regular; the system does not use Light or Bold (official). Open fallback: Public Sans (Regular + Semibold only) and IBM Plex Mono.
Shape & space: `border-radius-20` 4px, `-30` 8px, plus pill and circle
Motion: minimal
Signature moves: weight discipline (two weights only), 1px ring shadows instead of borders on buttons, token-only component props
Licensing: Twilio Sans is proprietary.
Slop overlap: blue primary on white is generic; the two-weight rule and ring shadows are what make it specific.
