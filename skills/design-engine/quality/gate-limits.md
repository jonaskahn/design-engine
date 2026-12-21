# Slop gate: limits

Loaded with `quality/gate.md` only when its case applies: email target, native target, no Node, a `.fig` mockup.

## Email

An email (`apps/email/app.md`) runs the same gate with these limits:

- **Scan** the HTML as sent. Floor and Hard 0.
- **Probe**, own spec (`templates/probe-spec.md`): devices 600 px and 360 px with `touch: true`; themes light and dark; states `default` and `images off` (`{ attr: ['img', 'src', null] }`, so alt text shows). All other states in `noStates`: no pressed, menu or sheet state exists. Dark run shows only the email's own dark styles, never a client's forced inversion.
- **Look** (`quality/gate.md` → Look): tests 1–8 and 11–15. Trunk (9) does not apply; clickability (10) covers links and buttons only.
- **Review:** page reviewers by `quality/review/page.md` → When; component review in context tier only (no sheet).
- **Clients:** the probe renders in one browser, not Gmail, Apple Mail or Outlook. Client renders, forced dark inversion, plain-text part and clip size: `apps/email/app.md` → Verification tools. Not run: list under **Not checked on screen** (`quality/verify.md` → Report).

## No Node

Search the changed files for the scanner's patterns (`--rules`, Hard tells, catalog, `craft/ux-rules.md` → Rules): single-side borders, inset single-side shadows, emoji, invented proof, gradient text, purple gradients, reflex fonts, `backdrop-filter`, large blurs, buzzwords, placeholder-only inputs, pre-checked consent, countdowns from `Date.now()`, confirmshaming, small explicit control sizes, reveal classes at `opacity: 0`, unnamed icon-only buttons, two icon libraries imported, physical left/right with RTL in scope, media queries outside `settings.breakpoints`.

## Native code

The scanner covers XAML `BorderThickness`, GTK CSS, copy, emoji, fonts, one-sided strokes in SwiftUI overlays, Compose `drawBehind`, QML rectangles, Flutter `Border(bottom: …)`, fake glass outside Apple targets, a GTK menubar. Other idiom leakage and native target sizes: visual pass, or a tree dump for sizes (`quality/capture-native.md`). Idiom findings count only under a native look (`quality/review/native.md` → Layers).

## OpenPencil

A converted `.fig` (`library/openpencil.md` → One pipeline) passed the whole gate as HTML first, probe included. The conversion adds three checks; each goes on the score line:

- **Fonts:** `fonts ✓`, or `fonts ✗ <family> → <stand-in>`. A replaced font rejects the file; never ✓ by default (`library/openpencil.md` → Font gate).
- **Pixels:** `fig ✓ <share>%` against the HTML capture, or `fig not verified <share>%`. No `--compare` run: `fig not verified (no compare)` (`library/openpencil.md` → Pixel check).
- **Scan** the `.fig` too, as a cross-check with OpenPencil's lint. A finding the HTML scan didn't have points at the conversion: report it, fix the HTML or the marks, convert again.

A `.fig` with no checked HTML behind it (a file the user gives to `review` or `mirror`) runs the gate with these limits:

- **Scan** the file through the CLI, or a saved dump with `--fig-json` (`library/openpencil.md` → Check). Floor and Hard 0. Exit 3: the score line says `scan: not checked` with the reason, never ✓.
- **Checked at build:** rules that need code (markup, ARIA, input types, hover, cascade, breakpoints) are listed by the scan. Copy that list into Build Notes as checked at build. A build runs them on the code.
- **Measures:** the scan measures the tree itself (padding, text size, leading, targets, overflow, group gaps). A `tune` on a `.fig` takes its baseline from `scripts/measure-fig.mjs --regions`.
- **Probe:** does not run; it needs a browser page. Score line: `probe — (.fig: measures and lint)`.
- **Look and review** on `export_image` PNGs of every frame, as captures. All tests apply, except clickability (10): judge what looks tappable, with no handlers to compare.

OpenPencil fails mid-gate: `library/openpencil.md` → Fallback. It never fails the gate.
