# Native review

Contents: Look reading · Layers · Evidence levels · Report · Self-review

How review and the gate judge a native screen fairly to its look. A custom look is a choice, not a fault: judge it against its own system and the platform contract, never against the OS look it chose not to use. Loads for native targets (`SKILL.md` → Load batches).

## Look reading

Read the look before any idiom finding is ranked. First match wins:

1. **DESIGN.md:** `settings.look`, `look-scope`, ledger lines naming departures. Decisive; tag as `look-source` says, else `[user]`.
2. **Code signals:** the table below. Count signals per reading; the strongest wins.
3. **Conflict:** signals disagree, or screenshots only show a mixed look. Ask once, before ranking: "Is this app meant to look native on each platform, or carry its own design everywhere?" Native per platform · Own design everywhere · Mixed (say which parts). **Recommended** follows the strongest signals.
4. **No answer or unattended:** the strongest reading, tagged `[assumed: <signals>]`. Findings resting on it stay at most P2, *assumed* (`quality/review/context.md` → Sources).

| reading | signals |
|---|---|
| custom | Flutter app-wide `ThemeData` with no `Cupertino*` or `.adaptive` widgets; Compose own theme in place of `MaterialTheme`; SwiftUI app-wide custom `ButtonStyle` or `ToggleStyle`; React Native own UI kit (Tamagui, own tokens); tokens package, Style Dictionary, Storybook or Widgetbook; Qt custom QML style or QSS; Unity or Godot |
| mixed | Electron or Tauri (own content, system chrome); native navigation and bars around own content components |
| native | `.adaptive` constructors, `CupertinoPageRoute`, `dynamicColor`, `MaterialTheme`, libadwaita or Kirigami imports, WinUI `NavigationView`, stock SwiftUI and UIKit controls |

- Review never writes DESIGN.md. The reading goes under Assumed context; a later `tune` can save it.
- Game engines: the contract covers only what the engine exposes. Say which items it cannot reach.

## Layers

| layer | judged when | covers | rubric |
|---|---|---|---|
| **Platform contract** | always | text scale, targets, contrast, color settings, back and escape, window duties, keyboard, screen reader, motion, what happens between screens | `platforms/contract.md` |
| **Platform idiom** | `native`, `reference`, the native layers of `mixed` | materials, shapes, control set and placement, `[idiom]` rules, look tells | `platforms/<os>.md`, `apps/tells.md`, `craft/anti-slop.md` → Hard tells |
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

**Severity by layer** (evidence rules: `quality/gate.md` → Severity):

| level | contract | own system | idiom |
|---|---|---|---|
| P0 | blocks a task or breaks a Floor | — | Hard tell under a native look |
| P1 | slows a top task | inconsistent on a top task; a custom control fails the walkthrough | — |
| P2 | off the top tasks | missing secondary states; unrecorded mixed look | Soft tell under a native look |
| P3 | — | polish | one note per screen under a custom look |

**Walkthrough** for each custom control on a top task: will the user notice it, know what it does, and see that it worked?

## Evidence levels

| level | input | can claim |
|---|---|---|
| E0 | code only | scanner findings; everything visual is **Not checked on screen** |
| E1 | screenshots | look, hierarchy, copy, contrast by pixel sample. Targets, names, focus, text scale, back, DPI: **Not measured** |
| E2 | running app, settings-matrix captures | plus reflow at large text, dark, contrast modes, motion settings |
| E3 | E2 plus a tree dump or audit output | plus target sizes, names, roles, states, focus order, measured |

- How to reach each level per platform: `quality/capture-native.md`.
- The score line gains `evidence: E<n>` after the level.
- Below E3, list each contract row not measured by name. Never count it as a pass.
- Pixels to units: pt = px ÷ scale; dp = px × 160 ÷ dpi; Flutter reports logical px.

## Report

- Findings grouped **Contract · Own system · Idiom**; Idiom only under a native look.
- The look reading and its source under Assumed context.
- **Readiness**, when the target has an official checklist: iOS Accessibility Nutrition Labels; Android Core app quality and Adaptive app quality test IDs; Microsoft Store policy 10.1 and 10.4; Flathub quality guidelines. Unchecked rows say so.

## Self-review

The skill's own native previews and builds pass the same layers before they are shown.

1. Contract rows for every target, on the preview or build.
2. Idiom when `look: native`; own system when `custom` or `mixed`.
3. Key screen also drawn at large text (iOS AX3, Android 200%, Windows 225%) and in high contrast: no clipping, no overlap.
4. Native build with a runner: capture and dump the tree (E3). No runner: report the level reached, never a pass.
5. Per target: iOS hit regions and AX5 reflow; Android edge-to-edge and predictive back; macOS menu bar contents; Windows title-bar duties; GNOME at 360 px when phone-capable; KDE at 14 pt system font.
