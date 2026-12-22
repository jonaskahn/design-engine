# Platform contract

Duties every app keeps on the platform it runs on, whatever it looks like. OS files hold the look. The values live in one file per app type; load only the target's:

- `platforms/contract-mobile.md`: iOS, iPadOS, Android.
- `platforms/contract-desktop.md`: macOS, Windows, GNOME, KDE.
- `platforms/contract-web.md`: any browser.
- `platforms/contract-email.md`: any mail client.

Marks: `core/rules.md` → Origin tags.

## Rule

- The contract holds under every `settings.look`: `native`, `reference`, `custom`, `mixed`. A custom look is never a contract finding; a missing duty is.
- Values are floors. A native look adds its own metrics on top (`platforms/<os>.md` → Control metrics).
- The user's accent color belongs to the native look, not the contract: a custom look may use its own.
- A row with no number gives the test, not a threshold. Never invent the number.

## Judging

- **Severity:** a contract item that blocks a task or breaks a Floor is P0; one that slows a top task is P1; one off a top task is P2. Evidence rules: `quality/gate.md` → Severity.
- **No evidence, no pass.** An item the run could not check is `Not measured`, listed by name.
- **Web and email:** the probe, the captures and a manual pass are the evidence. Native evidence levels do not apply.
- **One question per item:** does the duty survive? A custom back button that keeps edge swipe passes. A custom title bar that keeps Snap passes.
- **Web views** in a native shell keep both the shell's contract and web Floors (`core/rules.md` → Floors).
