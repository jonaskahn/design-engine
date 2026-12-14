# iOS — default look

Verified as of 2026-12-14 · iOS 27 (27.2.1) / iPadOS 27, Liquid Glass (27 refinements), iOS and iPadOS 27 UI Kit, SF Symbols 27 · next check 2027-03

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
- *(secondary)* Developer forum, UIButton.Configuration default content insets (a user's answer, not Apple staff): https://developer.apple.com/forums/thread/733541

## When this is the default
- `settings.look: native` for iPhone and iPad targets: SwiftUI, UIKit, and imitation previews for React Native, MAUI, Flutter or web shells of an iOS app.
- Native builds use the system parts and get these looks for free; the numbers here are for design-only previews and custom parts.
- Not covered: macOS (`design/macos.md`), watchOS, visionOS, widgets and Live Activities layouts.

## Default rules
1. Target iOS/iPadOS 27 with Liquid Glass. Name the glass slider state you draw (default tint) and check clear, tinted, Reduce Transparency and Increase Contrast.
2. Glass only on the functional layer: bars, tab bar, sidebars, menus, popovers, alerts. Never on rows, cards or backgrounds. Knobs turn to glass only while dragged.
3. Regular glass by default. Clear glass only over photos and video, with a 35% dark dim behind it when the media is bright.
4. Bar glyphs and labels monochrome. Spend the accent on one prominent action and the selected tab.
5. iPhone top level: a floating bottom glass tab bar with filled symbols, one-word labels, search as the trailing tab. No hamburger, no drawer, avoid the More tab.
6. Toolbar: Back or Close leading, at most one `.prominent` action (Done) trailing, no more than three item groups, title under 15 characters.
7. Top-level screens start with a Large Title (34/41) that collapses to an inline title on scroll.
8. Text in SF Pro text styles at the Large size. Never below 11 pt. Apply the HIG tracking values in mockups.
9. HIG system colors with their dark and increased-contrast values; semantic backgrounds, grouped set for inset lists.
10. Every tappable element gets a 44 × 44 pt hit area, never below 28 × 28. About 12 pt between bezeled controls, 24 pt around unbezeled ones.
11. Controls are capsules or concentric (inner radius = outer radius − inset). Never hard-code a radius that should nest.
12. Content runs edge to edge under bars. Lift bars with a scroll edge effect, not an opaque or semi-opaque fill.
13. Sub-tasks go in sheets with a grabber and medium/large detents: Cancel leading, Done trailing, never Cancel, Done and Back together.
14. Lay out by size class, never by device or orientation. iPhone apps resize on 27. iPad: top tab bar or sidebar-adaptable navigation, split views.
15. iPhone Duo: tab bar, toolbar, status bar and Dynamic Island on the trailing side (outer display; inner in landscape). Keep content clear of the camera and fold regions.
16. Draw only current devices from the Frame table. Take insets, Island and corner radius from Apple's bezels or the Simulator; caption any guessed field "approximate frame".
17. SF Symbols only in local, design-only mockups of Apple-platform apps. Never in a public web page, a web build, a logo or an app icon. Elsewhere, a labelled open stand-in.
18. Control heights marked ◌ are approximate: say so in Build Notes until read from the iOS 27 UI Kit.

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

- Grays, light / dark ✓: Gray 142,142,147 / same · Gray2 174,174,178 / 99,99,102 · Gray3 199,199,204 / 72,72,74 · Gray4 209,209,214 / 58,58,60 · Gray5 229,229,234 / 44,44,46 · Gray6 242,242,247 / 28,28,30.
- Semantic ✓: `systemBackground` and secondary/tertiary, grouped set for grouped tables; `label`, `secondaryLabel`, `tertiaryLabel`, `quaternaryLabel`, `placeholderText`, `separator`, `opaqueSeparator`, `link`. Their RGB values are not on the page: white background and black label in light mode ◌.
- Custom colors need all four variants, light and dark even for a single-appearance app ✓.
- Contrast ✓ HIG Accessibility: 4.5:1 up to 17 pt, 3:1 at 18 pt or bold.

**Materials** ✓ HIG Materials. Glass variants: regular (most system parts, text-heavy surfaces: alerts, sidebars, popovers) and clear (over rich media only, 35% dark dim over bright content). Small glass (toolbars, tab bars) flips light/dark with the content beneath; larger glass (sidebars) is more opaque. Content layer: ultra-thin, thin, regular (default), thick, with vibrant label, fill and separator colors; no quaternary labels on thin and ultra-thin.

**Spacing** ✓: system layout margins, safe areas, readable-content guides; no published column grid. 12 pt around bezeled controls, 24 pt around unbezeled (HIG Accessibility). 8 pt rhythm and 16/20 pt margins ◌.

**Shape** ✓ Adopting Liquid Glass, HIG Toolbars: concentric with the container (`ConcentricRectangle`, `rect(corners:isUniform:)`, `cornerConfiguration`). Toolbar buttons, fields, headers and footers are concentric with bar corners by default. No radius scale in pt is published; capsules for bar and glass buttons ◌.

**Density** ✓ SwiftUI ControlSize: mini, small, regular, large, extraLarge. A mini switch keeps grouped-form rows uniform (HIG Toggles).

## Control metrics

Apple publishes no iOS point heights in text; controls changed dimensions under Liquid Glass. Numbers below marked ◌ are pre-26 or model knowledge.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| any tappable control | hit area 44 × 44 pt, absolute min 28 × 28 | 12 bezeled, 24 unbezeled | n/a | n/a | 44 | ✓ HIG Accessibility, Buttons |
| button sizes | mini, small, regular, large, extraLarge | look up | n/a | n/a | 44 | ✓ ControlSize (sizes only) |
| primary button | `.glassProminent` / `.borderedProminent`, accent fill, 1–2 per view; regular ≈ 44 tall ◌ | 12 sides, 7 top/bottom *(secondary)*: `UIButton.Configuration` default content insets, per the developer forum thread in Sources; Apple's text gives none. Check against a measured reference | capsule or concentric | n/a | 44 | ✓ style · HIG Buttons; height ◌; padding *(secondary)* |
| secondary button | `.glass` / `.bordered`; height ◌ (pre-26 regular ≈ 34, large ≈ 50) | as primary *(secondary)* | capsule | n/a | 44 | ✓ style; height ◌; padding *(secondary)* |
| bar item | symbol, no border ring; glass groups; title kept for overflow | look up | capsule group | bar size ◌ | 44 | ✓ HIG Toolbars, Duo page |
| text / search field | ≈ 34–36 tall ◌ | look up | concentric in bars | n/a | 44 | ✓ shape · HIG Toolbars; height ◌ |
| switch | regular and mini; 51 × 31 pre-26 ◌ | n/a | capsule | n/a | 44 | ✓ behaviour · HIG Toggles; size ◌ |
| slider | knob glass while dragged; size look up | n/a | capsule track | n/a | 44 | ✓ HIG Materials; size ◌ |
| segmented control | 32 tall pre-26 ◌; changed in 26 | look up | capsule | n/a | 44 | ✓ change · Adopting Liquid Glass |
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
  "verified": "2026-12-14",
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
`button` row and COMFORT's floors, and records the departure (`kernel/rules.md` → Stance).

## Frame

Mark the screen element `data-platform="ios"` and `data-device="<name>"`. Rules: `apps/mobile/devices.md`. Pixel counts are ✓ from Apple spec and compare pages; pt is px ÷ scale with @3x iPhone and @2x iPad ◌. Safe-area insets, status bar, Dynamic Island and screen corner radius are not published in text: read them from the bezels or the Simulator.

| device | points | safe area / insets | screen corner | status |
|---|---|---|---|---|
| iPhone 18 Pro | 402 × 874 (1206 × 2622 px) | look up | look up | px ✓ · pt ◌ |
| iPhone 18 Pro Max | 440 × 956 (1320 × 2868 px) | look up | look up | px ✓ · pt ◌ |
| iPhone Duo, outer 5.4″ | 466 × 678 if @3x (1398 × 2034 px) | look up | look up | px ✓ · scale ◌ |
| iPhone Duo, inner 7.6″ | 626 × 890 if @3x (1878 × 2670 px, 430 ppi) | look up | look up | px ✓ · scale ◌ |
| iPhone Air | look up | look up | look up | lineup ✓ |
| iPhone 17 | 402 × 874 | look up | look up | *(secondary)* useyourloaf |
| iPhone 17e | look up | look up | look up | lineup ✓ |
| iPad Pro 11 (M5) | 1210 × 834 (2420 × 1668 px) | look up | look up | px ✓ · pt ◌ |
| iPad Pro 13 (M5) | 1376 × 1032 (2752 × 2064 px) | look up | look up | px ✓ · pt ◌ |
| iPad Air 11 (M4), iPad (A16) | 1180 × 820 (2360 × 1640 px) | look up | look up | px ✓ · pt ◌ |
| iPad Air 13 (M4) | 1366 × 1024 (2732 × 2048 px) | look up | look up | px ✓ · pt ◌ |
| iPad mini (A20 Pro) | 1158 × 756 (2316 × 1512 px) | look up | look up | px ✓ · pt ◌ |

- No plain iPhone 18 exists. iPhone 17 safe area 62/34 and status bar 54 are *(secondary)* and do not carry to 18 Pro: its Dynamic Island is smaller.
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
- Actions: toolbar groups (`ToolbarSpacer`), `.visibilityPriority(.high)`, `ToolbarOverflowMenu`, `.topBarPinnedTrailing`.
- Minimize on scroll: `tabBarMinimizeBehavior(.onScrollDown)`, `toolbarMinimizeBehavior(.onScrollDown, for: .navigationBar)`.
- Persistent mini player: `bottomAccessory` / `UITabAccessory`.
- Sub-task: `.sheet` with detents and grabber. Decision: `.alert`, `confirmationDialog`.
- Anchored choices: `Menu`, context menu, `.popover`.
- Choice inside a form: `Toggle`, `Picker`, checkmark rows; segmented `Picker` for a few peers.
- Lists: inset grouped `List`, swipe actions, pull to refresh.
- Search: `.searchable` with scopes and suggestions, or the search tab.
- Two panes on Duo: arrangement views (split or overlay).
- Imagery under sidebars: `backgroundExtensionEffect()`.

## Open items
- Button and icon-button padding and height under iOS 27: the metrics block above holds 12 / 7 pt *(secondary)* and 44 pt ◌. Measure a `.bordered` and a `.glassProminent` button at the default Dynamic Type size in the Simulator or read the iOS 27 UI Kit, then mark them ✓.
- iOS 27 point heights for nav bar, tab bar, fields, switch, slider, segmented control, row, grabber, status bar, home indicator: read from the iOS 27 Figma kit or the Simulator.
- @3x / @2x scale factors behind every derived pt size; the Duo inner display (430 ppi) may use another scale.
- 18 Pro and Duo safe areas, status bar, Dynamic Island size, screen corner radius: only in bezel art or the Simulator.
- iPhone Air and 17e geometry: not in this check. iPad mini px was read from the compare table by position: confirm.
- SF Symbols app license text; HIG still names SF Symbols 7 as the latest feature set while the download says 27.
- 26.1 Clear/Tinted toggle and how the 27 slider interacts with Reduce Transparency and Increase Contrast: not found on official pages.
- iOS 27.1 and 27.2 release dates; whether an iOS 27.3 beta exists.
