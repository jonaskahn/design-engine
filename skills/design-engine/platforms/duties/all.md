# Platform contract

Duties every app keeps on its platform, whatever it looks like. OS files hold the look. Values live in one file per app type; load only the target's:

- `platforms/duties/mobile.md`: iOS, iPadOS, Android.
- `platforms/duties/desktop.md`: macOS, Windows, GNOME, KDE.
- `platforms/duties/web.md`: any browser.
- TV, game, terminal, inside another app: → Duties in its own file.

Marks: `rules/base.md` → Origin tags.

## Rule

- The contract holds under every `settings.look`: `native`, `reference`, `custom`, `mixed`. A custom look is never a contract finding; a missing duty is.
- Values are floors. A native look adds its own metrics on top (`platforms/<os>/look.md` → Control metrics).
- The user's accent color belongs to the native look, not the contract: a custom look may use its own.
- A row with no number gives the test, not a threshold. Never invent the number.

## Between screens

A capture shows one moment; most of these duties break between two. When the app or page runs, the builder tries these on each top task before the reviewer starts, and hands over the results:

1. Leave halfway, close, reopen. Same place, input kept?
2. Open an item from a list, go back. Same position, filters and sort?
3. Slow the network, then cut it. Something shows at once, loaded content stays, a failed action can be retried?
4. First use of a feature that needs a permission: asked there and not before? Refuse it: the rest still works?

App does not run: read the code for saved state, permission calls and stored data. What code cannot show is `Not measured`.

## Judging

- **Severity:** a contract item that blocks a task or breaks a Floor or Hard rule is P0; one that slows a top task is P1; one off a top task is P2. Evidence rules: `checks/quick-check.md` → Severity.
- **No evidence, no pass.** An item the run could not check is `Not measured`, listed by name.
- **Web:** the probe, the captures and a manual pass are the evidence. Native evidence levels do not apply.
- **One question per item:** does the duty survive? A custom back button that keeps edge swipe passes. A custom title bar that keeps Snap passes.
- **Web views** in a native shell keep both the shell's contract and web Floors (`rules/base.md` → Floors).
