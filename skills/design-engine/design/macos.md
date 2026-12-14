# macOS — default look

Verified as of 2026-12-14 · macOS 27 Golden Gate (27.0 build 26A428, 2026-09-14; latest 27.2.1 build 26B131, 2026-11-09) · SF Symbols 27 (27.3 beta) · macOS 27 UI Kit (Figma, Sketch) · next check 2027-03

Apple publishes no point heights or radii for macOS controls, windows or sidebars, and says to avoid hard-coding control heights. Every size and radius here is ◌ or "look up". Rules, shapes and the type ramp are ✓.

## Sources
- HIG Typography: https://developer.apple.com/design/human-interface-guidelines/typography.md
- HIG Color: https://developer.apple.com/design/human-interface-guidelines/color.md
- HIG Materials: https://developer.apple.com/design/human-interface-guidelines/materials.md
- HIG Windows: https://developer.apple.com/design/human-interface-guidelines/windows.md
- HIG Toolbars: https://developer.apple.com/design/human-interface-guidelines/toolbars.md
- HIG Sidebars: https://developer.apple.com/design/human-interface-guidelines/sidebars.md
- HIG Menus, Buttons, Toggles: https://developer.apple.com/design/human-interface-guidelines/menus.md · https://developer.apple.com/design/human-interface-guidelines/buttons.md · https://developer.apple.com/design/human-interface-guidelines/toggles.md
- HIG SF Symbols, SF Symbols app: https://developer.apple.com/design/human-interface-guidelines/sf-symbols.md · https://developer.apple.com/sf-symbols/
- macOS 27 release notes: https://developer.apple.com/documentation/macos-release-notes/macos-27-release-notes.md
- WWDC25 310 (Tahoe AppKit), WWDC26 289 (27 AppKit), WWDC26 269 (27 SwiftUI): https://developer.apple.com/videos/play/wwdc2025/310/ · https://developer.apple.com/videos/play/wwdc2026/289/ · https://developer.apple.com/videos/play/wwdc2026/269/
- Apple Design Resources, license: https://developer.apple.com/design/resources/ · https://developer.apple.com/support/downloads/terms/apple-design-resources/Apple-Design-Resources-License-20230621-English.pdf

## When this is the default
`settings.look: native` on a macOS target: SwiftUI, AppKit and Mac Catalyst apps, and the window chrome of Electron or Tauri apps (their content follows the web profile). It covers macOS 27 with Liquid Glass. It does not cover iPad apps run on the Mac (use `design/ios.md`) or a custom canvas shell the user chose.

## Default rules
1. Draw one standard window: traffic lights top-leading, colored only in the key window, gray in main-not-key and inactive windows.
2. Integrate the toolbar with the title bar. Title the window in under 15 characters and never with the app name.
3. Never cite a window, sidebar or control radius as Apple's. Make inner corners concentric with their container.
4. Use an edge-to-edge glass sidebar on the leading side, not a floating card. Content flows behind it.
5. Tint sidebar SF Symbols with the accent color; a fixed color only for an item where the color means something. Selected row text is semibold.
6. Keep sidebars to two levels with short group labels. Offer View › Show/Hide Sidebar.
7. Put per-object properties in a trailing edge-to-edge inspector with compact control metrics.
8. Limit the toolbar to about three groups of bezel-less outline symbols, no enclosing circles. Text labels only where no symbol fits.
9. Allow at most one `.prominent` tinted toolbar action, on the trailing edge. No custom toolbar backgrounds or tints.
10. Mirror every toolbar action in the menu bar with its standard shortcut. Menu items in title case, no articles, "…" when the item needs more input.
11. Show menu icons only on key items, all or none per group. Menus are text-only by default in 27.
12. Set type in SF Pro on the macOS ramp below. Body 13 pt, never below 10 pt. No Dynamic Type on macOS.
13. Color with dynamic `NSColor` roles. Give every custom color light, dark and increased-contrast values.
14. Mini, small and medium push buttons are rounded rectangles; large and extra large are capsules.
15. The default button is trailing and accent-filled, Cancel before it. A destructive button is never the default. A button that opens a window ends in "…".
16. Checkboxes for settings and hierarchies; a switch only for an emphasized group setting; mini switches in grouped-form rows; radio buttons for 2 to 5 exclusive options. None of them in toolbars or status bars.
17. Liquid Glass stays in the functional layer (toolbar, sidebar, inspector, popovers, menus, alerts). Content uses standard materials. Clear glass only over media, with a 35% dark dim over bright content.
18. In-window tab navigation is a segmented control with the `tabs` role. Never a bottom tab bar or a hamburger menu.
19. A bottom bar, if any, holds only non-critical status text.
20. Keep a 44×44 pt hit region on every control, even where the drawn control is smaller.

## Foundations

**Type** ✓ HIG Typography. SF Pro; SF Mono for code; New York only in Mac Catalyst. Default 13 pt, minimum 10 pt.

| style | weight | size pt | line pt | emphasized |
|---|---|---|---|---|
| Large Title | Regular | 26 | 32 | Bold |
| Title 1 | Regular | 22 | 26 | Bold |
| Title 2 | Regular | 17 | 22 | Bold |
| Title 3 | Regular | 15 | 20 | Semibold |
| Headline | Bold | 13 | 16 | Heavy |
| Body | Regular | 13 | 16 | Semibold |
| Callout | Regular | 12 | 15 | Semibold |
| Subheadline | Regular | 11 | 14 | Semibold |
| Footnote | Regular | 10 | 13 | Semibold |
| Caption 1 | Regular | 10 | 13 | Medium |
| Caption 2 | Medium | 10 | 13 | Semibold |

Tracking (1/1000 em) ✓: 10 pt +12 · 11 pt +6 · 12 pt 0 · 13 pt −6 · 15 pt −16 · 17 pt −26 · 22 pt −12 · 26 pt +8. CSS for 13 pt: `letter-spacing: -0.08px`. Control text uses the `NSFont` variants (control content, label, menu, menu bar, message, palette, title bar).

**Spacing** No macOS grid published. Image button: about 10 px from image to edge ✓ HIG Buttons. Radio buttons in a row share the width of the longest label ✓ HIG Toggles. An 8 pt rhythm and 20 pt window margins are ◌.

**Radius** None published ✓. Concentric with the container (`cornerConfiguration`, `.containerConcentric(minimum)`) ✓ WWDC26 289. Tahoe: toolbar windows rounder than titlebar-only windows ✓ WWDC25 310. 27: one shared radius, less rounded than Tahoe *(secondary, MacRumors)*. Window radius figures in the press: not used.

**Color** ✓ HIG Color. Roles: `labelColor`, `secondaryLabelColor`, `tertiaryLabelColor`, `quaternaryLabelColor`, `textColor`, `placeholderTextColor`, `linkColor`, `windowBackgroundColor`, `controlBackgroundColor`, `textBackgroundColor`, `underPageBackgroundColor`, `alternatingContentBackgroundColors`, `controlColor`, `controlTextColor`, `disabledControlTextColor`, `controlAccentColor`, `selectedContentBackgroundColor`, `unemphasizedSelectedContentBackgroundColor`, `separatorColor`, `gridColor`, `keyboardFocusIndicatorColor`. The app accent applies only when the user's accent setting is multicolor. No macOS gray ramp is published.

System colors for previews only, never hard-coded in a build (RGB) ✓ HIG Color:

| color | light | dark | IC light | IC dark |
|---|---|---|---|---|
| blue | 0,136,255 | 0,145,255 | 30,110,244 | 92,184,255 |
| red | 255,56,60 | 255,66,69 | 233,21,45 | 255,97,101 |
| green | 52,199,89 | 48,209,88 | 0,137,50 | 74,217,104 |
| orange | 255,141,40 | 255,146,48 | look up | look up |
| yellow | 255,204,0 | 255,214,0 | look up | look up |
| purple | 203,48,224 | 219,52,242 | look up | look up |
| pink | 255,45,85 | 255,55,95 | look up | look up |
| indigo | 97,85,245 | 109,124,255 | look up | look up |
| teal | 0,195,208 | 0,210,224 | look up | look up |
| mint | 0,200,179 | 0,218,195 | look up | look up |
| cyan | 0,192,232 | 60,211,254 | look up | look up |
| brown | 172,127,94 | 183,138,102 | look up | look up |

**Materials** ✓ HIG Materials. Liquid Glass (functional layer) above the content layer (standard materials, `NSVisualEffectView`, vibrancy). Variants: regular (default; sidebars, alerts, popovers, text-heavy) and clear (media only). Glass has no color of its own: tint only the primary action; bar labels stay monochrome. Sidebars are more opaque glass. The user's Liquid Glass slider, Reduce Transparency and Increase Contrast change it.

**Density** ✓ Control size per region; `prefersCompactControlSizeMetrics` for inspectors and popovers (WWDC25 310). Sidebar size small, medium or large follows the user's sidebar icon size in General settings (HIG Sidebars).

## Control metrics

Heights and radii: no official number exists. ◌ = approximate, measure in the macOS 27 UI Kit before a pilot is confirmed. Native builds use the system controls and skip this table.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Push button mini / small / medium | ◌ pre-26 mini 14–16, small 17–19, regular 20–22 pt; 26+ slightly taller: look up | look up | rounded rectangle, value look up | symbol at text size | 44×44 pt ✓ | shape ✓ WWDC25 310 · target ✓ HIG Buttons |
| Push button large / extra large | look up | look up | capsule ✓ | symbol at text size | 44×44 pt ✓ | ✓ shape · WWDC25 310 |
| Default / destructive button | as push | as push | as push | none | 44×44 pt ✓ | ✓ rules · HIG Buttons |
| Image button | look up | ~10 px image to edge ✓ | no border by default | image or symbol | 44×44 pt ✓ | ✓ HIG Buttons |
| Help button | one consistent size, look up | none | circle ✓ | "?" | 44×44 pt ✓ | ✓ shape · HIG Buttons |
| Toolbar item | look up | look up | shared glass group, concentric | outline symbol, no bezel | 44×44 pt ✓ | ✓ rules · HIG Toolbars |
| Text field / search | look up | look up | concentric in bars | look up | 44×44 pt ✓ | ✓ shape · HIG Toolbars |
| Checkbox | look up | look up | small rounded square ✓ | check, dash for mixed | 44×44 pt ✓ | ✓ shape · HIG Toggles |
| Radio button | look up | look up | circle ✓ | dot | 44×44 pt ✓ | ✓ shape · HIG Toggles |
| Switch | mini matches row buttons ✓; values look up | look up | ◌ capsule | none | 44×44 pt ✓ | rule ✓ HIG Toggles |
| Segmented control | look up | look up | own glass piece; `borderShape` can make a capsule | optional | 44×44 pt ✓ | ✓ WWDC25 310 · 27 release notes |
| Sidebar row | S / M / L per General settings; ◌ older icon sizes 16 / 20 / 24 pt | look up | selection highlight, value look up | follows row size | 44×44 pt ✓ | structure ✓ HIG Sidebars |
| Menu item | look up | look up | look up | symbol only on key items | n/a | ✓ rules · HIG Menus |

## Frame

Window chrome a preview draws (✓ HIG Windows, HIG Toolbars unless marked):
- Frame above the body: title bar plus optional toolbar, rarely a bottom bar.
- Traffic lights close, minimize, zoom at the top-leading edge. ◌ about 12 pt circles about 8 pt apart (pre-26): measure in the UI Kit.
- Toolbar order: leading = back or sidebar toggle, then title (optional document menu); center = customizable items that collapse into the system overflow menu; trailing = always-visible items, inspector toggle, search, More menu, the one prominent action.
- Scroll edge effect under a title bar with a free-floating title resolves to hard edge ✓ WWDC26 289.
- Inactive window: gray traffic lights, no vibrancy, dimmed icons and text (`appearsActive`) ✓ WWDC26 269.
- Corner radius: look up. Shadows: system-drawn, no values; stronger on the active window in 27 *(secondary)*.
- Minimum window size: not published, look up.
- Full screen, tiling and resizing are system behavior ✓ 27 release notes. Never break them with custom chrome.
- Device bezels for presentation frames: Mac product bezels in Apple Design Resources (MacBook Air M5, MacBook Pro M5, MacBook Neo, iMac) ✓.

## Icons and fonts in previews
- Set: SF Symbols 27, over 7,000 symbols, nine weights, three scales; monochrome, hierarchical, palette, multicolor ✓.
- License: symbols never in app icons, logos or trademarked use; Apple-product symbols shown but never customized ✓ HIG SF Symbols.
- Design Resources license: mockups of UI for Apple-OS software only; no website content or other distributed work ✓.
- Allowed: a local, design-only Mac mockup, after the user checks the SF Symbols app's own license text. Not allowed: published web previews, web builds, non-Apple targets.
- Stand-in: Phosphor regular or light (MIT) or Lucide (ISC), about 1.5 px stroke, labelled "stand-in for SF Symbols" ◌ closeness.
- Font stack: `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui` ◌. SF fonts have their own license: never embed or host them ✓.

## Native parts
- Navigation: `NavigationSplitView` / `NSSplitViewController` (sidebar, content, inspector).
- Commands: full menu bar (App, File, Edit, View, Window, Help) and context menus; `NSMenuItem.preferredImageVisibility` to keep an icon.
- Toolbar: `NSToolbar` / SwiftUI toolbar; `NSToolbarItemGroup.role`; `.prominent` style; badges.
- Tabs in a window: `NSSegmentedControl` with `role = .tabs`; window tabs are system.
- Temporary task: sheet attached to the window. Anchored transient: popover, `Menu`.
- Settings: a Settings window (⌘,).
- Glass: `NSGlassEffectView` (`cornerRadius`, `tintColor`), `NSGlassEffectContainerView` (`spacing`), `glassEffectID`; interactive glass for controls only.
- Extras: `NSTitlebarAccessoryViewController`, `NSBackgroundExtensionView`, `NSRefreshController`, slider `neutralValue`, `tintProminence`, `borderShape`.

## Open items
- ◌ All control heights, padding and radii: measure in the macOS 27 UI Kit.
- ◌ Traffic-light size and spacing; window corner radius (press reports 16 pt and 20 pt; neither is Apple's).
- ◌ Sidebar icon sizes and row heights per S / M / L.
- ◌ Desktop motion durations: none published.
- ◌ 8 pt grid and 20 pt window margins.
- Unconfirmed: 26.1 Clear / Tinted option; slider location in System Settings › Appearance (press only); macOS 27.3 beta (inferred from SF Symbols 27.3 beta).
- Open: SF Symbols app license text (inside the download, not read). Does it allow exported SVGs in a local HTML mockup?
- Open: what the Liquid Glass slider does to sidebar and toolbar opacity at its extremes.
- Open: HIG "What's new" lists nothing after 2025-12-16 while pages carry 2026-06-08 entries; per-page change logs win.
