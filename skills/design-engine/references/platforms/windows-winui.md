# Windows profile — WinUI 3 / Windows App SDK / Fluent 2

Verified as of: 2026-12-11 · Current: Windows App SDK 2.x (2.0 shipped 2026-04-29, first SemVer release; 2.7.2 latest stable at 2026-12-08; 2.0 serviced to 2027-04-29). WinUI 3 Gallery is the living reference.
Official sources: https://learn.microsoft.com/windows/apps/design/ · https://learn.microsoft.com/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0 · https://fluent2.microsoft.design/ · https://github.com/microsoft/WinUI-Gallery

## Default and when to deviate

Default: WinUI 3 controls, Mica window, theme resources only, Segoe UI Variable, standard title bar or `TitleBar` control with `ExtendsContentIntoTitleBar`. Brand goes into the accent override (sparingly — the user's accent is the norm), iconography, and content.

Deviate for branded consumer apps that want a custom shell — keep caption buttons, Snap Layouts, high contrast, and keyboard behavior working.

## What changed recently

Windows App SDK 2.x: XAML conditionals, modern storage pickers, popup and anchoring APIs (Microsoft.UI.Content), experimental CMake for C++, touchpad/mouse haptics, and **`SystemBackdropElement`** — Mica/Acrylic on selected regions inside a window (previously a gap).

## Materials

- **Mica:** base for long-lived app windows; picks up the wallpaper tint.
- **Mica Alt:** tabbed title bars (TabView in the title bar).
- **Acrylic:** transient surfaces only — flyouts, menus, light-dismiss panes.
- Fall back to solid colors when transparency is off, in high contrast, or on battery saver (the system does this for the built-in backdrops; custom effects must too).

## Tokens

- **Type ramp (Segoe UI Variable, size/line-height px):** Caption 12/16 · Body 14/20 · Body Strong 14/20 semibold · Body Large 18/24 · Subtitle 20/28 semibold · Title 28/36 semibold · Title Large 40/52 semibold · Display 68/92 semibold. Minimum 12 px Regular.
- **Shape:** `ControlCornerRadius` 4 px (controls), `OverlayCornerRadius` 8 px (flyouts, dialogs, windows), 2 px for small elements.
- **Spacing:** 4 px grid.
- **Color:** theme resources only (`AccentFillColorDefaultBrush`, `CardBackgroundFillColorDefaultBrush`, `TextFillColorPrimaryBrush` …) so Light, Dark, High Contrast, and the user's accent work.
- **Icons:** Segoe Fluent Icons (system font, not redistributable); Fluent UI System Icons (MIT) when you must bundle.
- **Focus:** two-stroke focus visual.
- **Motion:** `Frame` navigation transitions (page refresh, drill in, slide, suppress), `ConnectedAnimation`, theme transitions; `ControlFaster/Fast/NormalAnimationDuration` 83 / 167 / 250 ms. See `motion.md` → Windows.

## Structure

NavigationView (left, top, or auto with compact/minimal on narrow windows) · TabView for documents · CommandBar / CommandBarFlyout · settings page built from SettingsCard-style rows and Expanders · BreadcrumbBar for hierarchy. Respond to window width (narrow → compact pane), not to device.

## Signature controls

InfoBar · TeachingTip · ContentDialog · Expander · NumberBox · AutoSuggestBox · CalendarDatePicker · ToggleSwitch · ProgressRing · SplitButton · ItemsView / ListView / GridView with selection.

## Accessibility settings to honor

Contrast themes (high contrast), text scaling (to 225%), transparency effects off, animation effects off, Narrator, keyboard and access keys, accent color.

## Implementation

- **C# / C++/WinRT:** first-class WinUI 3.
- **.NET MAUI / Uno:** WinUI is the Windows head.
- **React Native Windows:** native controls.
- **Rust:** `windows-rs` covers Win32/WinRT (DWM Mica on a window); WinUI 3 XAML from Rust is community-only.
- **Electron / Tauri:** Mica/Acrylic window backdrop + Fluent UI Web Components or Fluent UI React v9 inside — looks close, behaves web.
- **Flutter:** `fluent_ui` package (imitation; implements the type ramp).
- **Avalonia / Qt:** Fluent-style themes (imitation).

## Verification tools

Accessibility Insights for Windows (FastPass), UI Automation tree inspection, WinAppDriver/Appium UI tests, screenshots at light/dark/high-contrast × 100%/200% text scale, Narrator pass, keyboard-only pass.

## UX conventions

Defaults to verify, not constants: refresh them with this profile's `Verified as of` date. Rule IDs are in `ux-principles.md`.

- **Wayfinding:** NavigationView selection and page header, BreadcrumbBar for hierarchy, the app name in the title bar.
- **Signifiers:** hover and pressed states from the control templates; visible focus visuals for keyboard use.
- **Dialog buttons:** ContentDialog lays out PrimaryButton, SecondaryButton, and CloseButton from leading to trailing, so the affirmative comes first. Set `DefaultButton` to the primary only when it is safe; for a destructive confirmation, the close (Cancel) button is the default.
- **Destructive:** a ContentDialog naming the object and consequence, or an action with an InfoBar offering Undo.
- **Undo and recovery:** Ctrl+Z for edits; an InfoBar with an Undo action for deletes.
- **Settings apply model:** WinUI settings pages (SettingsCard rows) apply immediately; classic OK, Cancel, and Apply dialogs only where the app already uses them.
- **Shortcuts:** KeyboardAccelerators and AccessKeys (Alt), with accelerators shown in tooltips and menus.
- **Feedback:** ProgressRing or ProgressBar for waits, InfoBar for status.

## Platform tells (add to Avoid when not chosen)

macOS traffic lights or centered window titles · custom title bar that breaks Snap Layouts or caption buttons · Acrylic on everything · 16–24 px radii · Inter or Roboto instead of Segoe UI Variable · bundling Segoe fonts (license violation) · hamburger-only nav on wide windows · ignoring high contrast · raw hex instead of theme resources.
