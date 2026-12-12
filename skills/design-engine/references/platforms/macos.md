# macOS profile

Verified as of: 2026-12-11 · Current: macOS 27 (shipped 2026-09-14; Apple Silicon only), Liquid Glass. macOS 26 Tahoe introduced the material on the Mac.
Official sources: https://developer.apple.com/design/human-interface-guidelines/ · https://developer.apple.com/videos/play/wwdc2025/310/ (AppKit with the new design) · https://developer.apple.com/videos/play/wwdc2026/269/

Facts marked *(press)* come from secondary reporting; re-verify before encoding numbers.

## Default and when to deviate

Default: standard window, `NSToolbar` / SwiftUI toolbar, `NavigationSplitView` sidebar, inspectors, a full menu bar with keyboard shortcuts, standard controls. The system supplies glass, the transparency slider, window corners, and accessibility adaptation.

Deviate for immersive or creative tools that want a custom canvas shell — keep the menu bar, standard traffic lights, full-screen and tiling behavior regardless.

## What changed recently

- **Tahoe (26):** control sizes mini / small / medium / large / **extra large**; mini–medium keep rounded rectangles, large and extra large become capsules; controls slightly taller. `NSView.prefersCompactControlSizeMetrics` restores older density (inspectors, dense tools). `borderShape` overrides button shape; `tintProminence` / `NSTintProminence` set emphasis. Glass via `NSGlassEffectView` (`cornerRadius`, `tintColor`) and `NSGlassEffectContainerView`. Floating glass sidebars, transparent menu bar, window radius varies by style (toolbar windows larger). 26.1 added Clear / Tinted.
- **27:** Liquid Glass slider in System Settings › Appearance; glass follows it automatically; interactive glass tuned for pointer. *(press)* All windows share one corner radius (value unconfirmed — 16 pt and 20 pt both reported; never hard-code it); sidebars are edge-to-edge again with colored sidebar icons; uniform toolbars; stronger active-window shadows; darkened glass edge and brighter highlights. Menu bars show a minimal icon set by default (`labelStyle(.titleAndIcon)` keeps one). Touch-Mac reports are speculation — don't design for touch.

## Tokens

- **Type:** SF Pro; system body 13 pt; use the macOS text styles / `NSFont.preferredFont(forTextStyle:)`; SF Mono for code.
- **Color:** semantic `NSColor` (`labelColor`, `secondaryLabelColor`, `windowBackgroundColor`, `controlAccentColor`, `separatorColor`). Respect the user's accent and highlight color; brand accent only where the app tint is set.
- **Shape:** concentric to the window; don't hard-code window or sidebar radii.
- **Density:** pick control size per region (regular for main content, small/compact metrics for inspectors).
- **Motion:** quieter than iOS: inherit window, sheet, popover, and sidebar animations; split-view content changes in place or crossfades, never pushes; desktop timing (about 150–250 ms). See `motion.md` → macOS.

## Structure

Sidebar (source list) · content · optional inspector; toolbar with unified title; real menus (App, File, Edit, View, Window, Help) where every command has a menu item and standard shortcut; Settings window (⌘,); multiple windows and tabs; document-based apps use `NSDocument` / `DocumentGroup`; drag and drop; context menus; full keyboard navigation.

## Accessibility settings to honor

Reduce Transparency, Increase Contrast, Reduce Motion, text size in sidebar/apps settings, VoiceOver, Full Keyboard Access, Differentiate Without Color. Test glass at slider extremes and with Reduce Transparency / Increase Contrast.

## Implementation

- **SwiftUI / AppKit:** native. Mac Catalyst gets the system treatment too.
- **Electron / Tauri:** window vibrancy plus web content — close in look, not behavior; keep native menus and traffic lights.
- **Qt / Flutter / Avalonia / Compose Desktop:** imitation; keep native menu bar integration.

## Verification tools

Xcode Accessibility Inspector, XCUITest accessibility audit, snapshot tests at light/dark × glass states, keyboard-only pass, VoiceOver pass.

## UX conventions

Defaults to verify, not constants: refresh them with this profile's `Verified as of` date. Rule IDs are in `ux-principles.md`.

- **Wayfinding:** window title, sidebar selection, toolbar; every command also lives in the menu bar.
- **Signifiers:** pointer hover is expected but never the only cue; visible keyboard focus.
- **Dialog buttons:** in alerts and sheets the default (Return) button is trailing, with Cancel just before it. A destructive button is never the default; use the destructive style.
- **Destructive:** a sheet or alert naming the object, or an undoable action with a named Undo in the Edit menu.
- **Undo and recovery:** Edit › Undo with ⌘Z for every reversible action, named for it ("Undo Delete Note"); documents autosave.
- **Settings apply model:** the Settings window (⌘,) applies changes instantly; no OK or Apply.
- **Shortcuts:** standard menu-bar shortcuts; every toolbar action also in a menu with its shortcut. A sovereign Mac app without them fails `UX-S11`.
- **Feedback:** inline status, progress in the window or toolbar, notifications for long background work.

## Platform tells (add to Avoid when not chosen)

iOS-sized controls everywhere · bottom tab bar in a window · hamburger menu · commands with no menu item or shortcut · custom traffic lights or a custom title bar that breaks full-screen and tiling · hard-coded window radii · single-window app that should be document-based · web-style modal overlays instead of sheets · centered titles with no toolbar.
