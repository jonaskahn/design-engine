# macOS

Verified as of: 2026-12-15. Current: macOS 27 Golden Gate (27.0 shipped 2026-09-14; latest 27.2.1, 2026-11-09; 27.3 in beta with release notes; Apple Silicon only *(press)*), Liquid Glass. macOS 26 Tahoe brought the material to the Mac.
Sources: https://developer.apple.com/design/human-interface-guidelines/ · https://developer.apple.com/documentation/macos-release-notes/macos-27-release-notes.md · https://developer.apple.com/videos/play/wwdc2025/310/ · https://developer.apple.com/videos/play/wwdc2026/289/ · https://developer.apple.com/videos/play/wwdc2026/269/ · https://developer.apple.com/design/human-interface-guidelines/designing-for-macos.md · https://developer.apple.com/design/human-interface-guidelines/pointing-devices.md

Facts marked *(press)* come from secondary reporting.

## Default

Standard window, `NSToolbar` or SwiftUI toolbar, `NavigationSplitView` sidebar, inspectors, a full menu bar with shortcuts, standard controls. The system supplies glass, the transparency slider, window corners and accessibility adaptation.

Deviate for immersive or creative tools that want a custom canvas shell. Keep the menu bar, standard traffic lights, full-screen and tiling regardless.

## Recent changes

- **Tahoe (26):** control sizes mini / small / medium / large / **extra large**; mini–medium keep rounded rectangles, large and extra large become capsules; controls slightly taller. `NSView.prefersCompactControlSizeMetrics` restores older density (inspectors, dense tools). `borderShape` overrides button shape; `tintProminence` / `NSTintProminence` set emphasis. Glass via `NSGlassEffectView` (`cornerRadius`, `tintColor`) and `NSGlassEffectContainerView`. Floating glass sidebars (26 only), edge-to-edge glass inspectors, transparent menu bar, window radius varies by style. A 26.1 Clear / Tinted option is unconfirmed.
- **27:** a Liquid Glass slider lets people personalize glass, and standard glass follows it (location System Settings › Appearance is *(press)*). Uniform toolbar across the top; edge-to-edge sidebars again, content flowing behind them; colored (accent) sidebar icons; selected sidebar row in semibold. Interactive glass ("bounces when clicked") for controls and their containers only, tuned for the pointer. Inactive windows dim icons and text (`appearsActive`). The scroll edge effect under a free-floating window title resolves to hard edge. Concentric corners via `cornerConfiguration` / `.containerConcentric`. Menus hide symbol images by default except common items such as Settings, Share, Print; apps linked on the 26 SDK keep non-symbol images (`NSMenuItem.preferredImageVisibility`, SwiftUI `labelStyle(.titleAndIcon)` keep one). `NSSegmentedControl` gains a `tabs` role; `NSToolbarItemGroup.role`. *(press)* All windows share one corner radius, less rounded than Tahoe; stronger active-window shadows. Never hard-code the radius.
- **Touch input (HIG, 2026-10-28):** Macs with a touch display. Support the standard trackpad and touch-display gestures (double tap opens an item). Use larger tap targets and controls that expand on touch, while control size and density stay the same for keyboard and pointer. Touch is for brief, intentional actions, not sustained work. A control shown only on hover appears when people tap its area and hides again after a few seconds (sidebars and the tabbed-window close button are exceptions); keep the selection; put essential hidden controls in a context menu too. No touch support for static information such as tooltips. Apple gives no touch target number: 44 × 44 pt is the iOS touch default.

## Tokens

Sizes, radii, type and frames: `design/macos.md`.

- **Type:** macOS text styles or `NSFont.preferredFont(forTextStyle:)`; SF Mono for code. macOS has no Dynamic Type.
- **Color:** semantic `NSColor` roles. Respect the user's accent and highlight color: the app accent shows only when the user's accent is multicolor.
- **Shape:** concentric to the window. Never hard-code window, sidebar or control radii.
- **Density:** control size per region (regular for main content, small or compact metrics for inspectors).

## Structure

Sidebar (source list) · content · optional inspector. Toolbar with unified title. Real menus (App, File, Edit, Format, View, app-specific menus, Window, Help; menu bar 24 pt): every command has a menu item and standard shortcut. Settings window (⌘,). Multiple windows and tabs. Document-based apps use `NSDocument` / `DocumentGroup`. Drag and drop, context menus, full keyboard navigation.

## Accessibility settings

Reduce Transparency, Increase Contrast, Reduce Motion, sidebar size (General settings; no Dynamic Type on macOS), VoiceOver, Full Keyboard Access, Differentiate Without Color. Test glass at slider extremes and with Reduce Transparency and Increase Contrast.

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

- Tune with SwiftUI `.smooth`, or AppKit `NSAnimationContext.runAnimationGroup` with `allowsImplicitAnimation`. Apple publishes no durations: inherit system timing.
- Switch: `NSWorkspace.shared.accessibilityDisplayShouldReduceMotion`.
- Test: System Settings › Accessibility › Display › Reduce motion.

## Icons

SF Symbols 27, following text weight and style; rendering modes and `symbolEffect` as on iOS (`apps/mobile/ios.md` → Icons). Toolbars take outline symbols with no bezel or circle; sidebars tint symbols with the accent. Apple platforms only: never in app icons or logos, Apple-product symbols never customized, and in previews only for local design-only mockups (license limits and stand-in: `design/macos.md` → Icons and fonts).

## Implementation

- **SwiftUI / AppKit:** native. Mac Catalyst gets the system treatment too.
- **Electron / Tauri:** window vibrancy plus web content: close in look, not behavior. Keep native menus and traffic lights.
- **Qt:** the Quick `macOS` style and the Widgets `macos` style draw controls natively; Switch and TabBar fall back to Fusion; structure (sidebar, toolbar, glass) is still yours to build (`apps/desktop/qt.md`).
- **Flutter / Avalonia / Compose Desktop:** imitation. Keep native menu bar integration.

## Verification tools

Xcode Accessibility Inspector, XCUITest accessibility audit, snapshot tests at light/dark × glass states, keyboard-only pass, VoiceOver pass.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** window title (under 15 characters, never the app name), sidebar selection, toolbar. Every command also lives in the menu bar.
- **Signifiers:** pointer hover expected but never the only cue (touch displays reveal hover controls on tap); a tooltip on every symbol-only button and segment; visible keyboard focus. Targets 28 × 28 pt, minimum 20 × 20 (`design/macos.md` → rule 20).
- **Dialog buttons:** default (Return) button trailing, Cancel just before it, titled "Cancel". A destructive button the person did not deliberately choose is never the default and uses the destructive style. A destructive action they chose (Empty Trash) keeps its confirming button as default, unstyled. An alert has up to three buttons.
- **Destructive:** a sheet or alert naming the object, or an undoable action with a named Undo in the Edit menu.
- **Undo:** Edit › Undo with ⌘Z for every reversible action, named ("Undo Delete Note"). Documents autosave.
- **Settings apply model:** the Settings window applies instantly. No OK or Apply.
- **Shortcuts:** standard menu-bar shortcuts; every toolbar action also in a menu with its shortcut. A sovereign Mac app without them fails `UX-S11`.
- **Feedback:** inline status, progress in the window or toolbar, notifications for long background work.

## Tells

Add to Avoid when not chosen: iOS-sized controls everywhere · bottom tab bar in a window · hamburger menu · commands with no menu item or shortcut · custom traffic lights or title bar breaking full screen and tiling · hard-coded window radii · floating sidebar card on 27 · bezelled or circled toolbar icons · single-window app that should be document-based · web-style modal overlays instead of sheets · centered titles with no toolbar.
