# Slop gate: limits

Loaded with `extras/checks/gate.md` only for an email target.

## Email

An email (`extras/products/email.md`) runs the same gate with these limits:

- **Scan** the HTML as sent. Floor and Hard 0.
- **Probe**, own spec (`extras/delivery/templates/probe-spec.md`): devices 600 px and 360 px with `touch: true`; themes light and dark; states `default` and `images off` (`{ attr: ['img', 'src', null] }`, so alt text shows). All other states in `noStates`: no pressed, menu or sheet state exists. Dark run shows only the email's own dark styles, never a client's forced inversion.
- **Look** (`checks/quick-check.md` → 2. Look): test 10 covers links and buttons only. Test 13 reads the `images off` capture. The trunk test (9) does not apply, here or in the UX lens.
- **Review:** page reviewers by `extras/checks/review/page.md` → When, the platform contract with `extras/platforms/duties/email.md`; component review in context tier only (no sheet).
- **Clients:** the probe renders in one browser, not Gmail, Apple Mail or Outlook. Client renders, forced dark inversion, plain-text part and clip size: `extras/products/email.md` → Verification tools. Not run: list them as not checked on screen (`checks/quick-check.md` → Report). One browser is not a mail client.

