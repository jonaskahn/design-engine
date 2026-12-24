# Windows — native build

APIs and test tools for a WinUI 3 build. Load only when a native build is asked. Rules, metrics and status marks: `platforms/windows/look.md`.

## Motion APIs

Inherit `Frame` navigation (`NavigationThemeTransition` with page refresh by default), theme transitions and control animations.

| relationship | API |
|---|---|
| hierarchy | `DrillInNavigationTransitionInfo` |
| object persists | `ConnectedAnimationService` (pass `SuppressNavigationTransitionInfo` to the frame) |
| peers | `EntranceNavigationTransitionInfo` (page refresh) |
| sequence | `SlideNavigationTransitionInfo` FromLeft / FromRight |
| temporary task | `ContentDialog` |
| anchored transient | `MenuFlyout`, `TeachingTip` |
| in-place change | implicit and theme transitions (`RepositionThemeTransition`) |
| list change | `AddDeleteThemeTransition` |
| content arrival | `ProgressRing`, then content |
| gesture | manipulation + Composition springs |

- Theme transitions: `EntranceThemeTransition`, `RepositionThemeTransition`, `AddDeleteThemeTransition`, `ContentThemeTransition`.
- Animation effects switch: `UISettings.AnimationsEnabled`. XAML theme transitions honor it; custom Composition animations must check it.

## Implementation

- **C# / C++/WinRT:** first-class WinUI 3.
- **.NET MAUI / Uno:** WinUI is the Windows head.
- **React Native Windows:** native controls.
- **Rust:** `windows-rs` covers Win32/WinRT (DWM Mica on a window); WinUI 3 XAML from Rust is community-only.
- **Electron / Tauri:** Mica or Acrylic backdrop + Fluent UI Web Components or Fluent UI React v9: looks close, behaves web.
- **Flutter:** `fluent_ui` (imitation; implements the type ramp).
- **Qt:** the `Windows` style is the native default; `FluentWinUI3` is an opt-in imitation that paints a solid window, no Mica (`extras/platforms/qt/look.md`).
- **Avalonia:** Fluent-style theme (imitation).

## Verification tools

Accessibility Insights for Windows (FastPass), UI Automation tree, Appium UI tests where already set up, screenshots at light/dark/high-contrast × 100%/225% text, Narrator pass, keyboard-only pass. Commands, settings matrix and tree dumps: `extras/checks/capture-native.md`.
