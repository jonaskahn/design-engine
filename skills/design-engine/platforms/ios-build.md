# iOS and iPadOS — native build

APIs and test tools for a SwiftUI or UIKit build. Load only when a native build is asked. Rules, metrics and status marks: `platforms/ios.md`.

## App Store minimum

Since 2026-04-28: built with Xcode 26 or later and the iOS 26 / iPadOS 26 SDK. Apple has published no later date: check https://developer.apple.com/news/upcoming-requirements/ before naming one.

## Motion APIs

| relationship | API |
|---|---|
| hierarchy | `NavigationStack` push with swipe-back |
| object persists | `.navigationTransition(.zoom(sourceID:in:))` + `matchedTransitionSource` (iOS 18+); `matchedGeometryEffect` |
| peers | tab switches don't animate content |
| sequence | paged `TabView` |
| temporary task | `.sheet` (detents), `.alert` |
| anchored transient | `Menu`, `.popover` |
| in-place change | implicit SwiftUI animation; glass morph via `glassEffectID` |
| list change | `List` / `ForEach` diffing |
| content arrival | `.redacted` placeholder, then content |
| gesture | system gestures; `Spring` with initial velocity |
| feedback | button styles, `sensoryFeedback`, `symbolEffect` |
| value change | `contentTransition(.numericText())` |

- Springs: `.smooth` (no bounce, UI default), `.snappy` (small bounce, quick controls), `.bouncy` (level-3 moments only), or `Spring(duration:bounce:)`. `withAnimation` without an argument is a spring since iOS 17. UIKit: the spring form of `UIView.animate(…bounce:)`.
- Reduce Motion: `@Environment(\.accessibilityReduceMotion)`, `UIAccessibility.isReduceMotionEnabled`, `prefersCrossFadeTransitions`.
- Test: Simulator › Debug › Slow Animations, and Reduce Motion on. The zoom transition has open interactive swipe-back glitches on iOS 26 (Apple forums, FB21078443): test the back gesture on a device.

## Implementation

- **SwiftUI:** `glassEffect(_:in:)` (default `.regular` in a capsule; `.clear`, `.identity`, `.tint()`, `.interactive()`), `GlassEffectContainer(spacing:)` (glass can't sample glass: group neighbors), `glassEffectID`, `.tabBarMinimizeBehavior(.onScrollDown)`, `.toolbarMinimizationBehavior(.onScrollDown, for: .navigationBar)`, `.tabViewBottomAccessory`.
- **UIKit:** `UIGlassEffect` / `UIGlassContainerEffect` in `UIVisualEffectView`, `cornerConfiguration`, `tabBarMinimizeBehavior`, `UINavigationItem.navigationBarMinimization`, `bottomAccessory`.
- **React Native / .NET MAUI:** native system bars get glass automatically; custom JS or XAML chrome doesn't.
- **Flutter / Compose Multiplatform / web:** imitation only (`platforms/multi-target.md`).

## Verification tools

XCUITest `XCUIApplication().performAccessibilityAudit()`, Xcode Accessibility Inspector, swift-snapshot-testing across Dynamic Type sizes × light/dark × the four glass states, VoiceOver pass on device. Commands, settings matrix and tree dumps: `quality/capture-native.md`.

## Toolbar and minimize APIs

- Toolbar: `visibilityPriority(.high)` on `ToolbarContent` (27), `ToolbarOverflowMenu` (27), `.topBarPinnedTrailing` (27).
- Minimize on scroll: `tabBarMinimizeBehavior(.onScrollDown)`; `toolbarMinimizationBehavior(.onScrollDown, for: .navigationBar)` (27, replaces `toolbarMinimizeBehavior`); UIKit `UINavigationItem.navigationBarMinimization` (27, replaces `barMinimizeBehavior`).
- Persistent mini player: SwiftUI `tabViewBottomAccessory(content:)`; UIKit `UITabBarController.bottomAccessory` with `UITabAccessory`.

## SF Symbols in code

✓ Size with `.font` and `.imageScale`. Rendering modes: monochrome, hierarchical, palette, multicolor, optional gradient; Variable Color and Variable Draw for levels. Motion: `symbolEffect` (bounce on tap, replace for a state change, draw on and off for appear). Mirroring: follow the localized symbol variants. Custom glyphs from the SF Symbols custom symbol template.
