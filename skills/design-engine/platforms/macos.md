# macOS — default look

Verified as of 2026-12-15 · macOS 27 Golden Gate (27.0, 2026-09-14; latest 27.2.1, 2026-11-09 ✓ Apple security notes; builds 26A428 and 26B131 *(secondary, Mr. Macintosh)*; 27.3 in beta ✓ release notes) · SF Symbols 27 (27.3 beta) · macOS 27 UI Kit (Figma, Sketch) · next check 2027-03

Apple publishes no point heights or radii for macOS controls, windows or sidebar rows, and says to avoid hard-coding control heights. Every control size and radius here is ◌, *(secondary)* or "look up". The few published chrome numbers (targets, menu bar, split divider, inspector, sidebar fraction), rules, shapes, colors and the type ramp are ✓.

## Sources
- HIG Typography: https://developer.apple.com/design/human-interface-guidelines/typography.md
- HIG Color: https://developer.apple.com/design/human-interface-guidelines/color.md
- HIG Materials: https://developer.apple.com/design/human-interface-guidelines/materials.md
- HIG Windows: https://developer.apple.com/design/human-interface-guidelines/windows.md
- HIG Toolbars: https://developer.apple.com/design/human-interface-guidelines/toolbars.md
- HIG Sidebars: https://developer.apple.com/design/human-interface-guidelines/sidebars.md
- HIG Menus, Buttons, Toggles: https://developer.apple.com/design/human-interface-guidelines/menus.md · https://developer.apple.com/design/human-interface-guidelines/buttons.md · https://developer.apple.com/design/human-interface-guidelines/toggles.md
- HIG Accessibility (targets 28 / 20, spacing, contrast): https://developer.apple.com/design/human-interface-guidelines/accessibility.md
- HIG The menu bar, Split views, Alerts, Segmented controls, Mac Catalyst: https://developer.apple.com/design/human-interface-guidelines/the-menu-bar.md · https://developer.apple.com/design/human-interface-guidelines/split-views.md · https://developer.apple.com/design/human-interface-guidelines/alerts.md · https://developer.apple.com/design/human-interface-guidelines/segmented-controls.md · https://developer.apple.com/design/human-interface-guidelines/mac-catalyst.md
- HIG touch input (2026-10-28): https://developer.apple.com/design/human-interface-guidelines/designing-for-macos.md · https://developer.apple.com/design/human-interface-guidelines/gestures.md · https://developer.apple.com/design/human-interface-guidelines/pointing-devices.md
- NSSplitViewItem sidebar and inspector: https://developer.apple.com/documentation/appkit/nssplitviewitem/init(sidebarwithviewcontroller:).md · https://developer.apple.com/documentation/appkit/nssplitviewitem/init(inspectorwithviewcontroller:).md
- HIG SF Symbols, SF Symbols app: https://developer.apple.com/design/human-interface-guidelines/sf-symbols.md · https://developer.apple.com/sf-symbols/
- macOS 27 and 27.3 release notes: https://developer.apple.com/documentation/macos-release-notes/macos-27-release-notes.md · https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes.md
- macOS Golden Gate 27.2.1 security content (date): https://support.apple.com/nl-be/149718
- WWDC25 310 (Tahoe AppKit), WWDC26 289 (27 AppKit), WWDC26 269 (27 SwiftUI): https://developer.apple.com/videos/play/wwdc2025/310/ · https://developer.apple.com/videos/play/wwdc2026/289/ · https://developer.apple.com/videos/play/wwdc2026/269/
- *(secondary, WebKit, pre-26)* macOS control cell sizes: https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebCore/platform/graphics/mac/controls/ButtonMac.mm · …/ToggleButtonMac.mm
- *(secondary, Mr. Macintosh)* build numbers: https://mrmacintosh.com/macos-27-golden-gate-is-now-available-for-all-users/ · https://mrmacintosh.com/macos-golden-gate-27-2-1-update-everything-you-need-to-know/
- Apple Design Resources, license: https://developer.apple.com/design/resources/ · https://developer.apple.com/support/downloads/terms/apple-design-resources/Apple-Design-Resources-License-20230621-English.pdf

## When this is the default
`settings.look: native` on a macOS target: SwiftUI, AppKit and Mac Catalyst apps, and the window chrome of Electron or Tauri apps (their content follows the web profile). It covers macOS 27 with Liquid Glass. It does not cover iPad apps run on the Mac (use `platforms/ios.md`) or a custom canvas shell the user chose. Mac Catalyst in the iPad idiom scales the iPad layout to 77% (17 pt text becomes 13 pt) ✓ HIG Mac Catalyst.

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
10. Mirror every toolbar action in the menu bar with its standard shortcut. Menus in this order: app menu, File, Edit, Format (only with text formatting), View, app-specific menus, Window, Help. Disable unavailable items, never hide them. Menu items in title case, no articles, "…" when the item needs more input.
11. In 27, menus hide symbol images by default, except common system items (Settings, Share, Print). Show an icon only on key items (`preferredImageVisibility`), all or none per group.
12. Set type in SF Pro on the macOS ramp below. Body 13 pt, never below 10 pt. No Dynamic Type on macOS.
13. Color with dynamic `NSColor` roles. Give every custom color light, dark and increased-contrast values.
14. Mini, small and medium push buttons are rounded rectangles; large and extra large are capsules.
15. The default button is trailing and accent-filled, Cancel before it. A destructive button is not the default, with one exception: in an alert that confirms a destructive action the person chose (Empty Trash), the confirming button keeps the default role without the destructive style. To make people read an alert, make no button the default. A button that opens a window ends in "…".
16. Checkboxes for settings and hierarchies; a switch only for an emphasized group setting; mini switches in grouped-form rows; radio buttons for 2 to 5 exclusive options. None of them in toolbars or status bars.
17. Liquid Glass stays in the functional layer (toolbar, sidebar, inspector, popovers, menus, alerts). Content uses standard materials. Clear glass only over media, with a 35% dark dim over bright content.
18. View switching in the main window area uses a tab view; in a toolbar or inspector, a segmented control with the `tabs` role (27). Never a bottom tab bar or a hamburger menu.
19. A bottom bar, if any, holds only non-critical status text.
20. Targets: 28 × 28 pt by default, 20 × 20 pt minimum (HIG Accessibility, macOS row). HIG Buttons still states 44 × 44 pt as a general rule; that size applies to touch. About 12 pt around bezeled controls, 24 pt around unbezeled ones.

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

Tracking (1/1000 em) ✓: 10 pt +12 · 11 pt +6 · 12 pt 0 · 13 pt −6 · 14 pt −11 · 15 pt −16 · 16 pt −20 · 17 pt −26 · 18 pt −25 · 20 pt −23 · 22 pt −12 · 24 pt +3 · 26 pt +8 · 28 pt +14 · 32 pt +13 · 48 pt +8. CSS for 13 pt: `letter-spacing: -0.006em` (≈ −0.08px). Control text uses the `NSFont` variants (control content, label, menu, menu bar, message, palette, title bar, tool tips, document text, monospaced document text, system, bold system).

**Spacing** No macOS grid published. About 12 pt around bezeled controls, 24 pt around unbezeled ones ✓ HIG Accessibility. Image button: about 10 px from image to edge ✓ HIG Buttons. Radio buttons in a row share the width of the longest label ✓ HIG Toggles. An 8 pt rhythm and 20 pt window margins are ◌.

**Radius** None published ✓. Concentric with the container (`cornerConfiguration`, `.containerConcentric(minimum)`) ✓ WWDC26 289. Tahoe: toolbar windows rounder than titlebar-only windows ✓ WWDC25 310. 27: one shared radius, less rounded than Tahoe *(secondary, MacRumors)*. Window radius figures in the press: not used.

**Color** ✓ HIG Color. Roles: `labelColor`, `secondaryLabelColor`, `tertiaryLabelColor`, `quaternaryLabelColor`, `textColor`, `placeholderTextColor`, `linkColor`, `windowBackgroundColor`, `controlBackgroundColor`, `textBackgroundColor`, `underPageBackgroundColor`, `alternatingContentBackgroundColors`, `controlColor`, `controlTextColor`, `disabledControlTextColor`, `controlAccentColor`, `selectedContentBackgroundColor`, `unemphasizedSelectedContentBackgroundColor`, `separatorColor`, `gridColor`, `keyboardFocusIndicatorColor`. The app accent applies only when the user's accent setting is multicolor. No macOS gray ramp is published (the HIG gray table is iOS and iPadOS only).

Contrast ✓ HIG Accessibility: 4.5:1 up to 17 pt, 3:1 at 18 pt or bold. Default accent fills under white text and accent text fail 4.5:1 in every hue but indigo (computed ratios: `platforms/ios.md` → Color); previews use the IC value or a darker shade and say so in Build Notes.

System colors for previews only, never hard-coded in a build (RGB) ✓ HIG Color (one unified table for all platforms):

| color | light | dark | IC light | IC dark |
|---|---|---|---|---|
| blue | 0,136,255 | 0,145,255 | 30,110,244 | 92,184,255 |
| red | 255,56,60 | 255,66,69 | 233,21,45 | 255,97,101 |
| green | 52,199,89 | 48,209,88 | 0,137,50 | 74,217,104 |
| orange | 255,141,40 | 255,146,48 | 197,83,0 | 255,160,86 |
| yellow | 255,204,0 | 255,214,0 | 161,106,0 | 254,223,67 |
| purple | 203,48,224 | 219,52,242 | 176,47,194 | 234,141,255 |
| pink | 255,45,85 | 255,55,95 | 231,18,77 | 255,138,196 |
| indigo | 97,85,245 | 109,124,255 | 86,74,222 | 167,170,255 |
| teal | 0,195,208 | 0,210,224 | 0,129,152 | 59,221,236 |
| mint | 0,200,179 | 0,218,195 | 0,133,117 | 84,223,203 |
| cyan | 0,192,232 | 60,211,254 | 0,126,174 | 109,217,255 |
| brown | 172,127,94 | 183,138,102 | 149,109,81 | 219,166,121 |

**Materials** ✓ HIG Materials. Liquid Glass (functional layer) above the content layer (standard materials, `NSVisualEffectView`, vibrancy). Variants: regular (default; sidebars, alerts, popovers, text-heavy) and clear (media only). Glass has no color of its own: tint only the primary action; bar labels stay monochrome. Sidebars are more opaque glass. The user's Liquid Glass slider, Reduce Transparency and Increase Contrast change it.

**Density** ✓ Control size per region; `prefersCompactControlSizeMetrics` for inspectors and popovers (WWDC25 310). Sidebar size small, medium or large follows the user's sidebar icon size in General settings (HIG Sidebars).

## Control metrics

Heights and radii: no official number exists. ◌ = approximate, measure in the macOS 27 UI Kit before a pilot is confirmed. *(secondary, WebKit, pre-26)* values are WebKit's macOS control cell sizes (macOS 15 and earlier compact metrics, bezel only), a floor for 26+ controls, not their size. Targets ✓ HIG Accessibility (macOS row); 44 × 44 is for touch. Native builds use the system controls and skip this table.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Push button mini / small / medium | pre-26 cell mini 13, small 16, regular 20 pt *(secondary, WebKit, pre-26)*; 26+ slightly taller ✓ WWDC25 310: look up | look up; flexible-height buttons keep the same padding and radius ✓ | rounded rectangle, value look up | symbol at text size | 28×28 pt, min 20×20 ✓ | shape ✓ WWDC25 310 · target ✓ HIG Accessibility |
| Push button large / extra large | pre-26 large cell 28 pt *(secondary, WebKit, pre-26)*; 26+ look up | look up | capsule ✓ | symbol at text size | 28×28 pt, min 20×20 ✓ | ✓ shape · WWDC25 310 |
| Default / destructive button | as push | as push | as push | none | 28×28 pt, min 20×20 ✓ | ✓ rules · HIG Buttons |
| Image button | look up | ~10 px image to edge ✓ | no border by default | image or symbol | 28×28 pt, min 20×20 ✓ | ✓ HIG Buttons |
| Help button | one consistent size, look up; at most one per window, in the lower corner opposite the dismissal buttons, never in a toolbar ✓ | none | circle ✓ | "?" | 28×28 pt, min 20×20 ✓ | ✓ shape · HIG Buttons |
| Toolbar item | look up | look up | shared glass group, concentric | outline symbol, no bezel | 28×28 pt, min 20×20 ✓ | ✓ rules · HIG Toolbars |
| Text field / search | look up | look up | concentric in bars | look up | 28×28 pt, min 20×20 ✓ | ✓ shape · HIG Toolbars |
| Checkbox | regular 14, small 12, mini 10 pt *(secondary, WebKit, pre-26)*; 26+ look up | look up | small rounded square ✓ | check, dash for mixed | 28×28 pt, min 20×20 ✓ | ✓ shape · HIG Toggles |
| Radio button | regular 16, small 12, mini 10 pt *(secondary, WebKit, pre-26)*; 26+ look up | look up | circle ✓ | dot | 28×28 pt, min 20×20 ✓ | ✓ shape · HIG Toggles |
| Switch | mini matches row buttons ✓; values look up | look up | ◌ capsule | none | 28×28 pt, min 20×20 ✓ | rule ✓ HIG Toggles |
| Segmented control | look up | look up | own glass piece; `borderShape` can make a capsule | optional; a tooltip on each symbol segment ✓ | 28×28 pt, min 20×20 ✓ | ✓ WWDC25 310 · 27 release notes |
| Sidebar row | S / M / L per General settings; ◌ older icon sizes 16 / 20 / 24 pt | look up | selection highlight, value look up | follows row size | 28×28 pt, min 20×20 ✓ | structure ✓ HIG Sidebars |
| Menu item | look up | look up | look up | symbol only on key items | n/a | ✓ rules · HIG Menus |

## Frame

Window chrome a preview draws (✓ HIG Windows, HIG Toolbars unless marked):
- Frame above the body: title bar plus optional toolbar, rarely a bottom bar.
- Menu bar: 24 pt tall ✓ HIG The menu bar. Order: Apple menu, app menu, File, Edit, Format, View, app-specific menus, Window, Help; menu bar extras trailing.
- Split view: thin divider, 1 pt ✓ HIG Split views. Sidebar preferred width 15% of the split view ✓ `NSSplitViewItem(sidebarWithViewController:)`. Inspector 270 pt, not resizable by default ✓ `NSSplitViewItem(inspectorWithViewController:)` (macOS 14+). Set pane minimums that keep the divider visible.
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
- Commands: full menu bar (App, File, Edit, Format, View, app-specific, Window, Help) and context menus; `NSMenuItem.preferredImageVisibility` (27) to keep an icon.
- Toolbar: `NSToolbar` / SwiftUI toolbar; `NSToolbarItemGroup.role`; `.prominent` style; badges.
- Tabs in a window: tab view in the main area; `NSSegmentedControl` with `role = .tabs` or SwiftUI `TabsPickerStyle` in toolbars and inspectors (inspector `TabView`s take it automatically); window tabs are system.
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
- Unconfirmed: 26.1 Clear / Tinted option; slider location in System Settings › Appearance (press only); build numbers 26A428 and 26B131 (press only).
- ◌ Text field, search, switch, segmented and pop-up heights under 27; focus ring width.
- Open: HIG Buttons (44 × 44 general rule) and HIG Accessibility (macOS 28 / 20) disagree; this file follows the platform row.
- Open: SF Symbols app license text (inside the download, not read). Does it allow exported SVGs in a local HTML mockup?
- Open: what the Liquid Glass slider does to sidebar and toolbar opacity at its extremes.
- Open: HIG "What's new" lists nothing after 2025-12-16 while pages carry 2026-06-08 entries; per-page change logs win.


<!-- merged from platforms/macos.md -->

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

Sizes, radii, type and frames: `platforms/macos.md`.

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

SF Symbols 27, following text weight and style; rendering modes and `symbolEffect` as on iOS (`platforms/ios.md` → Icons). Toolbars take outline symbols with no bezel or circle; sidebars tint symbols with the accent. Apple platforms only: never in app icons or logos, Apple-product symbols never customized, and in previews only for local design-only mockups (license limits and stand-in: `platforms/macos.md` → Icons and fonts).

## Implementation

- **SwiftUI / AppKit:** native. Mac Catalyst gets the system treatment too.
- **Electron / Tauri:** window vibrancy plus web content: close in look, not behavior. Keep native menus and traffic lights.
- **Qt:** the Quick `macOS` style and the Widgets `macos` style draw controls natively; Switch and TabBar fall back to Fusion; structure (sidebar, toolbar, glass) is still yours to build (`platforms/qt.md`).
- **Flutter / Avalonia / Compose Desktop:** imitation. Keep native menu bar integration.

## Verification tools

Xcode Accessibility Inspector, XCUITest accessibility audit, snapshot tests at light/dark × glass states, keyboard-only pass, VoiceOver pass.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** window title (under 15 characters, never the app name), sidebar selection, toolbar. Every command also lives in the menu bar.
- **Signifiers:** pointer hover expected but never the only cue (touch displays reveal hover controls on tap); a tooltip on every symbol-only button and segment; visible keyboard focus. Targets 28 × 28 pt, minimum 20 × 20 (`platforms/macos.md` → rule 20).
- **Dialog buttons:** default (Return) button trailing, Cancel just before it, titled "Cancel". A destructive button the person did not deliberately choose is never the default and uses the destructive style. A destructive action they chose (Empty Trash) keeps its confirming button as default, unstyled. An alert has up to three buttons.
- **Destructive:** a sheet or alert naming the object, or an undoable action with a named Undo in the Edit menu.
- **Undo:** Edit › Undo with ⌘Z for every reversible action, named ("Undo Delete Note"). Documents autosave.
- **Settings apply model:** the Settings window applies instantly. No OK or Apply.
- **Shortcuts:** standard menu-bar shortcuts; every toolbar action also in a menu with its shortcut. A sovereign Mac app without them fails `UX-S11`.
- **Feedback:** inline status, progress in the window or toolbar, notifications for long background work.

## Tells

Add to Avoid when not chosen: iOS-sized controls everywhere · bottom tab bar in a window · hamburger menu · commands with no menu item or shortcut · custom traffic lights or title bar breaking full screen and tiling · hard-coded window radii · floating sidebar card on 27 · bezelled or circled toolbar icons · single-window app that should be document-based · web-style modal overlays instead of sheets · centered titles with no toolbar.
