# macOS — default look

Verified as of: 2026-12-15. Sources: docs/sources/macos.md (maintainer notes, not installed).

Current: macOS 27 Golden Gate (27.0, 2026-09-14; latest 27.2.1, 2026-11-09 ✓ Apple security notes; builds 26A428 and 26B131 *(secondary, Mr. Macintosh)*; 27.3 in beta ✓ release notes; Apple Silicon only *(press)*) · Liquid Glass (macOS 26 Tahoe brought it to the Mac) · SF Symbols 27 (27.3 beta) · macOS 27 UI Kit (Figma, Sketch) · next check 2027-03

Apple publishes no point heights or radii for macOS controls, windows or sidebar rows, and says to avoid hard-coding control heights: every control size and radius here is ◌, *(secondary)* or "look up". Published chrome numbers (targets, menu bar, split divider, inspector, sidebar fraction), rules, shapes, colors and the type ramp are ✓. *(press)*: secondary reporting.

Contents: When this is the default · Default · Recent changes · Default rules · Foundations · Control metrics · Structure · Native parts · Accessibility settings · Motion · Icons and fonts · Frame · Implementation · Verification tools · UX conventions · Tells

## When this is the default

`settings.look: native` on a macOS target: SwiftUI, AppKit and Mac Catalyst apps, and the window chrome of Electron or Tauri apps (content follows the web profile). Covers macOS 27 with Liquid Glass. Not covered: iPad apps run on the Mac (`platforms/ios.md`) or a custom canvas shell the user chose. Mac Catalyst in the iPad idiom scales the iPad layout to 77% (17 pt text becomes 13 pt) ✓ HIG Mac Catalyst.

## Default

Standard window, `NSToolbar` or SwiftUI toolbar, `NavigationSplitView` sidebar, inspectors, a full menu bar with shortcuts, standard controls. The system supplies glass, the transparency slider, window corners and accessibility adaptation.

Deviate for immersive or creative tools that want a custom canvas shell. Keep the menu bar, standard traffic lights, full-screen and tiling regardless.

## Recent changes

Tahoe (26) and 27 release notes, and touch-display Macs: `platforms/macos-changes.md`. Load only to refresh this file, check a release, or when the app supports touch.

## Default rules

Contract rules (every look): 10, 12 (10 pt floor), 13, 20. The rest are idiom: judged only under a native look (`quality/review/native.md` → Layers). Contract values: `platforms/contract-desktop.md`.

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
15. The default button is trailing and accent-filled, Cancel before it. A destructive button is not the default, with one exception: in an alert that confirms a destructive action the person chose (Empty Trash), the confirming button keeps the default role without the destructive style. This is the one exception UX-H7 allows (`craft/ux-rules.md` → Hard). To make people read an alert, make no button the default. A button that opens a window ends in "…".
16. Checkboxes for settings and hierarchies; a switch only for an emphasized group setting; mini switches in grouped-form rows; radio buttons for 2 to 5 exclusive options. None of them in toolbars or status bars.
17. Liquid Glass stays in the functional layer (toolbar, sidebar, inspector, popovers, menus, alerts). Content uses standard materials. Clear glass only over media, with a 35% dark dim over bright content.
18. View switching in the main window area uses a tab view; in a toolbar or inspector, a segmented control with the `tabs` role (27). Never a bottom tab bar or a hamburger menu.
19. A bottom bar, if any, holds only non-critical status text.
20. Targets: 28 × 28 pt by default, 20 × 20 pt minimum (HIG Accessibility, macOS row). HIG Buttons still states 44 × 44 pt as a general rule; that size is the touch floor (UX-F1, `craft/ux-rules.md` → Floor) and applies to touch input, not the pointer. About 12 pt around bezeled controls, 24 pt around unbezeled ones.

## Foundations

### Type

✓ HIG Typography. SF Pro; SF Mono for code; New York only in Mac Catalyst. Use the macOS text styles (size and Dynamic Type: rule 12).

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

Tracking ✓ in 1/1000 em, 10 to 48 pt: `platforms/macos.tokens.json` → `tracking`; read it only to draw a preview. For 13 pt: `letter-spacing: -0.006em` (≈ −0.08px). Control text uses the `NSFont` variants (`platforms/macos-build.md` → Glass and extras).

### Spacing

No macOS grid published. Control clearance: rule 20. Image button: about 10 px from image to edge ✓ HIG Buttons. Radio buttons in a row share the width of the longest label ✓ HIG Toggles. An 8 pt rhythm and 20 pt window margins are ◌. Density by region: regular control size for main content, small or compact metrics for inspectors (Density).

### Radius

None published ✓. Concentric with the container (`cornerConfiguration`, `.containerConcentric(minimum)`) ✓ WWDC26 289. Never hard-code window, sidebar or control radii. Tahoe: toolbar windows rounder than titlebar-only windows ✓ WWDC25 310. 27: one shared radius, less rounded than Tahoe *(secondary, MacRumors)*. Window radius figures in the press: not used.

### Color

✓ HIG Color. Dynamic `NSColor` roles for label, text, link, window, control and under-page backgrounds, alternating rows, control text, accent, selection, separator, grid and focus (full list: `platforms/macos-build.md` → Color roles). Respect the user's accent and highlight color: the app accent applies only when the user's accent setting is multicolor. No macOS gray ramp is published (the HIG gray table is iOS and iPadOS only).

- System colors for previews only, never hard-coded in a build: one RGB table for all Apple platforms, `platforms/ios.tokens.json` → `color`.
- Contrast ✓ HIG Accessibility: 4.5:1 up to 17 pt, 3:1 at 18 pt or bold. The floor (`core/rules.md` → Floors) wins where HIG's "or bold" is looser than the WCAG large-text size, and over the default accent: accent fills under white text and accent text fail 4.5:1 in every hue but indigo (computed ratios: `platforms/ios.md` → Color). Previews use the IC value or a darker shade and say so in Build Notes. The tint stays for icons and fills with no text (3:1).

### Materials

✓ HIG Materials. Liquid Glass (functional layer) above the content layer (standard materials, `NSVisualEffectView`, vibrancy). Regular glass by default (sidebars, alerts, popovers, text-heavy); clear: rule 17. Glass has no color of its own: tint only the primary action; bar labels stay monochrome. Sidebars are more opaque glass. The user's Liquid Glass slider, Reduce Transparency and Increase Contrast change it.

### Density

✓ Control size per region; `prefersCompactControlSizeMetrics` for inspectors and popovers (WWDC25 310). Sidebar size small, medium or large follows the user's sidebar icon size in General settings (HIG Sidebars).

## Control metrics

No official heights or radii. ◌: measure in the macOS 27 UI Kit before a pilot is confirmed. *(secondary, WebKit, pre-26)*: WebKit's macOS control cell sizes (macOS 15 and earlier compact metrics, bezel only), a floor for 26+ controls, not their size. Targets except menu items: rule 20. Native builds use system controls and skip this table.

| part | size | padding | radius | icon | status · source |
|---|---|---|---|---|---|
| Push button mini / small / medium | pre-26 cell mini 13, small 16, regular 20 pt *(secondary, WebKit, pre-26)*; 26+ slightly taller ✓ WWDC25 310: look up | look up; flexible-height buttons keep the same padding and radius ✓ | rounded rectangle, value look up | symbol at text size | shape ✓ WWDC25 310 · target ✓ HIG Accessibility |
| Push button large / extra large | pre-26 large cell 28 pt *(secondary, WebKit, pre-26)*; 26+ look up | look up | capsule ✓ | symbol at text size | ✓ shape · WWDC25 310 |
| Default / destructive button | as push | as push | as push | none | ✓ rules · HIG Buttons |
| Image button | look up | ~10 px image to edge ✓ | no border by default | image or symbol | ✓ HIG Buttons |
| Help button | one consistent size, look up; at most one per window, in the lower corner opposite the dismissal buttons, never in a toolbar ✓ | none | circle ✓ | "?" | ✓ shape · HIG Buttons |
| Toolbar item | look up | look up | shared glass group, concentric | outline symbol, no bezel | ✓ rules · HIG Toolbars |
| Text field / search | look up | look up | concentric in bars | look up | ✓ shape · HIG Toolbars |
| Checkbox | regular 14, small 12, mini 10 pt *(secondary, WebKit, pre-26)*; 26+ look up | look up | small rounded square ✓ | check, dash for mixed | ✓ shape · HIG Toggles |
| Radio button | regular 16, small 12, mini 10 pt *(secondary, WebKit, pre-26)*; 26+ look up | look up | circle ✓ | dot | ✓ shape · HIG Toggles |
| Switch | mini matches row buttons ✓; values look up | look up | ◌ capsule | none | rule ✓ HIG Toggles |
| Segmented control | look up | look up | own glass piece; `borderShape` can make a capsule | optional; a tooltip on each symbol segment ✓ | ✓ WWDC25 310 · 27 release notes |
| Sidebar row | S / M / L per General settings; ◌ older icon sizes 16 / 20 / 24 pt | look up | selection highlight, value look up | follows row size | structure ✓ HIG Sidebars |
| Menu item (target n/a) | look up | look up | look up | symbol only on key items | ✓ rules · HIG Menus |

## Structure

Sidebar (source list) · content · optional inspector. Toolbar with unified title. Real menus (rule 10; menu bar in Frame). Settings window (⌘,). Multiple windows and tabs. Document-based apps use `NSDocument` / `DocumentGroup`. Drag and drop, context menus, full keyboard navigation. Inactive windows dim icons and text (`appearsActive`).

## Native parts

- Navigation: `NavigationSplitView` / `NSSplitViewController` (sidebar, content, inspector).
- Commands: full menu bar (rule 10) and context menus.
- Toolbar: `NSToolbar` / SwiftUI toolbar; `NSToolbarItemGroup.role`; `.prominent` style; badges.
- Tabs (rule 18): `NSSegmentedControl` with `role = .tabs` or SwiftUI `TabsPickerStyle` (inspector `TabView`s take it automatically); window tabs are system.
- Temporary task: sheet attached to the window. Anchored transient: popover, `Menu`.
- Glass and other AppKit APIs: `platforms/macos-build.md` → Glass and extras.

## Accessibility settings

Reduce Transparency, Increase Contrast, Reduce Motion, sidebar size (General settings; no Dynamic Type), VoiceOver, Full Keyboard Access, Differentiate Without Color. Test glass at slider extremes and with Reduce Transparency and Increase Contrast.

Review: open every menu and check it against `platforms/contract-desktop.md`; try the standard shortcuts in each window. Eight of the nine App Store Accessibility Nutrition Labels apply on Mac; Larger Text does not ✓.

## Motion

Quieter than iOS. Inherit window open, close, full screen and tiling, sheets, popovers, toolbar and sidebar collapse, list selection, glass morphing. Split-view content changes in place or crossfades, never pushes. Apple publishes no durations: inherit system timing. API per relationship, Reduce Motion switch and test: `platforms/macos-build.md` → Motion APIs.

## Icons and fonts

- Set ✓: SF Symbols 27, over 7,000 symbols, nine weights, three scales; monochrome, hierarchical, palette, multicolor. Follow text weight and style; rendering modes and `symbolEffect` as on iOS (`platforms/ios-build.md` → SF Symbols in code).
- Toolbars take outline symbols with no bezel or circle; sidebars tint symbols with the accent (rule 5).
- License ✓ HIG SF Symbols: never in app icons, logos or trademarked use; Apple-product symbols shown but never customized. Design Resources license ✓: mockups of UI for Apple-OS software only; no website content or other distributed work.
- Allowed only in a local, design-only Mac mockup, after the user checks the SF Symbols app's own license text. Never in published web previews, web builds, non-Apple targets.
- Stand-in: Phosphor regular or light (MIT) or Lucide (ISC), about 1.5 px stroke, labelled "stand-in for SF Symbols" ◌ closeness.
- Font stack: `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui` ◌. SF fonts have their own license: never embed or host them ✓.

## Frame

`platforms/macos.preview.md` → Frame, only to draw or check a preview.

## Implementation

`platforms/macos-build.md` → Implementation: native, Electron or Tauri, Qt, and imitation frameworks. Electron and Tauri keep native menus and traffic lights.

## Verification tools

`platforms/macos-build.md` → Verification tools (native build).

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** window title (rule 2), sidebar selection, toolbar, menu bar (rule 10).
- **Signifiers:** pointer hover expected but never the only cue (touch displays reveal hover controls on tap); a tooltip on every symbol-only button and segment; visible keyboard focus. Targets: rule 20.
- **Dialog buttons:** rule 15; the default button answers Return, and Cancel is titled "Cancel". An alert has up to three buttons.
- **Destructive:** a sheet or alert naming the object, or an undoable action with a named Undo in the Edit menu.
- **Undo:** Edit › Undo with ⌘Z for every reversible action, named ("Undo Delete Note"). Documents autosave.
- **Settings apply model:** the Settings window applies instantly. No OK or Apply.
- **Shortcuts:** standard menu-bar shortcuts (rule 10). A sovereign Mac app without them fails `UX-S11`.
- **Feedback:** inline status, progress in the window or toolbar, notifications for long background work.

## Tells

Add to Avoid when not chosen.

- **Behavior** (every look): commands with no menu item or shortcut · custom traffic lights or title bar breaking full screen and tiling.
- **Look** (native look only): iOS-sized controls everywhere · bottom tab bar in a window · hamburger menu · hard-coded window radii · floating sidebar card on 27 · bezelled or circled toolbar icons · single-window app that should be document-based · web-style modal overlays instead of sheets · centered titles with no toolbar.
