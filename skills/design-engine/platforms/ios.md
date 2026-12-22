# iOS and iPadOS — default look

Verified as of: 2026-12-15. Sources: docs/sources/ios.md (maintainer notes, not installed).

Current: iOS 27 (27.0 shipped 2026-09-14; current 27.2.1) / iPadOS 27, Liquid Glass (27 refinements), iOS and iPadOS 27 UI Kit, SF Symbols 27 · next check 2027-03

App Store SDK minimum: `platforms/ios-build.md` → App Store minimum. Facts marked *(press)* come from secondary reporting: re-verify before encoding numbers.

Contents: When this is the default · Default · Recent changes · Default rules · Foundations · Control metrics · Structure · Native parts · Accessibility settings · Motion · Icons and fonts · Frame · Implementation · Verification tools · UX conventions · Tells

## When this is the default

- `settings.look: native` for iPhone and iPad: SwiftUI, UIKit, and imitation previews for React Native, MAUI, Flutter or web shells of an iOS app.
- Native builds get these looks free from system parts; the numbers here serve design-only previews and custom parts.
- Not covered: macOS (`platforms/macos.md`), watchOS, visionOS, widget and Live Activity layouts.

## Default

Standard SwiftUI/UIKit navigation, bars and controls: the system supplies Liquid Glass, the transparency slider and accessibility adaptations. Brand lives in accent, content, illustration and voice.

Deviate when the app is content-led (media, games, immersive brand) and the user wants a custom shell. Cost: custom bars lose automatic glass, slider response, minimize-on-scroll and accessibility adaptation, and must re-implement all four.

## Recent changes

Release notes, iOS 26 to 27 and iPhone Duo: `platforms/ios-changes.md`. Load only to refresh this file or check a release.

## Default rules

Contract rules (every look): 8 (11 pt floor, text to 200%), 10, 14, 22. The rest are idiom: judged only under a native look (`quality/review/native.md` → Layers). Contract values: `platforms/contract-mobile.md`.

1. Target iOS/iPadOS 27 with Liquid Glass. Name the glass slider state you draw (default tint); check clear, tinted, Reduce Transparency and Increase Contrast.
2. Glass only on the functional layer: bars, tab bar, sidebars, menus, popovers, alerts. Never on rows, cards or backgrounds. Knobs turn to glass only while dragged.
3. Regular glass by default. Clear glass only over photos and video, with a 35% dark dim behind it when the media is bright.
4. Bar glyphs and labels monochrome. Spend the accent on one prominent action and the selected tab.
5. iPhone top level: a floating bottom glass tab bar at every size by default (27), filled symbols, one-word labels. From iOS 27 an iPhone app may opt into a sidebar instead (`sidebar.preferredPlacement = .sidebar` on the tab bar controller ✓ WWDC26 278). Never hide or disable a tab. Search as a tab, in the toolbar (bottom when there is room) or inline. No hamburger, no drawer, avoid the More tab.
6. Toolbar: Back or Close leading, at most one `.prominent` action (Done) trailing, no more than three item groups, title under 15 characters.
7. Top-level screens start with a Large Title (34/41) that collapses to an inline title on scroll.
8. Text in SF Pro text styles at the Large size. Never below 11 pt; never Ultralight, Thin or Light. Text must enlarge to at least 200%. Apply the HIG tracking values in mockups.
9. HIG system colors with their dark and increased-contrast values; semantic backgrounds, grouped set for inset lists.
10. Every tappable element gets a 44 × 44 pt hit area: the touch floor (UX-F1, `craft/ux-rules.md` → Floor). A control may draw smaller, down to 28 × 28 pt, only inside that 44 pt hit area. About 12 pt between bezeled controls, 24 pt around unbezeled ones.
11. Controls are capsules or concentric (inner radius = outer radius − inset). Never hard-code a radius that should nest. Rounded rectangles use the continuous curve (`RoundedCornerStyle.continuous`, `CALayerCornerCurve.continuous`), never a plain circular arc in a native build.
12. Content runs edge to edge under bars. Lift bars with a scroll edge effect, not an opaque or semi-opaque fill (27 press note: `platforms/ios-changes.md`).
13. Sub-tasks go in sheets with a grabber and medium/large detents: Cancel leading, Done trailing, never Cancel, Done and Back together. One sheet at a time.
14. Lay out by size class, never by device or orientation. iPhone apps resize on 27. iPad: top tab bar or sidebar-adaptable navigation, split views; inactive windows look distinct (`appearsActive` lets custom chrome dim).
15. iPhone Duo: tab bar, toolbar, status bar and Dynamic Island on the trailing side (outer display; inner in landscape). Keep content clear of the camera and fold regions.
16. Draw only current devices from the Frame table. Take insets, Island and corner radius from Apple's bezels or the Simulator; caption any guessed field "approximate frame".
17. SF Symbols only in local, design-only mockups of Apple-platform apps. Never in a public web page, a web build, a logo or an app icon. Elsewhere, a labelled open stand-in.
18. Control heights marked ◌ are approximate: say so in Build Notes until read from the iOS 27 UI Kit.
19. Alerts: title at most two lines, up to three buttons, the cancel button titled "Cancel", "OK" only for a purely informational alert.
20. Segmented controls: about five segments at most on iPhone, equal widths, text or symbols, not mixed. Not for top-level sections (tab bar).
21. Switches only in list rows. Outside a list, a button that toggles.
22. Accent fills under white text and accent-colored text fail 4.5:1 for every default system color but Indigo (Foundations → Color). The contrast floor wins (`core/rules.md` → Floors): a white label on an accent fill is text. Check both; in previews use the increased-contrast value or a darker shade and say so in Build Notes. The tint stays for icons and fills with no text (3:1).

## Foundations

### Type

✓ HIG Typography. SF Pro (variable, dynamic optical sizes; Rounded, Condensed, Expanded; nine weights); SF Mono for code; New York serif allowed. Always text styles, never fixed point sizes in a build (minimum and weights: rule 8). Dynamic Type at Large (default), pt:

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
- Large titles render bold in system bars ◌ (the table lists Regular, Bold as emphasized).
- Prefer Regular, Medium, Semibold, Bold ✓. No tight leading on text of three or more lines.

### Color

✓ HIG Color. Build with semantic system colors (`label`, `secondaryLabel`, `systemBackground`, `secondarySystemBackground`, `tint`) so light, dark and Increase Contrast resolve automatically. Brand accent goes in the app tint.

- System colors Blue, Red, Green, Orange, Yellow, Pink, Purple, Indigo, Teal, Mint, Cyan, Brown and Gray to Gray6 (UIKit `systemGray`…`systemGray6`; SwiftUI `Color.gray` = `systemGray`) ✓, sRGB light / dark / IC light / IC dark: `platforms/ios.tokens.json` → `color`. One table for every Apple OS. Read it only to draw a preview.
- Semantic ✓: `systemBackground` and secondary/tertiary, grouped set for grouped tables; `label`, `secondaryLabel`, `tertiaryLabel`, `quaternaryLabel`, `placeholderText`, `separator`, `opaqueSeparator`, `link`. RGB not published: white background and black label in light mode ◌.
- Custom colors need all four variants, light and dark even for a single-appearance app ✓.
- Contrast ✓ HIG Accessibility: 4.5:1 up to 17 pt, 3:1 at 18 pt or bold, in light and dark. Where HIG's "or bold" is looser than the WCAG large-text size, the floor wins (`core/rules.md` → Floors). Custom foreground and background: aim for 7:1, especially small text (HIG Dark Mode).
- Accent contrast, computed (WCAG 2 formula from the ✓ RGB): on white, Blue 3.52, Red 3.57, Green 2.22, Orange 2.31, Yellow 1.51, Teal 2.16, Mint 2.12, Cyan 2.16, Pink 3.65, Brown 3.53, Purple 4.17, Indigo 5.09. White text on these fills gives the same ratios. Every IC light value reaches 4.54 to 6.12 on white (IC Blue 4.57). Dark Blue on black 6.49. A `.glassProminent` or `.borderedProminent` fill with a white label fails too (rule 22).
- Don't hard-code system color values in a build: they change between releases ✓. Glass has no color of its own: color the background of one primary action, never several controls ✓ HIG Color.

### Materials

✓ HIG Materials. Glass variants: rules 2–3; regular suits text-heavy surfaces (alerts, sidebars, popovers). Small glass (toolbars, tab bars) flips light/dark with the content beneath; larger glass (sidebars) is more opaque. Content layer: ultra-thin, thin, regular (default), thick, with vibrant label, fill and separator colors; no quaternary labels on thin and ultra-thin. Partial-height sheets are inset on glass; at full height they turn opaque and anchor to the screen edge ✓ WWDC25 323.

### Spacing

✓ System layout margins, safe areas, readable-content guides; no published column grid. Control clearance: rule 10. 8 pt rhythm and 16/20 pt margins ◌.

### Shape

✓ Adopting Liquid Glass, HIG Toolbars. Three shapes: fixed, capsule, concentric with the container (radius = parent radius minus padding; `ConcentricRectangle`, `rect(corners:isUniform:)`, `cornerConfiguration`). Anything that may stand alone is concentric with a fallback radius (`.rect(corner: .containerConcentric)`). Toolbar buttons, fields, headers and footers are concentric with bar corners by default. No radius scale in pt is published.
- Capsule radius = half the container height. iPhone: capsules with extra margin near the screen edge; iPad: concentric with the window edge ✓ WWDC25 356. Bordered buttons are capsules by default ✓ WWDC25 323.
- Continuous corners ✓ API: rule 11. HTML previews: CSS `border-radius` draws a circular arc. Where `corner-shape` is supported, `corner-shape: superellipse(1.38)` with `border-radius` at 1.24 × r approximates it *(secondary, BDEfvox)*. Support ✓ MDN browser-compat-data: Chrome 139+, Safari 27.3 (beta), Firefox preview only. Keep plain `border-radius` as the fallback.

### Density

✓ SwiftUI ControlSize: mini, small, regular, large, extraLarge (most prominent actions, WWDC25 323). In sheets and popovers, `controlSize`, `buttonSizing` and `ButtonBorderShape` reset to defaults (27). The mini switch for grouped forms is a macOS rule (HIG Toggles, macOS section), not iOS.

### Drawing controls

Padding follows the control, not the frame: label centered on both axes; icon and label share one baseline. Text never runs past a control's edges: long labels wrap to a second line in list rows and alerts, truncate with an ellipsis in bars and buttons (`craft/components.md` → Every component, Fit).

## Control metrics

Apple publishes no iOS point heights in text; controls changed dimensions under Liquid Glass. ◌ numbers are pre-26 or model knowledge.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| any tappable control | hit area 44 × 44 pt (touch floor); drawn as small as 28 × 28 inside it | 12 bezeled, 24 unbezeled | n/a | n/a | 44 | ✓ HIG Accessibility, Buttons |
| button sizes | mini, small, regular, large, extraLarge | look up | n/a | n/a | 44 | ✓ ControlSize (sizes only), WWDC25 323 |
| primary button | `.glassProminent` / `.borderedProminent`, accent fill, 1 per view (rule 4); regular ≈ 44 tall ◌ | 12 sides, 7 top/bottom *(secondary)*: `UIButton.Configuration` default content insets (forum thread, docs/sources/ios.md); Apple gives none; check against a measured reference | capsule or concentric | n/a | 44 | ✓ style · HIG Buttons; height ◌; padding *(secondary)* |
| secondary button | `.glass` / `.bordered`; height ◌ (pre-26 regular ≈ 34, large ≈ 50) | as primary *(secondary)* | capsule ✓ | n/a | 44 | ✓ style, shape · WWDC25 323; height ◌ |
| bar item | symbol, no border ring; glass groups; title kept for overflow | look up | capsule group | bar size ◌ | 44 | ✓ HIG Toolbars, Duo page |
| text / search field | ≈ 34–36 tall ◌ | look up | concentric in bars | n/a | 44 | ✓ shape · HIG Toolbars; height ◌ |
| switch | rule 21; 51 × 31 pre-26 ◌; WebKit form control (not UIKit): 64 × 28 Liquid Glass, 51 × 31 legacy *(first-party, WebKit form controls)* | n/a | capsule | n/a | 44 | ✓ rule · HIG Toggles; UIKit size ◌ |
| slider | knob glass while dragged; size look up; WebKit form control (not UIKit): track 4 thick *(first-party)* | n/a | capsule track | n/a | 44 | ✓ HIG Materials; UIKit size ◌ |
| segmented control | 32 tall pre-26 ◌; changed in 26; count: rule 20 | look up | capsule | n/a | 44 | ✓ change · Adopting Liquid Glass; count · HIG Segmented controls |
| list row | ≥ 44, grows with Dynamic Type | 16 inset ◌ | inset-grouped radius ◌ | n/a | 44 | ✓ rule · HIG Layout |
| menu item | icons on all items of a group or none | n/a | glass menu | n/a | 44 | ✓ HIG Menus |
| tab bar (iPhone) | floating glass capsule; icon above label; height look up | n/a | capsule | filled symbol | 44 | ✓ HIG Tab bars; height ◌ |
| navigation bar | 44 tall ◌ plus large-title area | n/a | concentric | n/a | 44 | ✓ behaviour · HIG Toolbars; height ◌ |
| sheet grabber | 36 × 5 ◌ | n/a | capsule | n/a | n/a | ✓ placement · HIG Sheets; size ◌ |
| home indicator | ≈ 134 × 5, 8 from bottom ◌ | n/a | capsule | n/a | n/a | ◌ |

No native checkbox, radio, chip or tooltip on iOS: use switches, checkmark rows, pickers, and pointer-hover help only ✓ HIG Toggles (chips, tooltip ◌).

### Machine-readable metrics

`platforms/ios.tokens.json` holds these numbers in pt; the rendered probe (`scripts/probe/`) reads its `part` group. Change table and tokens together. Button padding and height tokens are secondary or unverified: the probe reports a miss as Soft with "unconfirmed value", never Hard. Confirm them from the iOS 27 UI Kit or a Simulator measure (open item in docs/sources/ios.md).

No `chip` or `fab` row: iOS has neither. A preview that draws one takes the `button` row and COMFORT's floors, and records the departure (`core/rules.md` → Stance).

## Structure

- **iPhone (compact):** floating tab bar (rule 5; 5 or fewer is a heuristic, the HIG default for customizable tabs; can minimize on scroll), navigation stack with swipe-back, sheets that start inset and grow more opaque, a bottom accessory for a persistent mini player.
- **iPad (regular):** sidebar-adaptable tab view, split view, inspectors, menu bar commands (27 shows a minimal icon set; `labelStyle(.titleAndIcon)` keeps one), pointer and keyboard support.
- **iPhone Duo:** compact on the outer display, regular on the inner; bars on the trailing side; two panes through arrangement views (rule 15, Frame).
- Content extends under bars; respect safe areas and the home indicator. Live Activities and widgets where relevant.

## Native parts

- Top-level sections (iPhone): `TabView` floating tab bar; `Tab(role: .search)` trailing; `Tab(role: .prominent)` for a cart-like action, still visible when the tab bar collapses (27).
- Top-level sections (iPad): top tab bar with `.sidebarAdaptable`; `NavigationSplitView` plus inspector.
- Hierarchy: `NavigationStack` with swipe-back, standard back chevron.
- Actions: glass toolbar groups split by `ToolbarSpacer`; `.buttonStyle(.glass)` / `.glassProminent`. Overflow, pinning and minimize-on-scroll APIs (27 renames): `platforms/ios-build.md` → Toolbar and minimize APIs.
- Sub-task: `.sheet` with detents and grabber. Decision: `.alert`, `confirmationDialog`.
- Anchored choices: `Menu`, context menu, `.popover`.
- Choice in a form: `Toggle`, `Picker`, checkmark rows; segmented `Picker` for a few peers; `TabsPickerStyle` (27) when segments switch views.
- Lists: inset grouped `List`, swipe actions, pull to refresh.
- Search: `.searchable` with scopes and suggestions, or the search tab.
- Two panes on Duo: arrangement views (split or overlay).
- Imagery under sidebars and inspectors: `backgroundExtensionEffect()`.

## Accessibility settings

Dynamic Type through accessibility sizes, Reduce Transparency (glass goes frosted or opaque), Increase Contrast, Reduce Motion (morphing toned down), Bold Text, Button Shapes, VoiceOver, Voice Control, Full Keyboard Access. On 27, Reduce Transparency or Increase Contrast may need to be off before the slider applies ◌ (not on official pages): test all four states of rule 1, slider fully clear and fully tinted.

Review: the nine App Store Accessibility Nutrition Labels (VoiceOver, Voice Control, Larger Text, Dark Interface, Differentiate Without Color Alone, Sufficient Contrast, Reduced Motion, Captions, Audio Descriptions) are the readiness table. Judge each against the app's common tasks; claim a label only when every common task works with that feature ✓.

## Motion

Inherit system motion: `NavigationStack` push and swipe-back, sheets with detents, tab bar minimize on scroll, Liquid Glass morphing (`glassEffectID` inside a `GlassEffectContainer`), context-menu previews, SF Symbols `symbolEffect`, `sensoryFeedback` haptics paired with state changes. Tab switches don't animate content. Springs by default: no bounce for UI, small bounce for quick controls, bouncy only for level-3 moments. API per relationship, Reduce Motion switches and motion tests: `platforms/ios-build.md` → Motion APIs.

## Icons and fonts

- Set ✓: SF Symbols, current release SF Symbols 27 (27.3 beta as of 2026-12-14), over 7,000 symbols, 9 weights, 3 scales. Check the current version at https://developer.apple.com/sf-symbols/ before naming it.
- Use ✓: follow text weight and style. Filled symbols in tab bars, `.fill` variant for selected; no border rings in toolbars; every bar item has a title and a symbol; ellipsis only for overflow. Rendering modes, symbol motion, mirroring and custom glyphs: `platforms/ios-build.md` → SF Symbols in code.
- License ✓ Design Resources License §2A: mockups of UIs for software that runs only on Apple OSes; §2B: no website content, no embedding in software. HIG bans symbols in app icons, logos or trademarked use. The SF Symbols app's own license was not read ◌.
- Where allowed: rule 17. Never in an Android, Windows or other non-Apple product.
- Stand-in ◌: Phosphor (MIT, regular or fill) or Lucide (ISC), labelled "stand-in for SF Symbols" (`craft/icons.md` → Set). Never Material Symbols drawn as if they were the iOS set.
- Font stack: `-apple-system, system-ui, sans-serif`. Load by name only; never host or embed SF Pro or New York.

### App icons

Layered icon from Icon Composer, rendered in Default, Dark, Clear and Tinted. Foreground layers on a transparent canvas. Never bake in shadows, gloss or the rounded-rect mask. 27 icons are sharper.

## Frame

`platforms/ios.preview.md` → Frame, only to draw or check a preview.

## Implementation

`platforms/ios-build.md` → Implementation, only when a native build is asked.

## Verification tools

`platforms/ios-build.md` → Verification tools (native build).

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

Add to Avoid when not chosen.

- **Behavior** (every look): ignoring the home-indicator safe area · custom back buttons that break swipe-back · hard-coded 17 pt fonts instead of text styles · layout keyed on "iPhone vs iPad" instead of size class · controls under 44 pt with no larger hit area · labels clipped or spilling out of buttons.
- **Look** (native look only): custom opaque tab bars · hamburger menu on iPhone · glass on list rows, cards or content · glass on glass · hand-rolled `.ultraThinMaterial` toolbars faking glass · Android-style centered top bar plus left drawer · FAB · baked-in icon gloss or mask · Material chips, outlined text fields or Material Symbols on an iOS screen · Android status bar glyphs or punch-hole on an iPhone frame · a device frame drawn from remembered numbers.
