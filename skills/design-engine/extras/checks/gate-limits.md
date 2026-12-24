# Slop gate: limits

Loaded with `extras/checks/gate.md` only when its case applies: email target, native code, no Node.

## Email

An email (`products/email.md`) runs the same gate with these limits:

- **Scan** the HTML as sent. Floor and Hard 0.
- **Probe**, own spec (`extras/delivery/templates/probe-spec.md`): devices 600 px and 360 px with `touch: true`; themes light and dark; states `default` and `images off` (`{ attr: ['img', 'src', null] }`, so alt text shows). All other states in `noStates`: no pressed, menu or sheet state exists. Dark run shows only the email's own dark styles, never a client's forced inversion.
- **Look** (`extras/checks/gate.md` → Look): tests 1–8, 10 (links and buttons only), 11, 12, 14 and 15. Test 13 reads the `images off` capture. The trunk test (9) does not apply, here or in the UX lens.
- **Review:** page reviewers by `extras/checks/review/page.md` → When, the platform contract with `platforms/duties/email.md`; component review in context tier only (no sheet).
- **Clients:** the probe renders in one browser, not Gmail, Apple Mail or Outlook. Client renders, forced dark inversion, plain-text part and clip size: `products/email.md` → Verification tools. Not run: list under **Not checked on screen** (`extras/checks/verify.md` → Report).

## No Node

Search the changed files for the scanner's patterns (`--rules`, Hard tells, catalog, `rules/usability.md` → Rules): single-side borders, inset single-side shadows, emoji, invented proof, gradient text, purple gradients, reflex fonts, `backdrop-filter`, large blurs, buzzwords, placeholder-only inputs, pre-checked consent, countdowns from `Date.now()`, confirmshaming, small explicit control sizes, reveal classes at `opacity: 0`, unnamed icon-only buttons, two icon libraries imported, physical left/right with RTL in scope, media queries outside `settings.breakpoints`.

## Native code

The scanner covers XAML `BorderThickness`, GTK CSS, copy, emoji, fonts, one-sided strokes in SwiftUI overlays, Compose `drawBehind`, QML rectangles, Flutter `Border(bottom: …)`, fake glass outside Apple targets, a GTK menubar. Other idiom leakage and native target sizes: visual pass, or a tree dump for sizes (`extras/checks/capture-native.md`). Idiom findings count only where `extras/checks/review/native.md` → Layers judges idiom.
