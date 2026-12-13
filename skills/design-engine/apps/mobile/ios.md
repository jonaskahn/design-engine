# iOS / iPadOS

Verified as of: 2026-12-11. Current: iOS 27 / iPadOS 27 (shipped 2026-09-14), Liquid Glass. App Store minimum from April 2027: built with the iOS 27 / iPadOS 27 SDK.
Sources: https://developer.apple.com/design/human-interface-guidelines/ · https://developer.apple.com/videos/play/wwdc2026/269/ · https://developer.apple.com/videos/play/wwdc2025/356/ · https://developer.apple.com/videos/play/wwdc2025/284/

Facts marked *(press)* come from secondary reporting. Re-verify before encoding numbers.

## Default

Standard SwiftUI/UIKit navigation, bars and controls: the system supplies Liquid Glass, the transparency slider and accessibility adaptations for free. Brand lives in accent, content, illustration and voice.

Deviate when the app is content-led (media, games, immersive brand) and the user wants a custom shell. Cost: custom bars lose automatic glass, slider response, minimize-on-scroll and accessibility adaptation, and must re-implement all four.

## Recent changes

- **iOS 26 (2025):** Liquid Glass, a material for the *functional layer* (controls and navigation floating above content) that refracts content behind it and morphs between states. Content stays on standard materials. 26.1 added a Clear / Tinted choice.
- **iOS 27 (2026):** the choice became a slider (Settings › Appearance › Liquid Glass, "ultraclear" to fully tinted); standard glass follows it. `UIDesignRequiresCompatibility` is ignored with the 27 SDK: no way back to pre-glass chrome. iPhone apps can be resized: layout by size class, never by device idiom. iPad apps get a distinct inactive appearance (`appearsActive` lets custom chrome dim). New `prominent` tab role; toolbar `visibilityPriority`, `ToolbarOverflowMenu`, `topBarPinnedTrailing`; `toolbarMinimizeBehavior(.onScrollDown)` for navigation bars. Sharper app icons.
- *(press)* 27 glass diffuses busy content more, adds a darkened edge and brighter highlights, dark-mode glass is lighter. Don't encode a "high-contrast glass mode" or `glassEffect` signature changes from blogs: unverified.

## Tokens

- **Type:** SF Pro (optical sizes automatic), SF Mono, New York. Always text styles. At "Large" content size (pt): Large Title 34 · Title 1 28 · Title 2 22 · Title 3 20 · Headline 17 semibold · Body 17 · Callout 16 · Subheadline 15 · Footnote 13 · Caption 1 12 · Caption 2 11.
- **Color:** semantic system colors (`label`, `secondaryLabel`, `systemBackground`, `secondarySystemBackground`, `tint`) so light, dark and Increase Contrast resolve automatically. Brand accent in the app tint.
- **Shape:** fixed, capsule, concentric (radius = parent radius minus padding). Concentric with a fallback radius for anything that may stand alone (`.rect(corner: .containerConcentric)`, `cornerConfiguration`). Never hard-code radii that should nest.
- **Spacing:** system margins and layout guides; 8 pt rhythm for custom spacing.
- **Targets:** 44 × 44 pt minimum.

## Structure

- **iPhone (compact):** floating tab bar (≤ 5 tabs, can minimize on scroll), navigation stack with swipe-back, search as a dedicated tab (`Tab(role: .search)`) or in the toolbar, sheets that start inset and grow more opaque, `bottomAccessory` / `UITabAccessory` for a persistent mini-player-style element.
- **iPad (regular):** `TabView` with `.sidebarAdaptable`, `NavigationSplitView`, inspectors, menu bar commands (27 shows a minimal icon set; `labelStyle(.titleAndIcon)` keeps one), pointer and keyboard support.
- Content extends under bars; `backgroundExtensionEffect()` for imagery under sidebars and inspectors. Respect safe areas and the home indicator.

**Signature components:** glass toolbars with grouped buttons (`ToolbarSpacer` splits groups), `.buttonStyle(.glass)` / `.glassProminent`, segmented controls, menus and context menus, swipe actions, inset grouped lists, sheets with detents and grabber, alerts and confirmation dialogs, pull-to-refresh, search with scopes and suggestions, Live Activities and widgets where relevant.

## Accessibility settings

Dynamic Type through accessibility sizes, Reduce Transparency (glass goes frosted or opaque), Increase Contrast, Reduce Motion (morphing toned down), Bold Text, Button Shapes, VoiceOver, Voice Control, Full Keyboard Access. On 27, Reduce Transparency or Increase Contrast must be off before the slider applies: test all four states (slider fully clear, fully tinted, Reduce Transparency, Increase Contrast). Check `glassProminent` label contrast on warm accents (yellow, orange): weak on 26.

## Motion

Inherit `NavigationStack` push and swipe-back, sheets with detents, tab bar minimize on scroll, Liquid Glass morphing (`glassEffectID` inside a `GlassEffectContainer`), context-menu previews, SF Symbols `symbolEffect`, `sensoryFeedback` haptics paired with state changes.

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
| content arrival | `.redacted` placeholder → content |
| gesture | system gestures; `Spring` with initial velocity |
| feedback | button styles, `sensoryFeedback`, `symbolEffect` |
| value change | `contentTransition(.numericText())` |

- Tune with SwiftUI springs: `.smooth` (no bounce, UI default), `.snappy` (small bounce, quick controls), `.bouncy` (level-3 moments only), or `Spring(duration:bounce:)`. `withAnimation` without an argument is a spring since iOS 17. UIKit: the spring form of `UIView.animate(…bounce:)`.
- Switch: `@Environment(\.accessibilityReduceMotion)`, `UIAccessibility.isReduceMotionEnabled`, `prefersCrossFadeTransitions`.
- Test: Simulator › Debug › Slow Animations, and Reduce Motion on. The zoom transition has open interactive swipe-back glitches on iOS 26 (Apple forums, FB21078443): test the back gesture on a device.

## Icons

SF Symbols 8. Follow the text weight and style (`.font`, `.imageScale`). Rendering modes: monochrome, hierarchical, palette, multicolor; variable values for levels. Selected: the `.fill` variant. Motion: `symbolEffect` (bounce on tap, replace for a state change, draw on and off for appear). Mirroring: follow the localized symbol variants. Custom glyphs from the SF Symbols custom symbol template. Licensed for Apple platforms only: never on the web, Android or Windows.

## App icons

Layered icon from Icon Composer, rendered in Default, Dark, Clear and Tinted. Foreground layers on a transparent canvas. Never bake in shadows, gloss or the rounded-rect mask.

## Implementation

- **SwiftUI:** `glassEffect(_:in:)` (default `.regular` in a capsule; `.clear`, `.identity`, `.tint()`, `.interactive()`), `GlassEffectContainer(spacing:)` (glass can't sample glass: group neighbors), `glassEffectID`, `.tabBarMinimizeBehavior(.onScrollDown)`.
- **UIKit:** `UIGlassEffect` / `UIGlassContainerEffect` in `UIVisualEffectView`, `cornerConfiguration`, `tabBarMinimizeBehavior`, `bottomAccessory`.
- **React Native / .NET MAUI:** native system bars get glass automatically; custom JS or XAML chrome doesn't.
- **Flutter / Compose Multiplatform / web:** imitation only (`_shared/multi-target.md`).

## Verification tools

XCUITest `XCUIApplication().performAccessibilityAudit()`, Xcode Accessibility Inspector, swift-snapshot-testing across Dynamic Type sizes × light/dark × the four glass states, VoiceOver pass on device.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** navigation bar title (large at the top level), back button showing the parent's title, tab bar for top-level sections (sidebar-adaptable on iPad). App identity is implicit: the trunk test drops "which product".
- **Signifiers:** no hover; system button styles and glass controls with checked label contrast; honor Button Shapes.
- **Dialog buttons:** alerts and confirmation dialogs place buttons by role (`.cancel`, `.destructive`). Never hand-order them. A destructive choice from a control uses a confirmation dialog with Cancel present.
- **Destructive:** `.destructive` role, Cancel always available. Swipe-to-delete asks or offers undo for anything costly.
- **Undo:** an in-app Undo (button or banner) for deletes and edits. Shake-to-undo (`UndoManager`) is never the only path.
- **Settings apply model:** changes apply immediately. No Save button.
- **Shortcuts:** keyboard commands on iPad for productivity apps (`.keyboardShortcut`). Every gesture has a visible alternative.
- **Feedback:** `sensoryFeedback` for confirmations and selection; system transitions.

## Tells

Add to Avoid when not chosen: custom opaque tab bars · hamburger menu on iPhone · glass on list rows, cards or content · glass on glass · hand-rolled `.ultraThinMaterial` toolbars faking glass · hard-coded 17 pt fonts instead of text styles · Android-style centered top bar plus left drawer · FAB · ignoring the home-indicator safe area · custom back buttons that break swipe-back · baked-in icon gloss or mask · layout keyed on "iPhone vs iPad" instead of size class.
