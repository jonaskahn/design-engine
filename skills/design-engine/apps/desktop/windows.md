# Windows — WinUI 3 / Windows App SDK / Fluent 2

Verified as of: 2026-12-15. Current: Windows 11 26H2 (build 26300, 2026-09-29; 26H1, build 28000, ships on new devices only). Windows App SDK 2.x (2.0 shipped 2026-04-29, first SemVer release; 2.7.2 latest stable at 2026-12-08; 2.0 serviced to 2027-04-29). WinUI 3 Gallery is the living reference.
Sources: https://learn.microsoft.com/windows/apps/design/ · https://learn.microsoft.com/windows/apps/windows-app-sdk/release-channels · https://learn.microsoft.com/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0 · https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information · https://learn.microsoft.com/windows/apps/develop/ui/controls/dialogs-and-flyouts/dialogs · https://learn.microsoft.com/windows/apps/design/motion/timing-and-easing · https://fluent2.microsoft.design/ · https://github.com/microsoft/WinUI-Gallery

## Default

WinUI 3 controls, Mica window, theme resources only, Segoe UI Variable, standard title bar or the `TitleBar` control with `ExtendsContentIntoTitleBar`. Brand goes into the accent override (sparingly: the user's accent is the norm), iconography and content.

Deviate for branded consumer apps that want a custom shell. Keep caption buttons, Snap Layouts (min window width ≤ 500 epx), high contrast and keyboard behavior working.

## Recent changes

Windows App SDK 1.7: the `TitleBar` control (icon, title, subtitle, back button, custom content, caption buttons; 48 high once it holds custom content) and window min/max size. 2.1.3: only interactive TitleBar content is non-draggable (`IsDragRegion`, `RecomputeDragRegions()`). 2.x: XAML conditionals, modern storage pickers, popup and anchoring APIs (Microsoft.UI.Content), experimental CMake for C++, touchpad and mouse haptics, and **`SystemBackdropElement`**: Mica or Acrylic on selected regions inside a window.

## Materials

- **Mica:** base for long-lived app windows; picks up the wallpaper tint.
- **Mica Alt:** tabbed title bars (TabView in the title bar).
- **Mica Alt layers:** Mica Alt base, then `LayerOnMicaBaseAltFillColorDefault` for commanding, then `LayerFillColorDefault` for content. One backdrop per app; layers between stay transparent.
- **Acrylic:** background acrylic for transient light-dismiss surfaces (flyouts, menus, popups); in-app acrylic for NavigationView Compact or Minimal panes that open over content. Never on the main background or edge-to-edge panes.
- Fall back to solid colors when transparency is off, on Battery Saver, on low-end hardware, when the window is inactive, or on builds below 22000; high contrast shows the user's background. Built-in backdrops do this; custom effects must too.

## Tokens

Sizes, radii, type and frames: `design/windows.md`.

- **Color:** theme resources only (`AccentFillColorDefaultBrush`, `CardBackgroundFillColorDefaultBrush`, `TextFillColorPrimaryBrush`…) so Light, Dark, High Contrast and the user's accent work.
- **Focus:** system two-stroke focus visual (`FocusStrokeColorOuter` 2 px, `Inner` 1 px, 3 px outside the control); keep `UseSystemFocusVisuals` on.

## Structure

NavigationView (left, top, or auto with compact or minimal on narrow windows) · TabView for documents · CommandBar / CommandBarFlyout · settings page from SettingsCard rows (Windows Community Toolkit, not WinUI `[knowledge]`) and Expanders · BreadcrumbBar for hierarchy. Respond to window width (narrow → compact pane), not device.

**Signature controls:** TitleBar · TabView · SelectorBar · InfoBar · TeachingTip · ContentDialog · Expander · NumberBox · AutoSuggestBox · CalendarDatePicker · ToggleSwitch · ProgressRing · SplitButton · ItemsView / ListView / GridView with selection.

## Accessibility settings

Contrast themes (only the `SystemColor*` pairs: WindowText on Window, Hotlight for links, GrayText for disabled only, HighlightText on Highlight, ButtonText on ButtonFace), text scaling (`TextScaleFactor` 1 to 2.25; the title bar grows with it), transparency effects off, animation effects off, Narrator, keyboard and access keys, accent color. Touch targets 7.5 mm, about 40 × 40 epx.

## Motion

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
| content arrival | `ProgressRing` → content |
| gesture | manipulation + Composition springs |

- Tune with `ControlFasterAnimationDuration` 83 ms · `ControlFastAnimationDuration` 167 ms · `ControlNormalAnimationDuration` 250 ms; enter on `cubic-bezier(0, 0, 0, 1)` (`ControlFastOutSlowInKeySpline`); exit on `cubic-bezier(1, 0, 1, 1)`; point to point on `cubic-bezier(0.55, 0.55, 0, 1)`; fades linear 83 ms. Purpose table: `design/windows.md` → Motion. Theme transitions: `EntranceThemeTransition`, `RepositionThemeTransition`, `AddDeleteThemeTransition`, `ContentThemeTransition`.
- Fluent web content (Fluent UI React v9, Web Components): `durationUltraFast` … `durationUltraSlow` (50–500 ms), `curveDecelerateMax` `cubic-bezier(0.1, 0.9, 0.2, 1)`, `curveDecelerateMid` `(0, 0, 0, 1)`, `curveAccelerateMid` `(1, 0, 1, 1)`.
- Switch: Settings › Accessibility › Visual effects › Animation effects (`UISettings.AnimationsEnabled`). XAML theme transitions honor it; custom Composition animations must check it.

## Icons

Segoe Fluent Icons is the system icon font: use it for design and development only. It may not be shipped to another platform or hosted on the web; name it in CSS and it renders only on Windows. Fluent UI System Icons (MIT) is the stand-in when bundling or off Windows (`color` style deprecated). Segoe UI Variable is not hostable: font stack only. Regular at rest, Filled when selected `[knowledge]`. Sizes and stack: `design/windows.md`.

## Implementation

- **C# / C++/WinRT:** first-class WinUI 3.
- **.NET MAUI / Uno:** WinUI is the Windows head.
- **React Native Windows:** native controls.
- **Rust:** `windows-rs` covers Win32/WinRT (DWM Mica on a window); WinUI 3 XAML from Rust is community-only.
- **Electron / Tauri:** Mica or Acrylic backdrop + Fluent UI Web Components or Fluent UI React v9: looks close, behaves web.
- **Flutter:** `fluent_ui` (imitation; implements the type ramp).
- **Qt:** the `Windows` style is the native default; `FluentWinUI3` is an opt-in imitation that paints a solid window, no Mica (`apps/desktop/qt.md`).
- **Avalonia:** Fluent-style theme (imitation).

## Verification tools

Accessibility Insights for Windows (FastPass), UI Automation tree, WinAppDriver or Appium UI tests, screenshots at light/dark/high-contrast × 100%/200% text, Narrator pass, keyboard-only pass.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** NavigationView selection and page header, BreadcrumbBar for hierarchy, app name in the title bar.
- **Signifiers:** hover and pressed states from control templates; visible focus visuals.
- **Dialog buttons:** ContentDialog lays out PrimaryButton, SecondaryButton, CloseButton leading to trailing: "do it" actions first, the required safe CloseButton last (Dialogs page). No default button unless set; `DefaultButton` gets the Accent style, Enter and initial focus. Set it on the primary only when safe; for a destructive confirmation, Close (Cancel) is default `[knowledge]`.
- **Destructive:** a ContentDialog naming object and consequence, or the action with an InfoBar offering Undo.
- **Undo:** Ctrl+Z for edits; an InfoBar with Undo for deletes.
- **Settings apply model:** WinUI settings pages (SettingsCard rows) apply immediately. Classic OK, Cancel, Apply only where the app already uses them.
- **Shortcuts:** KeyboardAccelerators and AccessKeys (Alt), shown in tooltips and menus.
- **Feedback:** ProgressRing or ProgressBar for waits, InfoBar for status.

## Tells

Add to Avoid when not chosen: macOS traffic lights or centered window titles · custom title bar breaking Snap Layouts or caption buttons · Acrylic on everything · 16–24 px radii · one 2 px radius for every small part (source uses 3, 2 and 1.5) · Inter or Roboto instead of Segoe UI Variable · bundling Segoe fonts (license violation) · hamburger-only nav on wide windows · ignoring high contrast · raw hex instead of theme resources.
