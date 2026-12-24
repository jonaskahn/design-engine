# Build

Read only when the request asks to build, implement or fix; the handoff (`delivery/handoff.md`) is then a midpoint.

1. **Write** or merge DESIGN.md and library (`extras/delivery/library.md` → Write; `tune`: `modes/tune.md` → Handoff and build). A new design did this at pilot confirmation; pilot skipped: write it now.
2. **Implement** to the Final Prompt and DESIGN.md, reusing stack, components, tokens, conventions. Builders get the ledger and Avoid list (`extras/delivery/library.md` → Reuse); review agents only their listed inputs. Empty repo: scaffold the simplest sensible app for the experience and platform, native toolkit unless the user chose otherwise; state the choice.
3. **Verify** components (`elements/components.md`, every one built or touched) and screens (`extras/checks/verify.md`, gate included), then library sync. Fix, re-check. Set each verified item's status in its file.
4. **Report:** what was built, how to run it, what was verified and how, what couldn't be verified here ("VoiceOver pass needs a device"), library files written or changed, store writes, Build Notes that affected the build.
