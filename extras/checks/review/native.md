# Native review

Contents: Layers · Evidence levels · Report · Captures first

How review and the gate judge a native screen, once its look is read (`extras/checks/review/look.md`). Judge a custom look against its own system and the platform contract, never against the OS look it chose not to use. Loads for native targets (`SKILL.md` → Load batches).

## Layers

| layer | judged when | covers | rubric |
|---|---|---|---|
| **Platform contract** | always: by the contract reviewer where `extras/checks/review/page.md` → When runs it, else by the Behavior tells | text scale, targets, contrast, color settings, back and escape, window duties, keyboard, screen reader, motion, what happens between screens | `platforms/duties/all.md` |
| **Platform idiom** | `native`, `reference`, the native layers of `mixed` | materials, shapes, control set and placement, rules not tagged as contract, look tells | `platforms/<os>/look.md`, `checks/app-tells.md`, `rules/anti-slop.md` → Hard tells |
| **Own system** | `custom`, the custom layers of `mixed` | the checks below | the app's `settings.design-system`, else its repeated components |

**Own system checks:**
- One look and behavior per component across screens and targets.
- Custom controls look operable, carry a name and show their state.
- States complete: pressed, focus, disabled, error, loading, empty.
- Every replaced native system still does its job: a custom back, picker, sheet or title bar keeps its contract rows.
- Tokens, not raw values; navigation stable across screens.
- Brand restrained: accent on few elements, content first.
- Chosen departures recorded in the ledger. An unrecorded mixed look is P2.

**Idiom under a custom look:** at most one uncounted P3 note per screen, only when a native part would cost the user less. An idiom worry that hurts the user counts as a contract or own-system finding instead.

**Severity by layer** (evidence rules: `extras/checks/gate.md` → Severity):

| level | own system | idiom |
|---|---|---|
| P0 | — | Hard tell where idiom is judged |
| P1 | inconsistent on a top task; a custom control fails the walkthrough | — |
| P2 | inconsistent off the top tasks; missing secondary states; unrecorded mixed look | Soft tell where idiom is judged |
| P3 | polish | one note per screen under a custom look |

Contract findings: `platforms/duties/all.md` → Judging.

**Walkthrough** for each custom control on a top task: question 2 of `extras/checks/review/look.md` → Four questions.

**Game engines:** the contract covers only what the engine exposes. Say which items it cannot reach.

## Evidence levels

| level | input | can claim |
|---|---|---|
| E0 | code only | scanner findings; everything visual is **Not checked on screen** |
| E1 | screenshots | look, hierarchy, copy, contrast by pixel sample. Targets, names, focus, text scale, back, DPI: **Not measured** |
| E2 | running app, settings-matrix captures | plus reflow at large text, dark, contrast modes, motion settings |
| E3 | E2 plus a tree dump or audit output | plus target sizes, names, roles, states, focus order, measured |

- How to reach each level per platform: `extras/checks/capture-native.md`.
- The score line gains `evidence: E<n>` after the level.
- Where the contract reviewer runs, below E3: list each contract row not measured by name. Never count it as a pass.
- Pixels to units: pt = px ÷ scale; dp = px × 160 ÷ dpi; Flutter reports logical px.

## Report

- Findings grouped **Contract · Own system · Idiom**; Idiom only where Layers judges it.
- The look reading and its source under Assumed context.
- **Readiness**, when the target has an official checklist: iOS Accessibility Nutrition Labels; Android Core app quality and Adaptive app quality test IDs; Microsoft Store policy 10.1 and 10.4; the GNOME or KDE accessibility procedure (`platforms/<os>/look.md` → Accessibility settings). Unchecked rows say so.

## Captures first

Before the reviewers see a native preview or build:

1. Key screen drawn or captured at large text (iOS AX5, Android 200%, Windows 225%) and in high contrast: no clipping, no overlap.
2. Native build with a runner: capture and dump the tree (E3). No runner: report the level reached, never a pass.
3. Per target: iOS hit regions; Android edge-to-edge and predictive back; macOS menu bar contents; Windows title-bar duties; GNOME at 360 px when phone-capable; KDE at 14 pt system font.
