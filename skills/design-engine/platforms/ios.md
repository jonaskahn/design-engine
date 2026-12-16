# iOS — default look

Verified as of 2026-12-15 · iOS 27 (27.2.1) / iPadOS 27, Liquid Glass (27 refinements), iOS and iPadOS 27 UI Kit, SF Symbols 27 · next check 2027-03

## Sources
- HIG: https://developer.apple.com/design/human-interface-guidelines/
- HIG Designing for iPhone Duo: https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo
- HIG SF Symbols: https://developer.apple.com/design/human-interface-guidelines/sf-symbols
- HIG change log: https://developer.apple.com/design/whats-new/
- Apple Design Resources (UI kits, bezels, fonts): https://developer.apple.com/design/resources/
- SF Symbols: https://developer.apple.com/sf-symbols/
- Design Resources License (2023-06-21): https://developer.apple.com/support/downloads/terms/apple-design-resources/Apple-Design-Resources-License-20230621-English.pdf
- Adopting Liquid Glass: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
- WWDC26 269 What's new in SwiftUI: https://developer.apple.com/videos/play/wwdc2026/269/
- iPhone compare: https://www.apple.com/iphone/compare/
- iPhone Duo specs: https://www.apple.com/iphone-duo/specs/
- iPad compare: https://www.apple.com/ipad/compare/
- HIG Buttons (Markdown, read 2026-12-14): https://developer.apple.com/design/human-interface-guidelines/buttons.md
- HIG Accessibility (Markdown, read 2026-12-14): https://developer.apple.com/design/human-interface-guidelines/accessibility.md
- HIG pages read as Markdown 2026-12-15: color.md, typography.md, dark-mode.md, alerts.md, segmented-controls.md, toggles.md, sheets.md, search-fields.md, tab-bars.md (all under https://developer.apple.com/design/human-interface-guidelines/)
- App Store Connect screenshot specifications (device px, Duo inner and outer): https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications
- Tech specs: iPhone 18 Pro https://support.apple.com/en-us/148590 · iPhone Air https://support.apple.com/en-us/125092 · iPhone 17e https://support.apple.com/en-us/126470 · iPad mini (A20 Pro) https://support.apple.com/en-us/149482
- iOS 27 release notes: https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27-release-notes
- WWDC25 356 (capsules), WWDC25 323 (buttons, sheets), WWDC26 278 (tab bars): https://developer.apple.com/videos/play/wwdc2025/356/ · https://developer.apple.com/videos/play/wwdc2025/323/ · https://developer.apple.com/videos/play/wwdc2026/278/
- Continuous corners: https://developer.apple.com/documentation/swiftui/roundedcornerstyle/continuous · https://developer.apple.com/documentation/quartzcore/calayercornercurve/continuous
- WebKit form controls (first-party source, web controls, not UIKit): https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebCore/rendering/cocoa/RenderThemeCocoa.mm
- *(secondary, BDEfvox)* CSS fit of the continuous corner, measured against Core Animation renders: https://github.com/BDEfvox/apple-design-skill (shape.md)
- *(secondary)* Developer forum, UIButton.Configuration default content insets (a user's answer, not Apple staff): https://developer.apple.com/forums/thread/733541

## When this is the default
- `settings.look: native` for iPhone and iPad targets: SwiftUI, UIKit, and imitation previews for React Native, MAUI, Flutter or web shells of an iOS app.
- Native builds use the system parts and get these looks for free; the numbers here are for design-only previews and custom parts.
- Not covered: macOS (`platforms/macos.md`), watchOS, visionOS, widgets and Live Activities layouts.

## Default rules
1. Target iOS/iPadOS 27 with Liquid Glass. Name the glass slider state you draw (default tint) and check clear, tinted, Reduce Transparency and Increase Contrast.
2. Glass only on the functional layer: bars, tab bar, sidebars, menus, popovers, alerts. Never on rows, cards or backgrounds. Knobs turn to glass only while dragged.
3. Regular glass by default. Clear glass only over photos and video, with a 35% dark dim behind it when the media is bright.
4. Bar glyphs and labels monochrome. Spend the accent on one prominent action and the selected tab.
5. iPhone top level: a floating bottom glass tab bar at every size (27), filled symbols, one-word labels. Never hide or disable a tab. Search as a tab, in the toolbar (bottom when there is room) or inline. No hamburger, no drawer, avoid the More tab.
6. Toolbar: Back or Close leading, at most one `.prominent` action (Done) trailing, no more than three item groups, title under 15 characters.
7. Top-level screens start with a Large Title (34/41) that collapses to an inline title on scroll.
8. Text in SF Pro text styles at the Large size. Never below 11 pt; never Ultralight, Thin or Light. Text must enlarge to at least 200%. Apply the HIG tracking values in mockups.
9. HIG system colors with their dark and increased-contrast values; semantic backgrounds, grouped set for inset lists.
10. Every tappable element gets a 44 × 44 pt hit area, never below 28 × 28. About 12 pt between bezeled controls, 24 pt around unbezeled ones.
11. Controls are capsules or concentric (inner radius = outer radius − inset). Never hard-code a radius that should nest. Rounded rectangles use the continuous curve (`RoundedCornerStyle.continuous`, `CALayerCornerCurve.continuous`), never a plain circular arc in a native build.
12. Content runs edge to edge under bars. Lift bars with a scroll edge effect, not an opaque or semi-opaque fill.
13. Sub-tasks go in sheets with a grabber and medium/large detents: Cancel leading, Done trailing, never Cancel, Done and Back together. One sheet at a time.
14. Lay out by size class, never by device or orientation. iPhone apps resize on 27. iPad: top tab bar or sidebar-adaptable navigation, split views.
15. iPhone Duo: tab bar, toolbar, status bar and Dynamic Island on the trailing side (outer display; inner in landscape). Keep content clear of the camera and fold regions.
16. Draw only current devices from the Frame table. Take insets, Island and corner radius from Apple's bezels or the Simulator; caption any guessed field "approximate frame".
17. SF Symbols only in local, design-only mockups of Apple-platform apps. Never in a public web page, a web build, a logo or an app icon. Elsewhere, a labelled open stand-in.
18. Control heights marked ◌ are approximate: say so in Build Notes until read from the iOS 27 UI Kit.
19. Alerts: title at most two lines, up to three buttons, the cancel button titled "Cancel", "OK" only for a purely informational alert.
20. Segmented controls: about five segments at most on iPhone, equal widths, text or symbols, not mixed. Not for top-level sections (tab bar).
21. Switches only in list rows. Outside a list, a button that toggles.
22. Accent fills under white text and accent-colored text fail 4.5:1 for every default system color but Indigo (Color → Contrast). Check both; in previews use the increased-contrast value or a darker shade and say so in Build Notes.

## Foundations

**Type** ✓ HIG Typography. SF Pro (variable, dynamic optical sizes; Rounded, Condensed, Expanded; nine weights). New York serif allowed. Default 17 pt, minimum 11 pt. Dynamic Type at Large (default), pt:

| style | weight | size / leading | emphasized | tracking (mockup) |
|---|---|---|---|---|
| Large Title | Regular | 34 / 41 | Bold | +0.40 |
| Title 1 | Regular | 28 / 34 | Bold | +0.38 |
| Title 2 | Regular | 22 / 28 | Bold | −0.26 |
| Title 3 | Regular | 20 / 25 | Semibold | −0.45 |
| Headline | Semibold | 17 / 22 | Semibold | −0.43 |
| Body | Regular | 17 / 22 | Semibold | −0.43 |
| Callout | Regular | 16 / 21 | Semibold | −0.31 |
| Subhead | Regular | 15 / 20 | Semibold | −0.23 |
| Footnote | Regular | 13 / 18 | Semibold | −0.08 |
| Caption 1 | Regular | 12 / 16 | Semibold | 0 |
| Caption 2 | Regular | 11 / 13 | Semibold | +0.06 |

- Other sizes, Large Title / Body pt ✓: xSmall 31/14 · Small 32/15 · Medium 33/16 · xLarge 36/19 · xxLarge 38/21 · xxxLarge 40/23 · AX1 44/28 · AX2 48/33 · AX3 52/40 · AX4 56/47 · AX5 60/53 (Body leading 62 at AX5).
- Large titles render bold in system bars ◌ (the table lists Regular with Bold as emphasized).
- Weights ✓: prefer Regular, Medium, Semibold, Bold; avoid Ultralight, Thin, Light. No tight leading on text of three or more lines. Offer text enlargement to at least 200% (HIG Accessibility).

**Color** ✓ HIG Color. sRGB: light / dark / increased-contrast light / increased-contrast dark.

| color | light | dark | IC light | IC dark |
|---|---|---|---|---|
| Blue | 0,136,255 | 0,145,255 | 30,110,244 | 92,184,255 |
| Red | 255,56,60 | 255,66,69 | 233,21,45 | 255,97,101 |
| Green | 52,199,89 | 48,209,88 | 0,137,50 | 74,217,104 |
| Orange | 255,141,40 | 255,146,48 | 197,83,0 | 255,160,86 |
| Yellow | 255,204,0 | 255,214,0 | 161,106,0 | 254,223,67 |
| Pink | 255,45,85 | 255,55,95 | 231,18,77 | 255,138,196 |
| Purple | 203,48,224 | 219,52,242 | 176,47,194 | 234,141,255 |
| Indigo | 97,85,245 | 109,124,255 | 86,74,222 | 167,170,255 |
| Teal | 0,195,208 | 0,210,224 | 0,129,152 | 59,221,236 |
| Mint | 0,200,179 | 0,218,195 | 0,133,117 | 84,223,203 |
| Cyan | 0,192,232 | 60,211,254 | 0,126,174 | 109,217,255 |
| Brown | 172,127,94 | 183,138,102 | 149,109,81 | 219,166,121 |

- Grays (UIKit `systemGray`…`systemGray6`; SwiftUI `Color.gray` = `systemGray`), light / dark / IC light / IC dark ✓: Gray 142,142,147 / 142,142,147 / 108,108,112 / 174,174,178 · Gray2 174,174,178 / 99,99,102 / 142,142,147 / 124,124,128 · Gray3 199,199,204 / 72,72,74 / 174,174,178 / 84,84,86 · Gray4 209,209,214 / 58,58,60 / 188,188,192 / 68,68,70 · Gray5 229,229,234 / 44,44,46 / 216,216,220 / 54,54,56 · Gray6 242,242,247 / 28,28,30 / 235,235,240 / 36,36,38.
- Semantic ✓: `systemBackground` and secondary/tertiary, grouped set for grouped tables; `label`, `secondaryLabel`, `tertiaryLabel`, `quaternaryLabel`, `placeholderText`, `separator`, `opaqueSeparator`, `link`. Their RGB values are not on the page: white background and black label in light mode ◌.
- Custom colors need all four variants, light and dark even for a single-appearance app ✓.
- Contrast ✓ HIG Accessibility: 4.5:1 up to 17 pt, 3:1 at 18 pt or bold, in light and dark. Custom foreground and background colors: aim for 7:1, especially small text (HIG Dark Mode).
- Accent contrast, computed (WCAG 2 formula from the ✓ RGB above): on white, Blue 3.52, Red 3.57, Green 2.22, Orange 2.31, Yellow 1.51, Teal 2.16, Mint 2.12, Cyan 2.16, Pink 3.65, Brown 3.53, Purple 4.17, Indigo 5.09. White text on these fills gives the same ratios. Every IC light value reaches 4.54 to 6.12 on white (IC Blue 4.57). Dark Blue on black 6.49. So a `.glassProminent` or `.borderedProminent` fill with a white label, or accent text under 18 pt, fails 4.5:1 in every hue but Indigo: preview with the IC value or a darker shade and record it in Build Notes.
- Don't hard-code system color values in a build: they change between releases ✓. Glass has no color of its own: color the background of one primary action, never several controls ✓ HIG Color.

**Materials** ✓ HIG Materials. Glass variants: regular (most system parts, text-heavy surfaces: alerts, sidebars, popovers) and clear (over rich media only, 35% dark dim over bright content). Small glass (toolbars, tab bars) flips light/dark with the content beneath; larger glass (sidebars) is more opaque. Content layer: ultra-thin, thin, regular (default), thick, with vibrant label, fill and separator colors; no quaternary labels on thin and ultra-thin. Partial-height sheets are inset on glass; at full height they turn opaque and anchor to the screen edge ✓ WWDC25 323.

**Spacing** ✓: system layout margins, safe areas, readable-content guides; no published column grid. 12 pt around bezeled controls, 24 pt around unbezeled (HIG Accessibility). 8 pt rhythm and 16/20 pt margins ◌.

**Shape** ✓ Adopting Liquid Glass, HIG Toolbars: concentric with the container (`ConcentricRectangle`, `rect(corners:isUniform:)`, `cornerConfiguration`). Toolbar buttons, fields, headers and footers are concentric with bar corners by default. No radius scale in pt is published. Capsule radius = half the container height; on iPhone, capsules with extra margin near the screen edge; on iPad, concentric with the window edge ✓ WWDC25 356. Bordered buttons are capsules by default ✓ WWDC25 323. Continuous corners ✓ API (`RoundedCornerStyle.continuous`, `CALayerCornerCurve.continuous`). HTML previews: CSS `border-radius` draws a circular arc; where `corner-shape` is supported, `corner-shape: superellipse(1.38)` with `border-radius` at 1.24 × r approximates the continuous corner *(secondary, BDEfvox)*.

**Density** ✓ SwiftUI ControlSize: mini, small, regular, large, extraLarge (extra large for the most prominent actions, WWDC25 323). The mini switch for grouped forms is a macOS rule (HIG Toggles, macOS section), not iOS.

## Control metrics

Apple publishes no iOS point heights in text; controls changed dimensions under Liquid Glass. Numbers below marked ◌ are pre-26 or model knowledge.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| any tappable control | hit area 44 × 44 pt, absolute min 28 × 28 | 12 bezeled, 24 unbezeled | n/a | n/a | 44 | ✓ HIG Accessibility, Buttons |
| button sizes | mini, small, regular, large, extraLarge (extra large for the most prominent actions) | look up | n/a | n/a | 44 | ✓ ControlSize (sizes only), WWDC25 323 |
| primary button | `.glassProminent` / `.borderedProminent`, accent fill, 1–2 per view; regular ≈ 44 tall ◌ | 12 sides, 7 top/bottom *(secondary)*: `UIButton.Configuration` default content insets, per the developer forum thread in Sources; Apple's text gives none. Check against a measured reference | capsule or concentric | n/a | 44 | ✓ style · HIG Buttons; height ◌; padding *(secondary)* |
| secondary button | `.glass` / `.bordered`; height ◌ (pre-26 regular ≈ 34, large ≈ 50) | as primary *(secondary)* | capsule ✓ | n/a | 44 | ✓ style, shape · WWDC25 323; height ◌; padding *(secondary)* |
| bar item | symbol, no border ring; glass groups; title kept for overflow | look up | capsule group | bar size ◌ | 44 | ✓ HIG Toolbars, Duo page |
| text / search field | ≈ 34–36 tall ◌ | look up | concentric in bars | n/a | 44 | ✓ shape · HIG Toolbars; height ◌ |
| switch | only in list rows; 51 × 31 pre-26 ◌; WebKit form control (not UIKit): 64 × 28 Liquid Glass, 51 × 31 legacy *(first-party, WebKit form controls)* | n/a | capsule | n/a | 44 | ✓ rule · HIG Toggles; UIKit size ◌ |
| slider | knob glass while dragged; size look up; WebKit form control (not UIKit): track 4 thick *(first-party, WebKit form controls)* | n/a | capsule track | n/a | 44 | ✓ HIG Materials; UIKit size ◌ |
| segmented control | 32 tall pre-26 ◌; changed in 26; about 5 segments at most on iPhone | look up | capsule | n/a | 44 | ✓ change · Adopting Liquid Glass; count · HIG Segmented controls |
| list row | ≥ 44, grows with Dynamic Type | 16 inset ◌ | inset-grouped radius ◌ | n/a | 44 | ✓ rule · HIG Layout |
| menu item | icons on all items of a group or none | n/a | glass menu | n/a | 44 | ✓ HIG Menus |
| tab bar (iPhone) | floating glass capsule; icon above label; height look up | n/a | capsule | filled symbol | 44 | ✓ HIG Tab bars; height ◌ |
| navigation bar | 44 tall ◌ plus large-title area | n/a | concentric | n/a | 44 | ✓ behaviour · HIG Toolbars; height ◌ |
| sheet grabber | 36 × 5 ◌ | n/a | capsule | n/a | n/a | ✓ placement · HIG Sheets; size ◌ |
| home indicator | ≈ 134 × 5, 8 from bottom ◌ | n/a | capsule | n/a | n/a | ◌ |

No native checkbox, radio, chip or tooltip on iOS: use switches, checkmark rows, pickers, and pointer-hover help only ✓ HIG Toggles (chips, tooltip ◌).

### Machine-readable metrics

The rendered probe (`scripts/probe/`) reads this block; keep it in step with the table above. Values in pt.
Apple's text gives the 44 × 44 hit area and the 28 × 28 minimum (✓ HIG Buttons, Accessibility) but no button
padding or height: those fields are listed in `unconfirmed`, so the probe reports a miss against them as Soft with
"unconfirmed value" and never as Hard. Confirm them from the iOS 27 UI Kit or a Simulator measure (Open items).

```json metrics
{
  "platform": "ios",
  "unit": "pt",
  "verified": "2026-12-15",
  "parts": {
    "button": { "height": 44, "pad": { "sides": 12, "vertical": 7 }, "radius": "capsule", "target": 44, "minTarget": 28, "unconfirmed": ["height", "pad"], "source": "HIG Buttons (target ✓); padding *(secondary)* forum thread 733541; height ◌" },
    "icon-button": { "target": 44, "minTarget": 28, "radius": "capsule", "source": "HIG Buttons (target ✓); size look up" },
    "list-row": { "height": 44, "pad": { "sides": 16 }, "target": 44, "unconfirmed": ["pad"], "source": "HIG Layout (min height ✓); inset ◌" },
    "tab-bar": { "target": 44, "source": "HIG Tab bars; height look up" },
    "sheet": { "handle": [36, 5], "unconfirmed": ["handle"], "source": "HIG Sheets (placement ✓); size ◌" }
  }
}
```

No `chip` or `fab` row: iOS has no native chip or floating action button. A preview that draws one takes the
`button` row and COMFORT's floors, and records the departure (`core/rules.md` → Stance).

## Frame

Mark the screen element `data-platform="ios"` and `data-device="<name>"`. Rules: `apps/mobile/devices.md`. Pixel counts are ✓ from Apple tech specs and App Store Connect screenshot specifications; pt is px ÷ scale with @3x iPhone and @2x iPad ◌ (HIG Layout dropped its device tables on 2026-09-09; no Apple text states a scale now). Safe-area insets, status bar, Dynamic Island and screen corner radius are not published in text: read them from the bezels or the Simulator.

| device | points | safe area / insets | screen corner | status |
|---|---|---|---|---|
| iPhone 18 Pro | 402 × 874 (1206 × 2622 px) | look up | look up | px ✓ tech specs 148590, ASC · pt ◌ |
| iPhone 18 Pro Max | 440 × 956 (1320 × 2868 px) | look up | look up | px ✓ ASC · pt ◌ |
| iPhone Duo, outer 5.4″ | 466 × 678 (1398 × 2034 px) | look up | look up | px ✓ ASC · pt ◌ |
| iPhone Duo, inner 7.6″ | 669 × 951 (ASC screenshot 2007 × 2853 px; panel 1878 × 2670 px, 430 ppi) | look up | look up | px ✓ ASC · pt ◌ |
| iPhone Air | 420 × 912 (1260 × 2736 px) | look up | look up | px ✓ tech specs 125092, ASC · pt ◌ |
| iPhone 17 | 402 × 874 (1206 × 2622 px) | look up | look up | px ✓ ASC · pt ◌ |
| iPhone 17e | 390 × 844 (1170 × 2532 px); notch, no Dynamic Island | look up | look up | px ✓ tech specs 126470, ASC · pt ◌ |
| iPad Pro 11 (M5) | 1210 × 834 (2420 × 1668 px) | look up | look up | px ✓ · pt ◌ |
| iPad Pro 13 (M5) | 1376 × 1032 (2752 × 2064 px) | look up | look up | px ✓ · pt ◌ |
| iPad Air 11 (M4), iPad (A16) | 1180 × 820 (2360 × 1640 px) | look up | look up | px ✓ · pt ◌ |
| iPad Air 13 (M4) | 1366 × 1024 (2732 × 2048 px) | look up | look up | px ✓ · pt ◌ |
| iPad mini (A20 Pro) | 1158 × 756 (2316 × 1512 px) | look up | look up | px ✓ tech specs 149482 · pt ◌ |

- Duo inner: the ASC screenshot is 2007 × 2853 px, larger than the 1878 × 2670 panel, so the app renders 669 × 951 pt at @3x and is scaled down about 0.936 to the panel (derived from ASC; the earlier 626 × 890 was px ÷ 3 of the panel). Draw the frame at 669 × 951.
- 17e: ASC groups it with notch-class iPhones (Face ID, medium display), not Dynamic Island: draw a notch, confirm its shape in the bezel.
- No plain iPhone 18 exists. iPhone 17 safe area 62/34 and status bar 54 are *(secondary, useyourloaf)* and do not carry to 18 Pro: its Dynamic Island is smaller.
- iOS draws: status bar (time 9:41 ◌), Dynamic Island, home indicator on iPhone. Nothing interactive under the Island or the home indicator.
- iPhone Duo ✓ HIG Duo page: toolbar, tab bar, status bar and Island on the trailing side (outer display; inner in landscape). On the outer display they keep the same side in RTL, fixed relative to the camera. Items overflow bottom to top; Back/Close at the top of the axis, then the prominent action. Outer camera sits in a corner, always visible. Inner under-display camera is a reserved region only when active; the fold is a reserved region when partly open. Grids use an even column count. Split View on the inner display puts each app's controls on its outer edge.

## Icons and fonts in previews
- Set: SF Symbols, current release SF Symbols 27 (27.3 beta), over 7,000 symbols, 9 weights, 3 scales ✓.
- Usage: filled symbols in tab bars, no border rings in toolbars, every bar item has a title and a symbol, ellipsis only for overflow ✓.
- License ✓ Design Resources License §2A: mockups of UIs for software that runs only on Apple OSes; §2B: no website content, no embedding in software. HIG bans symbols in app icons, logos or trademarked use. The SF Symbols app's own license was not read ◌.
- Where allowed: local, design-only mockups of Apple-platform apps. Never a public web page, web build or non-Apple product.
- Stand-in ◌: Phosphor (MIT, regular or fill) or Lucide (ISC), labelled "stand-in for SF Symbols". Never Material Symbols as the iOS set.
- Font stack: `-apple-system, system-ui, sans-serif`. Load by name only; never host or embed SF Pro or New York.

## Native parts
- Top-level sections (iPhone): `TabView` floating tab bar; `Tab(role: .search)` trailing; `Tab(role: .prominent)` for a cart-like action.
- Top-level sections (iPad): top tab bar with `.sidebarAdaptable`; `NavigationSplitView` plus inspector.
- Hierarchy: `NavigationStack` with swipe-back, standard back chevron.
- Actions: toolbar groups (`ToolbarSpacer`), `visibilityPriority(.high)` on `ToolbarContent` (27), `ToolbarOverflowMenu`, `.topBarPinnedTrailing`.
- Minimize on scroll: `tabBarMinimizeBehavior(.onScrollDown)`; `toolbarMinimizationBehavior(.onScrollDown, for: .navigationBar)` (27, replaces `toolbarMinimizeBehavior`); UIKit `UINavigationItem.navigationBarMinimization` (replaces `barMinimizeBehavior`).
- Persistent mini player: SwiftUI `tabViewBottomAccessory(content:)`; UIKit `UITabBarController.bottomAccessory` with `UITabAccessory`.
- Sub-task: `.sheet` with detents and grabber. Decision: `.alert`, `confirmationDialog`.
- Anchored choices: `Menu`, context menu, `.popover`.
- Choice inside a form: `Toggle`, `Picker`, checkmark rows; segmented `Picker` for a few peers; `TabsPickerStyle` (27) when the segments switch views.
- Lists: inset grouped `List`, swipe actions, pull to refresh.
- Search: `.searchable` with scopes and suggestions, or the search tab.
- Two panes on Duo: arrangement views (split or overlay).
- Imagery under sidebars: `backgroundExtensionEffect()`.

## Open items
- Button and icon-button padding and height under iOS 27: the metrics block above holds 12 / 7 pt *(secondary)* and 44 pt ◌. Measure a `.bordered` and a `.glassProminent` button at the default Dynamic Type size in the Simulator or read the iOS 27 UI Kit, then mark them ✓.
- iOS 27 point heights for nav bar, tab bar, fields, switch, slider, segmented control, row, grabber, status bar, home indicator: read from the iOS 27 Figma kit or the Simulator.
- @3x / @2x scale factors behind every derived pt size: no Apple text states them. Duo inner 669 × 951 is derived from the ASC screenshot size: confirm in the Simulator.
- 18 Pro and Duo safe areas, status bar, Dynamic Island size, screen corner radius: only in bezel art or the Simulator.
- Air, 17e and Duo safe areas and corners; the 17e notch shape: bezels or Simulator.
- UIKit switch size under 27: WebKit's web form switch is 64 × 28; UIKit not measured.
- SF Symbols app license text; HIG still names SF Symbols 7 as the latest feature set while the download says 27.
- 26.1 Clear/Tinted toggle and how the 27 slider interacts with Reduce Transparency and Increase Contrast: not found on official pages.
- iOS 27.1 and 27.2 release dates: the release notes pages give none. iOS 27.3 is in beta (27.3 release notes, SDK with Xcode 27.3 beta).


<!-- merged from platforms/ios.md -->

# iOS / iPadOS

Verified as of: 2026-12-15. Current: iOS 27.2.1 / iPadOS 27 (27 shipped 2026-09-14), Liquid Glass. App Store minimum since 2026-04-28: built with Xcode 26 or later and the iOS 26 / iPadOS 26 SDK. Apple has published no later date: check https://developer.apple.com/news/upcoming-requirements/ before naming one.
Sources: https://developer.apple.com/design/human-interface-guidelines/ · https://developer.apple.com/videos/play/wwdc2026/269/ · https://developer.apple.com/videos/play/wwdc2025/356/ · https://developer.apple.com/videos/play/wwdc2025/284/ · https://developer.apple.com/videos/play/wwdc2026/278/ · https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27-release-notes · https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications

Facts marked *(press)* come from secondary reporting. Re-verify before encoding numbers.

Sizes, radii, type and frames: `platforms/ios.md`.

## Default

Standard SwiftUI/UIKit navigation, bars and controls: the system supplies Liquid Glass, the transparency slider and accessibility adaptations for free. Brand lives in accent, content, illustration and voice.

Deviate when the app is content-led (media, games, immersive brand) and the user wants a custom shell. Cost: custom bars lose automatic glass, slider response, minimize-on-scroll and accessibility adaptation, and must re-implement all four.

## Recent changes

- **iOS 26 (2025):** Liquid Glass, a material for the *functional layer* (controls and navigation floating above content) that refracts content behind it and morphs between states. Content stays on standard materials. 26.1 added a Clear / Tinted choice `[knowledge]`: not found on official pages.
- **iOS 27 (2026):** the choice became a slider (Settings › Appearance › Liquid Glass, "ultraclear" to fully tinted); standard glass follows it. `UIDesignRequiresCompatibility` is ignored with the 27 SDK `[knowledge]`: not found in the 27 release notes. iPhone apps can be resized: layout by size class, never by device idiom. iPad apps get a distinct inactive appearance (`appearsActive` lets custom chrome dim). On iPhone the bottom tab bar shows at every size by default; iPhone apps can opt into a sidebar; the `prominent` tab stays visible when the tab bar collapses (WWDC26 278). `visibilityPriority` on `ToolbarContent`, `ToolbarOverflowMenu`, `topBarPinnedTrailing`; `toolbarMinimizationBehavior(_:for:)` replaces `toolbarMinimizeBehavior`, UIKit `UINavigationItem.navigationBarMinimization` replaces `barMinimizeBehavior`. `TabsPickerStyle` for a segmented picker that switches views. `controlSize`, `buttonSizing` and `ButtonBorderShape` reset to defaults inside sheets and popovers. Sharper app icons.
- **iPhone Duo (2026-10):** the first folding iPhone, outer and inner display. Bars, status bar and Dynamic Island move to the trailing side; camera and fold are reserved regions; iPhone gets Split View. Duo screenshots are required from April 2027 for apps built with the iOS 27.1 SDK or later (App Store Connect). Rules and frame: `platforms/ios.md` → Frame.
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

Dynamic Type through accessibility sizes, Reduce Transparency (glass goes frosted or opaque), Increase Contrast, Reduce Motion (morphing toned down), Bold Text, Button Shapes, VoiceOver, Voice Control, Full Keyboard Access. On 27, Reduce Transparency or Increase Contrast may need to be off before the slider applies `[knowledge]`, not found on official pages: test all four states (slider fully clear, fully tinted, Reduce Transparency, Increase Contrast). Check white labels on accent fills and accent-colored text: default Blue on white is 3.52:1, Orange 2.31:1 (computed, `platforms/ios.md` → Color). Previews use the increased-contrast value or a darker shade, noted in Build Notes.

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

License: Apple Design Resources License §2A allows mockups of UIs for software that runs only on Apple OSes; §2B forbids website content and embedding in software. The HIG bans symbols in app icons, logos or any trademarked use. So SF Symbols appear only in local, design-only mockups of Apple-platform apps, never on a public web page, in a web build, or on Android or Windows. Anywhere else a design-only preview of an iOS screen follows `craft/icons.md` → Previews with the stand-in named in `platforms/ios.md` → Icons and fonts in previews, labelled as a stand-in, never Material Symbols drawn as if they were the iOS set. The SF Symbols app's own license was not read: treat its terms as `[knowledge]`.

## App icons

Layered icon from Icon Composer, rendered in Default, Dark, Clear and Tinted. Foreground layers on a transparent canvas. Never bake in shadows, gloss or the rounded-rect mask.

## Implementation

- **SwiftUI:** `glassEffect(_:in:)` (default `.regular` in a capsule; `.clear`, `.identity`, `.tint()`, `.interactive()`), `GlassEffectContainer(spacing:)` (glass can't sample glass: group neighbors), `glassEffectID`, `.tabBarMinimizeBehavior(.onScrollDown)`, `.toolbarMinimizationBehavior(.onScrollDown, for: .navigationBar)`, `.tabViewBottomAccessory`.
- **UIKit:** `UIGlassEffect` / `UIGlassContainerEffect` in `UIVisualEffectView`, `cornerConfiguration`, `tabBarMinimizeBehavior`, `UINavigationItem.navigationBarMinimization`, `bottomAccessory`.
- **React Native / .NET MAUI:** native system bars get glass automatically; custom JS or XAML chrome doesn't.
- **Flutter / Compose Multiplatform / web:** imitation only (`platforms/multi-target.md`).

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
