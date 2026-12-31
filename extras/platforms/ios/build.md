# iOS and iPadOS — native build

APIs and test tools for a SwiftUI or UIKit build. Load only when a native build is asked. Rules, metrics and status marks: `platforms/ios/look.md`.

**Newest code:** Apple ships agent skills with Xcode 27, for example for SwiftUI. One is installed here: let it write the code from this design, and keep the design's decisions. None: say once that it exists. Never set one up yourself.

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

- **SwiftUI:** `glassEffect(_:in:)` (default `.regular` in a capsule; `.clear`, `.identity`, `.tint()`, `.interactive()`), `GlassEffectContainer(spacing:)` (glass can't sample glass: group neighbors), `glassEffectID`.
- **UIKit:** `UIGlassEffect` / `UIGlassContainerEffect` in `UIVisualEffectView`, `cornerConfiguration`.
- **React Native / .NET MAUI:** native system bars get glass automatically; custom JS or XAML chrome doesn't. React Native: Expo UI draws SwiftUI controls (stable since SDK 56).
- **Flutter / Compose Multiplatform / web:** imitation only (`platforms/multi-target.md`). Flutter: import `cupertino_ui`; `flutter/cupertino.dart` is deprecated since 3.50.

## Verification tools

XCUITest `XCUIApplication().performAccessibilityAudit()`, Xcode Accessibility Inspector, swift-snapshot-testing across Dynamic Type sizes × light/dark × the four glass states, VoiceOver pass on device. Commands, settings matrix and tree dumps: `extras/checks/capture-native.md`.

## Toolbar and minimize APIs

- Toolbar: `visibilityPriority(.high)` on `ToolbarContent` (27), `ToolbarOverflowMenu` (27), `.topBarPinnedTrailing` (27).
- Minimize on scroll: `tabBarMinimizeBehavior(.onScrollDown)`; `toolbarMinimizationBehavior(.onScrollDown, for: .navigationBar)` (27, replaces `toolbarMinimizeBehavior`); UIKit `UINavigationItem.navigationBarMinimization` (27, replaces `barMinimizeBehavior`).
- Persistent mini player: SwiftUI `tabViewBottomAccessory(content:)`; UIKit `UITabBarController.bottomAccessory` with `UITabAccessory`.
