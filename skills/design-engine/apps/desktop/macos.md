# macOS

Verified as of: 2026-12-11. Current: macOS 27 (shipped 2026-09-14; Apple Silicon only), Liquid Glass. macOS 26 Tahoe brought the material to the Mac.
Sources: https://developer.apple.com/design/human-interface-guidelines/ · https://developer.apple.com/videos/play/wwdc2025/310/ · https://developer.apple.com/videos/play/wwdc2026/269/

Facts marked *(press)* come from secondary reporting. Re-verify before encoding numbers.

## Default

Standard window, `NSToolbar` or SwiftUI toolbar, `NavigationSplitView` sidebar, inspectors, a full menu bar with shortcuts, standard controls. The system supplies glass, the transparency slider, window corners and accessibility adaptation.

Deviate for immersive or creative tools that want a custom canvas shell. Keep the menu bar, standard traffic lights, full-screen and tiling regardless.

## Recent changes

- **Tahoe (26):** control sizes mini / small / medium / large / **extra large**; mini–medium keep rounded rectangles, large and extra large become capsules; controls slightly taller. `NSView.prefersCompactControlSizeMetrics` restores older density (inspectors, dense tools). `borderShape` overrides button shape; `tintProminence` / `NSTintProminence` set emphasis. Glass via `NSGlassEffectView` (`cornerRadius`, `tintColor`) and `NSGlassEffectContainerView`. Floating glass sidebars, transparent menu bar, window radius varies by style. 26.1 added Clear / Tinted.
- **27:** Liquid Glass slider in System Settings › Appearance; glass follows it; interactive glass tuned for pointer. *(press)* All windows share one corner radius (16 pt and 20 pt both reported: never hard-code it); edge-to-edge sidebars again with colored sidebar icons; uniform toolbars; stronger active-window shadows. Menu bars show a minimal icon set by default (`labelStyle(.titleAndIcon)` keeps one). Touch-Mac reports are speculation: don't design for touch.

## Tokens

- **Type:** SF Pro; system body 13 pt; macOS text styles or `NSFont.preferredFont(forTextStyle:)`; SF Mono for code.
- **Color:** semantic `NSColor` (`labelColor`, `secondaryLabelColor`, `windowBackgroundColor`, `controlAccentColor`, `separatorColor`). Respect the user's accent and highlight color; brand accent only where the app tint is set.
- **Shape:** concentric to the window. Never hard-code window or sidebar radii.
- **Density:** control size per region (regular for main content, small or compact metrics for inspectors).

## Structure

Sidebar (source list) · content · optional inspector. Toolbar with unified title. Real menus (App, File, Edit, View, Window, Help): every command has a menu item and standard shortcut. Settings window (⌘,). Multiple windows and tabs. Document-based apps use `NSDocument` / `DocumentGroup`. Drag and drop, context menus, full keyboard navigation.

## Accessibility settings

Reduce Transparency, Increase Contrast, Reduce Motion, sidebar and app text size, VoiceOver, Full Keyboard Access, Differentiate Without Color. Test glass at slider extremes and with Reduce Transparency and Increase Contrast.

## Motion

Quieter than iOS. Inherit window open, close, full screen and tiling, sheets, popovers, toolbar and sidebar collapse, list selection, glass morphing. Split-view content changes in place or crossfades, never pushes.

| relationship | API |
|---|---|
| hierarchy | split views swap content in place |
| object persists | `matchedGeometryEffect` |
| temporary task | sheets on the window |
| anchored transient | `Menu`, `.popover` |
| in-place change | implicit SwiftUI animation; glass morph via `glassEffectID` |
| feedback | button styles, `symbolEffect` |

- Tune with SwiftUI `.smooth`, or AppKit `NSAnimationContext.runAnimationGroup` with `allowsImplicitAnimation`, in the desktop band (about 150–250 ms).
- Switch: `NSWorkspace.shared.accessibilityDisplayShouldReduceMotion`.
- Test: System Settings › Accessibility › Display › Reduce motion.

## Icons

SF Symbols 8, following text weight and style; rendering modes and `symbolEffect` as on iOS (`apps/mobile/ios.md` → Icons). Apple platforms only.

## Implementation

- **SwiftUI / AppKit:** native. Mac Catalyst gets the system treatment too.
- **Electron / Tauri:** window vibrancy plus web content: close in look, not behavior. Keep native menus and traffic lights.
- **Qt / Flutter / Avalonia / Compose Desktop:** imitation. Keep native menu bar integration.

## Verification tools

Xcode Accessibility Inspector, XCUITest accessibility audit, snapshot tests at light/dark × glass states, keyboard-only pass, VoiceOver pass.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** window title, sidebar selection, toolbar. Every command also lives in the menu bar.
- **Signifiers:** pointer hover expected but never the only cue; visible keyboard focus.
- **Dialog buttons:** default (Return) button trailing, Cancel just before it. A destructive button is never the default; it uses the destructive style.
- **Destructive:** a sheet or alert naming the object, or an undoable action with a named Undo in the Edit menu.
- **Undo:** Edit › Undo with ⌘Z for every reversible action, named ("Undo Delete Note"). Documents autosave.
- **Settings apply model:** the Settings window applies instantly. No OK or Apply.
- **Shortcuts:** standard menu-bar shortcuts; every toolbar action also in a menu with its shortcut. A sovereign Mac app without them fails `UX-S11`.
- **Feedback:** inline status, progress in the window or toolbar, notifications for long background work.

## Tells

Add to Avoid when not chosen: iOS-sized controls everywhere · bottom tab bar in a window · hamburger menu · commands with no menu item or shortcut · custom traffic lights or title bar breaking full screen and tiling · hard-coded window radii · single-window app that should be document-based · web-style modal overlays instead of sheets · centered titles with no toolbar.
