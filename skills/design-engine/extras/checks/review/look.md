# Look reading

Read an app's own style before judging it, on every app type. An own style is a choice, never a fault by itself. Familiar behavior must stay (Free and fixed, below).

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

## Free and fixed

| may change freely | always stays |
|---|---|
| color, heading type, shapes, pictures, one icon style, voice, motion character, content layout | back and close, where navigation sits, what common icons mean, text size setting, contrast, light and dark setting, target size, keyboard and screen reader, motion setting |

## Four questions

Under a custom reading, ask these for each unusual choice, in order. This skill's own test, built from the owners' guides (`docs/SOURCES.md`).

1. **Is it repeated?** The same part looks and works the same on every screen. No: an inconsistency, P2; on a top task, P1.
2. **Does it work as people expect?** The user notices it, knows what it does and sees that it worked. No, on a top task: P1.
3. **Does it keep its duties?** The right column above. No: a contract finding, whatever the style (`platforms/duties/all.md` → Judging).
4. **Does it serve the content,** or only replace a plain control? Only replaces: one optional tip, not counted.

- Passes the first three: never a fault. List it under what works and should stay. A soft tell among them counts as a recorded exception for this review.
- Only one screen to look at: question 1 has no answer. At most P2, and say why.
- No answer lifts a Floor or a Hard rule (`rules/base.md` → Tiers).
- Never look taste up on the web: a search cannot settle whether a color suits a brand.
