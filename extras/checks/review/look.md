# Look reading

Read an app's own style before judging it, on every app type. What may change, what must stay and how to judge an unusual choice: `checks/quick-check.md` → Own look.

## Reading

Read the look before any style finding is ranked. First match wins:

1. **DESIGN.md:** the design itself, `settings.look`, `look-scope`, ledger lines naming departures. Decisive. Tag: `look-source`, else `[user]`; `suggested` ranks like `[assumed]`, below.
2. **Code signals:** the tables below. Count signals per reading; the strongest wins.
3. **Signals disagree,** or only screenshots exist: the strongest reading, tagged `[assumed: <signals>]`. Findings resting on it stay at most P2, *assumed* (`extras/checks/review/context.md` → Sources).

Review never asks about the look and never saves its reading. The reading goes under Assumed context.

**Native targets:**

| reading | signals |
|---|---|
| custom | Flutter app-wide `ThemeData` with no `Cupertino*` or `.adaptive` widgets; Compose own theme in place of `MaterialTheme`; SwiftUI app-wide custom `ButtonStyle` or `ToggleStyle`; React Native own UI kit (Tamagui, own tokens); tokens package, Style Dictionary, Storybook or Widgetbook; Qt custom QML style or QSS; Unity or Godot |
| mixed | Electron or Tauri (own content, system chrome); native navigation and bars around own content components |
| native | `.adaptive` constructors, `CupertinoPageRoute`, `dynamicColor`, `MaterialTheme`, libadwaita or Kirigami imports, WinUI `NavigationView`, stock SwiftUI and UIKit controls |

**Web and email:**

| reading | signals |
|---|---|
| custom | own values in a tokens or theme file; own components used across pages; a component kit re-themed throughout; Storybook; a brand guide; one mail template behind every email |
| stock | a kit or framework with its default colors, radius and type, also when a tokens file only renames them; one-off styles that differ from page to page |

Stock is not a style: nobody chose it, so the anti-slop rubric applies as usual.
