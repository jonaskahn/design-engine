# iOS / iPadOS

Verified as of: 2026-12-15. Current: iOS 27.2.1 / iPadOS 27 (27 shipped 2026-09-14), Liquid Glass. App Store minimum since 2026-04-28: built with Xcode 26 or later and the iOS 26 / iPadOS 26 SDK. Apple has published no later date: check https://developer.apple.com/news/upcoming-requirements/ before naming one.
Sources: https://developer.apple.com/design/human-interface-guidelines/ · https://developer.apple.com/videos/play/wwdc2026/269/ · https://developer.apple.com/videos/play/wwdc2025/356/ · https://developer.apple.com/videos/play/wwdc2025/284/ · https://developer.apple.com/videos/play/wwdc2026/278/ · https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27-release-notes · https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications

Facts marked *(press)* come from secondary reporting. Re-verify before encoding numbers.

Sizes, radii, type and frames: `design/ios.md`.

## Default

Standard SwiftUI/UIKit navigation, bars and controls: the system supplies Liquid Glass, the transparency slider and accessibility adaptations for free. Brand lives in accent, content, illustration and voice.

Deviate when the app is content-led (media, games, immersive brand) and the user wants a custom shell. Cost: custom bars lose automatic glass, slider response, minimize-on-scroll and accessibility adaptation, and must re-implement all four.

## Recent changes

- **iOS 26 (2025):** Liquid Glass, a material for the *functional layer* (controls and navigation floating above content) that refracts content behind it and morphs between states. Content stays on standard materials. 26.1 added a Clear / Tinted choice `[knowledge]`: not found on official pages.
- **iOS 27 (2026):** the choice became a slider (Settings › Appearance › Liquid Glass, "ultraclear" to fully tinted); standard glass follows it. `UIDesignRequiresCompatibility` is ignored with the 27 SDK `[knowledge]`: not found in the 27 release notes. iPhone apps can be resized: layout by size class, never by device idiom. iPad apps get a distinct inactive appearance (`appearsActive` lets custom chrome dim). On iPhone the bottom tab bar shows at every size by default; iPhone apps can opt into a sidebar; the `prominent` tab stays visible when the tab bar collapses (WWDC26 278). `visibilityPriority` on `ToolbarContent`, `ToolbarOverflowMenu`, `topBarPinnedTrailing`; `toolbarMinimizationBehavior(_:for:)` replaces `toolbarMinimizeBehavior`, UIKit `UINavigationItem.navigationBarMinimization` replaces `barMinimizeBehavior`. `TabsPickerStyle` for a segmented picker that switches views. `controlSize`, `buttonSizing` and `ButtonBorderShape` reset to defaults inside sheets and popovers. Sharper app icons.
- **iPhone Duo (2026-10):** the first folding iPhone, outer and inner display. Bars, status bar and Dynamic Island move to the trailing side; camera and fold are reserved regions; iPhone gets Split View. Duo screenshots are required from April 2027 for apps built with the iOS 27.1 SDK or later (App Store Connect). Rules and frame: `design/ios.md` → Frame.
- *(press)* 27 glass diffuses busy content more, adds a darkened edge and brighter highlights, dark-mode glass is lighter. Don't encode a "high-contrast glass mode" or `glassEffect` signature changes from blogs: unverified.

## Tokens

- **Type:** SF Pro, SF Mono, New York. Always text styles, never fixed point sizes.
- **Color:** semantic system colors (`label`, `secondaryLabel`, `systemBackground`, `secondarySystemBackground`, `tint`) so light, dark and Increase Contrast resolve automatically. Brand accent in the app tint.
- **Shape:** fixed, capsule, concentric (radius = parent radius minus padding). Concentric with a fallback radius for anything that may stand alone (`.rect(corner: .containerConcentric)`, `cornerConfiguration`). Never hard-code radii that should nest.
- **Spacing:** system margins and layout guides.
- **Drawing controls:** padding follows the control, not the frame: a label is centered on both axes; an icon and its label share one baseline. Text in a control never runs past its edges: long labels wrap to a second line in list rows and alerts, and truncate with an ellipsis in bars and buttons (`components.md` → Fit).

## Structure

- **iPhone (compact):** floating tab bar (five or fewer is a heuristic, the HIG default for customizable tabs; avoid the More tab; can minimize on scroll), navigation stack with swipe-back, search as a dedicated tab (`Tab(role: .search)`), in the toolbar (bottom when there is room) or inline, sheets that start inset and grow more opaque, `tabViewBottomAccessory` (UIKit `bottomAccessory` / `UITabAccessory`) for a persistent mini-player-style element.
- **iPad (regular):** `TabView` with `.sidebarAdaptable`, `NavigationSplitView`, inspectors, menu bar commands (27 shows a minimal icon set; `labelStyle(.titleAndIcon)` keeps one), pointer and keyboard support.
- **iPhone Duo:** compact on the outer display, regular on the inner; bars on the trailing side; arrangement views (split or overlay) for two panes; Split View puts each app's controls on its outer edge.
- Content extends under bars; `backgroundExtensionEffect()` for imagery under sidebars and inspectors. Respect safe areas and the home indicator.

**Signature components:** glass toolbars with grouped buttons (`ToolbarSpacer` splits groups), `.buttonStyle(.glass)` / `.glassProminent`, segmented controls, menus and context menus, swipe actions, inset grouped lists, sheets with detents and grabber, alerts and confirmation dialogs, pull-to-refresh, search with scopes and suggestions, Live Activities and widgets where relevant.

## Accessibility settings

Dynamic Type through accessibility sizes, Reduce Transparency (glass goes frosted or opaque), Increase Contrast, Reduce Motion (morphing toned down), Bold Text, Button Shapes, VoiceOver, Voice Control, Full Keyboard Access. On 27, Reduce Transparency or Increase Contrast may need to be off before the slider applies `[knowledge]`, not found on official pages: test all four states (slider fully clear, fully tinted, Reduce Transparency, Increase Contrast). Check white labels on accent fills and accent-colored text: default Blue on white is 3.52:1, Orange 2.31:1 (computed, `design/ios.md` → Color). Previews use the increased-contrast value or a darker shade, noted in Build Notes.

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

SF Symbols 27 (27.3 beta as of 2026-12-14). Check the current version at https://developer.apple.com/sf-symbols/ before naming it. Follow the text weight and style (`.font`, `.imageScale`). Rendering modes: monochrome, hierarchical, palette, multicolor, optional gradient; Variable Color and Variable Draw for levels. Selected: the `.fill` variant. Motion: `symbolEffect` (bounce on tap, replace for a state change, draw on and off for appear). Mirroring: follow the localized symbol variants. Custom glyphs from the SF Symbols custom symbol template.

License: Apple Design Resources License §2A allows mockups of UIs for software that runs only on Apple OSes; §2B forbids website content and embedding in software. The HIG bans symbols in app icons, logos or any trademarked use. So SF Symbols appear only in local, design-only mockups of Apple-platform apps, never on a public web page, in a web build, or on Android or Windows. Anywhere else a design-only preview of an iOS screen follows `_shared/icons.md` → Previews with the stand-in named in `design/ios.md` → Icons and fonts in previews, labelled as a stand-in, never Material Symbols drawn as if they were the iOS set. The SF Symbols app's own license was not read: treat its terms as `[knowledge]`.

## App icons

Layered icon from Icon Composer, rendered in Default, Dark, Clear and Tinted. Foreground layers on a transparent canvas. Never bake in shadows, gloss or the rounded-rect mask.

## Implementation

- **SwiftUI:** `glassEffect(_:in:)` (default `.regular` in a capsule; `.clear`, `.identity`, `.tint()`, `.interactive()`), `GlassEffectContainer(spacing:)` (glass can't sample glass: group neighbors), `glassEffectID`, `.tabBarMinimizeBehavior(.onScrollDown)`, `.toolbarMinimizationBehavior(.onScrollDown, for: .navigationBar)`, `.tabViewBottomAccessory`.
- **UIKit:** `UIGlassEffect` / `UIGlassContainerEffect` in `UIVisualEffectView`, `cornerConfiguration`, `tabBarMinimizeBehavior`, `UINavigationItem.navigationBarMinimization`, `bottomAccessory`.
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

Add to Avoid when not chosen: custom opaque tab bars · hamburger menu on iPhone · glass on list rows, cards or content · glass on glass · hand-rolled `.ultraThinMaterial` toolbars faking glass · hard-coded 17 pt fonts instead of text styles · Android-style centered top bar plus left drawer · FAB · ignoring the home-indicator safe area · custom back buttons that break swipe-back · baked-in icon gloss or mask · layout keyed on "iPhone vs iPad" instead of size class · Material chips, outlined text fields or Material Symbols on an iOS screen · Android status bar glyphs or punch-hole on an iPhone frame · a device frame drawn from remembered numbers · controls under 44 pt with no larger hit area · labels clipped or spilling out of buttons.
