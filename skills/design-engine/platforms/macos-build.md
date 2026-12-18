# macOS — native build

APIs and test tools for a SwiftUI or AppKit build. Load only when a native build is asked. Rules, metrics and status marks: `platforms/macos.md`.

## Motion APIs

| relationship | API |
|---|---|
| hierarchy | split views swap content in place |
| object persists | `matchedGeometryEffect` |
| temporary task | sheets on the window |
| anchored transient | `Menu`, `.popover` |
| in-place change | implicit SwiftUI animation; glass morph via `glassEffectID` |
| feedback | button styles, `symbolEffect` |

- Tune with SwiftUI `.smooth`, or AppKit `NSAnimationContext.runAnimationGroup` with `allowsImplicitAnimation`. Apple publishes no durations: inherit system timing.
- Reduce Motion: `NSWorkspace.shared.accessibilityDisplayShouldReduceMotion`.
- Test: System Settings › Accessibility › Display › Reduce motion.

## Color roles

✓ HIG Color: `labelColor`, `secondaryLabelColor`, `tertiaryLabelColor`, `quaternaryLabelColor`, `textColor`, `placeholderTextColor`, `linkColor`, `windowBackgroundColor`, `controlBackgroundColor`, `textBackgroundColor`, `underPageBackgroundColor`, `alternatingContentBackgroundColors`, `controlColor`, `controlTextColor`, `disabledControlTextColor`, `controlAccentColor`, `selectedContentBackgroundColor`, `unemphasizedSelectedContentBackgroundColor`, `separatorColor`, `gridColor`, `keyboardFocusIndicatorColor`.

## Glass and extras

- Glass: `NSGlassEffectView` (`cornerRadius`, `tintColor`), `NSGlassEffectContainerView` (`spacing`), `glassEffectID`; interactive glass for controls only.
- Extras: `NSTitlebarAccessoryViewController`, `NSBackgroundExtensionView`, `NSRefreshController`, slider `neutralValue`, `tintProminence`, `borderShape`.
- Control text uses the `NSFont` variants (control content, label, menu, menu bar, message, palette, title bar, tool tips, document text, monospaced document text, system, bold system); text styles via `NSFont.preferredFont(forTextStyle:)`.

## Implementation

- **SwiftUI / AppKit:** native. Mac Catalyst gets the system treatment too.
- **Electron / Tauri:** window vibrancy plus web content: close in look, not behavior. Keep native menus and traffic lights.
- **Qt:** the Quick `macOS` style and the Widgets `macos` style draw controls natively; Switch and TabBar fall back to Fusion; structure (sidebar, toolbar, glass) is still yours to build (`platforms/qt.md`).
- **Flutter / Avalonia / Compose Desktop:** imitation. Keep native menu bar integration.

## Verification tools

Xcode Accessibility Inspector, XCUITest accessibility audit, snapshot tests at light/dark × glass states, keyboard-only pass, VoiceOver pass. Commands, settings matrix and tree dumps: `quality/capture-native.md`.
