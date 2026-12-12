# iOS / iPadOS profile

Verified as of: 2026-12-11 · Current: iOS 27 / iPadOS 27 (shipped 2026-09-14), Liquid Glass. App Store minimum from April 2027: built with the iOS 27 / iPadOS 27 SDK.
Official sources: https://developer.apple.com/design/human-interface-guidelines/ · https://developer.apple.com/videos/play/wwdc2026/269/ (What's new in SwiftUI) · https://developer.apple.com/videos/play/wwdc2025/356/ (design system) · https://developer.apple.com/videos/play/wwdc2025/284/ (UIKit)

Facts marked *(press)* come from secondary reporting, not Apple prose; re-verify before encoding numbers.

## Default and when to deviate

Default: standard SwiftUI/UIKit navigation, bars, and controls, so the system supplies Liquid Glass, the user's transparency slider, and accessibility adaptations for free. Brand lives in accent color, content, illustration, and voice.

Deviate when the app is content-led (media, games, immersive brand) and the user wants a custom shell. Cost to state: custom bars lose automatic glass, slider response, minimize-on-scroll, and accessibility adaptation, and must re-implement all four.

## What changed recently

- **iOS 26 (2025):** Liquid Glass — a material for the *functional layer* (controls and navigation floating above content) that refracts content behind it and morphs between states. Content stays on standard materials. 26.1 added a Clear / Tinted choice.
- **iOS 27 (2026):** the choice became a slider (Settings › Appearance › Liquid Glass, "ultraclear" to fully tinted); standard glass follows it automatically. The `UIDesignRequiresCompatibility` opt-out is ignored when building with the 27 SDK — there is no way back to pre-glass chrome. iPhone apps can be resized, so layout by size class, never by device idiom. iPad apps get a distinct inactive appearance (`appearsActive` lets custom chrome dim with it). New `prominent` tab role; toolbar `visibilityPriority`, `ToolbarOverflowMenu`, `topBarPinnedTrailing`; `toolbarMinimizeBehavior(.onScrollDown)` for navigation bars. App icons are sharper.
- *(press)* 27 glass diffuses busy content more, adds a darkened edge and brighter highlights, and dark-mode glass is lighter. Do not encode "high-contrast glass mode" or `glassEffect` signature changes seen on blogs — unverified.

## Tokens

- **Type:** SF Pro (optical sizes automatic), SF Mono, New York. Always use text styles. Defaults at the "Large" content size (pt): Large Title 34 · Title 1 28 · Title 2 22 · Title 3 20 · Headline 17 semibold · Body 17 · Callout 16 · Subheadline 15 · Footnote 13 · Caption 1 12 · Caption 2 11.
- **Color:** semantic system colors (`label`, `secondaryLabel`, `systemBackground`, `secondarySystemBackground`, `tint`) so light, dark, and Increase Contrast resolve automatically. Brand accent goes in the app tint.
- **Shape:** three shape kinds — fixed, capsule, concentric (radius = parent radius minus padding). Use concentric with a fallback radius for anything that might stand alone (`.rect(corner: .containerConcentric)`, `cornerConfiguration`). Don't hard-code radii that should nest.
- **Spacing:** system margins and layout guides; 8 pt rhythm for custom spacing.
- **Targets:** 44 × 44 pt minimum.
- **Motion:** inherit system transitions (push with swipe-back, sheets, zoom via `navigationTransition(.zoom)`); tune with system springs (`.smooth` default, `.snappy`, `.bouncy` for moments only); morphing via `glassEffectID`; everything respects Reduce Motion. Full map: `motion.md` → iOS.

## Structure and navigation

- **iPhone (compact):** floating tab bar (≤ 5 tabs, can minimize on scroll), navigation stack with swipe-back, search as a dedicated tab (`Tab(role: .search)`) or in the toolbar, sheets that start inset and grow more opaque, `bottomAccessory` / `UITabAccessory` for a persistent mini-player-style element.
- **iPad (regular):** `TabView` with `.sidebarAdaptable` (sidebar on regular, tab bar on compact), `NavigationSplitView`, inspectors, menu bar commands (27 shows a minimal icon set; `labelStyle(.titleAndIcon)` keeps an icon), pointer and keyboard support.
- Content extends under bars; use `backgroundExtensionEffect()` for imagery under sidebars and inspectors. Respect safe areas and the home indicator.

## Signature components

Glass toolbars with grouped buttons (`ToolbarSpacer` to split groups), `.buttonStyle(.glass)` / `.glassProminent`, segmented controls, menus and context menus, swipe actions, list styles (inset grouped), sheets with detents and grabber, alerts and confirmation dialogs, pull-to-refresh, search with scopes and suggestions, Live Activities / widgets where relevant.

## Accessibility settings to honor

Dynamic Type through accessibility sizes, Reduce Transparency (glass goes frosted/opaque), Increase Contrast (borders, stronger contrast), Reduce Motion (morphing toned down), Bold Text, Button Shapes, VoiceOver, Voice Control, Full Keyboard Access. On 27, users with Reduce Transparency or Increase Contrast on must turn them off before the slider applies — test all four states (slider fully clear, fully tinted, Reduce Transparency, Increase Contrast). Check `glassProminent` label contrast against warm accents (yellow/orange) — weak on 26.

## App icons

Layered icon from Icon Composer, rendered by the system in Default, Dark, Clear, and Tinted. Supply foreground layers on a transparent canvas; never bake in shadows, gloss, or the rounded-rect mask.

## Implementation

- **SwiftUI:** `glassEffect(_:in:)` (default `.regular` in a capsule; `.clear`, `.identity`, `.tint()`, `.interactive()`), `GlassEffectContainer(spacing:)` — glass cannot sample glass, so group neighbours — `glassEffectID`, `.tabBarMinimizeBehavior(.onScrollDown)`.
- **UIKit:** `UIGlassEffect` / `UIGlassContainerEffect` in `UIVisualEffectView`, `cornerConfiguration`, `tabBarMinimizeBehavior`, `bottomAccessory`.
- **React Native / .NET MAUI:** native system bars get glass automatically; custom JS/XAML-drawn chrome does not.
- **Flutter / Compose Multiplatform / web:** imitation only — see `cross-platform.md`.

## Verification tools

XCUITest `XCUIApplication().performAccessibilityAudit()`, Xcode Accessibility Inspector, swift-snapshot-testing across Dynamic Type sizes × light/dark × the four glass states, VoiceOver pass on device.

## UX conventions

Defaults to verify, not constants: refresh them with this profile's `Verified as of` date. Rule IDs are in `ux-principles.md`.

- **Wayfinding:** navigation bar title (large title at the top level), a back button showing the parent's title, the tab bar for top-level sections (sidebar-adaptable on iPad). App identity is implicit, so the trunk test drops "which product".
- **Signifiers:** no hover; system button styles and glass controls with checked label contrast; honor Button Shapes.
- **Dialog buttons:** alerts and confirmation dialogs place buttons by role (`.cancel`, `.destructive`); never hand-order them. A destructive choice from a control uses a confirmation dialog (action sheet) with Cancel present.
- **Destructive:** the `.destructive` role, Cancel always available; swipe-to-delete either asks or offers undo for anything costly.
- **Undo and recovery:** an in-app Undo (button or banner) for deletes and edits; shake-to-undo through `UndoManager` exists but is not discoverable, so it is never the only path.
- **Settings apply model:** changes apply immediately; no Save button.
- **Shortcuts:** keyboard commands on iPad for productivity apps (`.keyboardShortcut`); every gesture has a visible alternative.
- **Feedback:** `sensoryFeedback` haptics for confirmations and selection; system transitions.

## Platform tells (add to Avoid when not chosen)

Custom opaque tab bars · hamburger menu on iPhone · glass on list rows, cards, or content · glass stacked on glass · hand-rolled `.ultraThinMaterial` toolbars faking glass · hard-coded 17 pt fonts instead of text styles · Android-style centered top bar plus left drawer · FAB · ignoring the home-indicator safe area · custom back buttons that break swipe-back · baked-in icon gloss or mask · layout keyed on "iPhone vs iPad" instead of size class.
