# Android — default look (Material 3 Expressive)

Verified as of: 2026-12-15. Sources: docs/sources/android.md (maintainer notes, not installed).

Current: Android 17 (API 37, stable 2026-06-16), QPR2 = SDK 37.2 (2026-12-03); Android 18 Beta 1 since 2026-12-04 · Compose Material3 1.5.0 (M3 Expressive, stable 2026-11-18; latest 1.6.0-alpha02) with Jetpack Compose 1.13 (BOM 2026.11.01, Kotlin 2.2+, compileSdk 37.1) · metrics read from androidx-main 4ff154fe (carries 1.6.0-alpha work) · next check 2027-03

Compose Material 2 is deprecated. Android 17 is "Compose-first": new UI APIs only for Compose, Views in maintenance mode.

Contents: When this is the default · Default · What changed vs baseline M3 · Default rules · Foundations · Control metrics · Structure · Native parts · Accessibility settings · Motion · Icons and fonts · Frame · Implementation · Verification tools · UX conventions · Tells

## When this is the default

`settings.look: native` on an Android target: Jetpack Compose with Material3, or a Views, Flutter, Compose Multiplatform or web preview drawn to look like it. Phone first, with the window-class rules for tablets and foldables. Not covered: Wear OS, TV, Auto, or a brand look layered on Material (`references/brands/material-3.md`, `references/brands/google-expressive.md`).

## Default

`MaterialExpressiveTheme` with dynamic color, the expressive motion scheme and stock components. Brand enters through a seed color (dynamic color on, brand fallback when unavailable), type choice, shape emphasis and content.

Deviate:
- Dense productivity or data screens: `MotionScheme.standard()` and baseline (non-emphasized) type. Expressive overshoot hurts scanning.
- A brand that must not shift with wallpaper: disable dynamic color, generate a fixed scheme from the brand seed. Cost: the app stops matching the user's system palette.

## What changed vs baseline M3

Expressive changes and vendor evidence: `platforms/android-changes.md`. Load only to refresh this file or check a release.

## Default rules

Contract rules (every look): 6, 15, 18. The rest are idiom: judged only under a native look (`quality/review/native.md` → Layers). Contract values: `platforms/contract-mobile.md`.

1. Theme with `MaterialExpressiveTheme`: dynamic color on, a seed-generated fallback scheme, `MotionScheme.expressive()`; `standard()` on dense data screens.
2. Color only through roles. Separate layers with `surface` and `surfaceContainerLowest…Highest`, not drop shadows. Shadows only where the component has one (FAB, menu, nav bar Level2).
3. Type on the M3 ramp in the system sans. Emphasized weights only for hero or selected moments. Running text stays within the Android measure (`MEASURE.maxChBy.android`, `scripts/slop-scan.mjs --tables`) ✓. No height or line count tied to Roboto metrics: from Android 18 the OEM can change the system sans.
4. Corners only from the scale: 4 · 8 · 12 · 16 · 20 · 28 · 32 · 48 · full.
5. Spacing on the 4 dp scale; 2, 6, 10 and 14 only inside components. 16 dp side insets on compact width.
6. Every tappable element gets a 48 × 48 dp target, even when its visual is 32 or 40.
7. Default button: 40 dp full-round pill, Label Large. Sized expressive buttons (XS 32 · S 40 · M 56 · L 96 · XL 136) take their own padding, icon and label from Control metrics.
8. A button's icon matches its size token: 18 in the default button (`ButtonDefaults`; token 20, open item in docs/sources/android.md), 20 in XS and S, 24 in M, 32 in L, 40 in XL.
9. Compact width: 64 dp short navigation bar, 3–5 destinations, 56 × 32 pill indicator in `secondaryContainer`. Medium width and up: 96 dp collapsed wide navigation rail. Tabletop posture or compact height: short bar with horizontal items.
10. Top app bar small with a Title Large title; medium or large flexible for roots with a big title (heights: Control metrics).
11. Lists: rows, insets, icons and avatars per Control metrics → List item. Grouped expressive lists: 4 dp item corners, 16 dp group, 2 dp gaps.
12. Text fields filled or outlined, metrics per Control metrics.
13. Dialogs with actions trailing; dialog and bottom sheet metrics per Control metrics.
14. One FAB at most per screen: 56 dp, corner 16, end side above the nav bar. A floating toolbar (64 dp, full corners) where several actions belong together.
15. Draw edge-to-edge: transparent status bar and gesture area, content padded by the insets, nothing tappable in the gesture inset. Inset sizes come from the device, never memory.
16. Icons: Material Symbols, one style per product, 24 dp, FILL 1 for selected.
17. Motion: springs, not durations. Where springs can't run (web previews, Views transitions, CSS), use the easing and duration tokens in Foundations → Easing and durations. Under "remove animations" everything jumps to its end.
18. Never lock orientation or resizability; check layouts at 600, 840, 1200 and 1600 dp wide and on both sides of 480 and 900 dp tall. Predictive back is on: back gestures preview the destination.

## Foundations

Components take color roles, type and shape from the theme, never raw values.

### Type

sp, size/line height; weights R 400 · M 500 · B 700 ✓ `T:TypeScaleTokens`, `T:TypefaceTokens`

| style | L | M | S | weight | emphasized |
|---|---|---|---|---|---|
| Display | 57/64 (−0.25) | 45/52 | 36/44 | R | M |
| Headline | 32/40 | 28/36 | 24/32 | R | M |
| Title | 22/28 R | 16/24 M (+0.15) | 14/20 M (+0.1) | as shown | M · B · B |
| Body | 16/24 (+0.5) | 14/20 (+0.25) | 12/16 (+0.4) | R | M |
| Label | 14/20 (+0.1) | 12/16 (+0.5) | 11/16 (+0.5) | M | B |

Emphasized styles change weight only, never size or line height. `WeightSemibold` 600 exists but the ramp doesn't use it. Family tokens `Brand` and `Plain` = `FontFamily.SansSerif` (Roboto on Pixel); variable family "Roboto Flex".

### Spacing

✓ `T:MeasurementTokens`: 0 · 2 · 4 · 6 · 8 · 10 · 12 · 14 · 16 · 20 · 24 · 32 · 36 · 40 · 48 · 56 · 64 · 72 dp. Base unit 4.

### Shape

✓ `T:ShapeTokens`, `C:Shapes`: none 0 · extraSmall 4 · small 8 · medium 12 · large 16 · largeIncreased 20 · extraLarge 28 · extraLargeIncreased 32 · extraExtraLarge 48 · full. All are `Shapes()` slots. Expressive adds a 35-shape library; components morph (buttons square up when pressed).

### Elevation

✓ `T:ElevationTokens`: Level0 0 · 1 = 1 · 2 = 3 · 3 = 6 · 4 = 8 · 5 = 12 dp. Shown mainly as a tonal overlay; shadow only on components whose spec has one.

### Color

✓ `C:ColorScheme`, `C:MaterialTheme`. Roles only in components (`primaryContainer`, `surfaceContainerLow…Highest` and the rest), never raw hex.
- Roles: primary/secondary/tertiary with on-, container and on-container; inversePrimary; background; surface, surfaceVariant, surfaceTint, inverseSurface, inverseOnSurface; surfaceBright, surfaceDim, surfaceContainerLowest / Low / default / High / Highest; error set; outline, outlineVariant, scrim; primaryFixed, primaryFixedDim, onPrimaryFixed, onPrimaryFixedVariant (same for secondary, tertiary).
- Five key colors, each a 13-tone palette (HCT). Dynamic color on Android 12+, with a fallback. Expressive default scheme: `expressiveLightColorScheme()`; containers more vibrant.
- QPR2 adds wallpaper styles Neutral, Soft, Bright, Bold and a hue slider: dynamic palettes vary more. Check contrast on all four.

### Pointer sizing

Touch sizing everywhere by default; mouse-precision sizing is off: `platforms/android-parts.md` → Pointer sizing.

### Springs

✓ `T:StandardMotionTokens`, `T:ExpressiveMotionTokens`, damping / stiffness: `platforms/android.tokens.json` → `motion.spring`. Standard spatial springs are critically damped (0.9); expressive spatial springs have lower damping and overshoot; effects springs (1.0) are the same in both schemes.

### Easing and durations

✓ `T:MotionTokens`, fallback only (rule 17): eight cubic-bezier curves (emphasized, emphasized decelerate and accelerate, standard, standard decelerate and accelerate, legacy, linear) and durations short 50 to extra long 1000 ms: `platforms/android.tokens.json` → `motion.easing`, `motion.duration`. Read them only when springs can't run.

### Window size classes

Breakpoints: Structure (✓ `W:WindowSizeClass`, lower bounds).

## Control metrics

dp. Native builds use the stock components; previews copy these. ✓ = androidx source; ◌ = model knowledge.

- Padding follows the control, not the frame: icon and label vertically centered on one line; never shrink side padding to fit a longer label.
- Text never runs past a control's edges. Buttons and chips truncate with an ellipsis or the layout gives them room; list items wrap to their two- or three-line size (`craft/components.md` → Every component, Fit).

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Button, default (filled, tonal, outlined, text) | 40, min width 58 | 24 sides, 8 top/bottom; 16 on the icon side; text button 12 (16 end with icon) | full | 18 (`ButtonDefaults`; token 20, conflict), gap 8 | 48 | ✓ `C:Button`, `T:BaselineButtonTokens` |
| Button XS | 32 | 12 sides, gap 4 | full, or square 12; pressed 8 | 20 | 48 | ✓ `T:ButtonXSmallTokens` |
| Button S | 40 | 16 sides, gap 8 | full, or square 12; pressed 8 | 20 | 48 | ✓ `T:ButtonSmallTokens` |
| Button M | 56 | 24 sides, 16 vertical, gap 8 | full, or square 16; pressed 12 | 24 | - | ✓ `T:ButtonMediumTokens` |
| Icon button XS / S / M / L / XL | 32 / 40 / 56 / 96 / 136 | default 6 / 8 / 16 / 32 / 48 each side; narrow 4 / 4 / 12 / 16 / 32; wide 10 / 14 / 24 / 48 / 72 | full, or square 12 / 12 / 16 / 28 / 28 | 20 / 24 / 24 / 32 / 40 | 48 | ✓ `T:IconButton*Tokens`, `C:IconButton` |
| FAB S / baseline / M / L | 40 / 56 / 80 / 96 | - | 12 / 16 / 20 / 28 | 24 / 24 / 28 / 36 | - | ✓ `T:Fab*Tokens` |
| Text field (filled, outlined) | min 56, min width 280 | 16 horizontal; 4 above supporting text | filled 4 top corners; outlined 4 | 24 | - | ✓ `C:TextFieldDefaults`, `T:*TextFieldTokens` |
| Text field indicator | filled 1, focused 2; outlined 1, focused 2 (token 3) | - | - | - | - | ✓ conflict, open item in docs/sources/android.md |
| Checkbox | box 18, stroke 2 | - | 2 | check 18 | state layer 40; 48 | ✓ `T:CheckboxTokens`, `C:Checkbox` |
| Radio button | 20 | - | full | - | state layer 40; 48 | ✓ `T:RadioButtonTokens`, `C:RadioButton` |
| Switch | track 52 × 32, outline 2; thumb 16 off, 24 on, 28 pressed | - | full | thumb icon 16 | state layer 40; 48 | ✓ `T:SwitchTokens`, `C:Switch` |
| Slider (expressive) | track 16; handle 4 × 44 (2 wide pressed); 6 gap round the handle; stop dot 4 | - | track full | - | - | ✓ `T:SliderTokens` |
| Chip (assist, filter, suggestion) | 32 | 16 sides without icon; 8 on the icon side; icon-label gap 8 | 8 | 18 | 48 | ✓ `C:Chip`, `T:*ChipTokens` |
| Chip, input | 32 | start 4 with avatar or no leading icon, else 8; end 8 with trailing icon, else 4; gap 8 | 8 | 18; avatar 24 | 48 | ✓ `C:Chip`, `T:InputChipTokens` |
| List item | 56 / 72 / 88 (1 / 2 / 3 lines) | 16 sides; 8 top/bottom (12 for 3 lines); 16 gap to leading and trailing | baseline none; expressive 4, selected or pressed 16; container 16; segmented gap 2 | 24 baseline, 20 expressive; avatar 40; image 56 | - | ✓ `T:ListTokens`, `C:ListItem` |
| Menu | width 112–280; 48 from screen edge vertical, 8 horizontal | 8 vertical | 4; elevation Level2 | - | - | ✓ `C:Menu`, `T:StandardMenuTokens` |
| Menu item | 48 | 12 horizontal; icon-text gap 8 | - | 24; expressive (segmented) 20 | - | ✓ `C:Menu`, `T:ListTokens`, `T:SegmentedMenuTokens` |
| Tabs, primary | 48 text only; 72 icon + text (token 64) | 16 horizontal | indicator 3 tall, 3 corner | 24 | - | ✓ `T:PrimaryNavigationTabTokens`, `C:Tab` |
| Tabs, secondary | 48 | 16 | indicator 2 tall | 24 | - | ✓ `T:SecondaryNavigationTabTokens` |
| Top app bar, small / center | 64 | 4 leading and trailing; avatar 32 | none | 24 | 48 | ✓ `T:AppBarSmallTokens` |
| Top app bar, medium flexible | 112 (136 with subtitle) | - | none | 24 | - | ✓ `T:AppBarMediumFlexibleTokens` |
| Top app bar, large flexible | 120 (152 with subtitle) | - | none | 24 | - | ✓ `T:AppBarLargeFlexibleTokens` |
| Short navigation bar (Expressive default) | 64 | vertical item: indicator 56 × 32, 4 icon-label gap; horizontal item: indicator 40 tall, 16 sides | none; indicator full, `secondaryContainer` | 24 | - | ✓ `T:NavigationBarTokens`, `C:ShortNavigationBar` |
| Wide navigation rail, collapsed | 96 wide (narrow 80); 44 top space; items 4 apart | item 64 tall (56 short), indicator 16 sides | none; indicator `secondaryContainer` | 24 | - | ✓ `T:NavigationRailCollapsedTokens`, `T:NavigationRailColorTokens` |
| Floating toolbar | 64 (64 wide vertical) | 8 inner sides, 4 between; 16 from screen edge (24 vertical) | full | 24 (its icon buttons, S) | - | ✓ `T:FloatingToolbarTokens`, `T:IconButtonSmallTokens` |
| Search bar | 56 | 16 sides; 16 icon-text gap | full | 24; avatar 30 | 48 | ✓ `T:SearchBarTokens` |
| Dialog | width 280–560 dp | 24 all round; 16 under icon and title; 24 under text; 8 between buttons | 28 dp | 24 | - | ✓ `C:AlertDialog`, `T:DialogTokens` |
| Bottom sheet | max width 640 dp; peek 56 | handle 32 × 4, 22 above and below | 28 top | - | - | ✓ `C:SheetDefaults`, `T:SheetBottomTokens` |
| Snackbar | 48 (68 two lines); max width 600 | 16 start, 8 on the action side, 14 vertical; `SnackbarHost` overload adds 12 outside | 4 | 24 | - | ✓ `C:Snackbar`, `T:SnackbarTokens` |
| Progress, linear | 4 (10 large); wave amplitude 3, wavelength 40 (20 indeterminate); 4 track gap; stop dot 4 | - | full | - | - | ✓ `T:LinearProgressIndicatorTokens` |
| Progress, circular | 40 (48 large), stroke 4; wave amplitude 1.6, wavelength 15 | - | full | - | - | ✓ `T:CircularProgressIndicatorTokens` |
| Badge | dot 6; large 16 | - | full | - | - | ✓ `T:BadgeTokens` |
| Divider | 1; list dividers inset 16 | - | - | - | - | ✓ `T:DividerTokens` |
| Touch target | 48 × 48, every clickable `Surface` (button, chip, FAB, card), checkbox, radio, switch, icon button | - | - | - | 48 | ✓ `C:InteractiveComponentSize` (`LocalMinimumInteractiveComponentSize`), Accessibility guide |

- Less common parts (Button L and XL, split button, connected button group, segmented button, extended FAB, legacy navigation bar, expanded rail, docked toolbar, tooltips, loading indicator): `platforms/android-parts.md`, only when drawn.
- Outlined button stroke: 1 for XS–M, 2 for L, 3 for XL ✓. Button labels ✓: Label Large (default, XS, S), Title Medium (M), Headline Small (L), Headline Large (XL).
- Active indicator ✓ `T:NavigationBarTokens`, `T:NavigationRailColorTokens`: `secondaryContainer`; active icon `onSecondaryContainer`, inactive `onSurfaceVariant` (nav bar and rail).

**Label styles** ✓ `T:*Tokens` (`TypographyKeyTokens`), `C:AppBar`, `C:Menu`, `C:ShortNavigationBar`

| part | style |
|---|---|
| Chips (all four) | Label Large |
| Tabs, primary and secondary | Title Small |
| Short nav bar items | Label Medium |
| Nav rail items | Label Medium; expanded (horizontal) Label Large |
| Dialog | headline Headline Small · body Body Medium · actions Label Large |
| Top app bar small / center | title Title Large · subtitle Label Medium |
| Top app bar medium flexible | title Headline Medium · subtitle Label Large |
| Top app bar large flexible | title Display Small · subtitle Title Medium |
| Snackbar | text Body Medium · action Label Large |
| Menu item | Label Large; expressive (segmented) Body Large |
| List item | headline Body Large · supporting Body Medium · overline and trailing text Label Small · avatar letter Title Medium |
| Search bar | input and supporting Body Large |

- A part not listed: look it up (`core/research.md` → Missing facts) or draw it as approximate.

### Machine-readable metrics

`platforms/android.tokens.json` holds these numbers in dp; the rendered probe (`scripts/probe/`) reads its `part` group. Change table and tokens together. A token with status secondary or unverified is ◌ in the table: the probe reports a miss as Soft with "unconfirmed value".

## Structure

| window class | width | navigation |
|---|---|---|
| Compact | < 600 dp | short navigation bar (3–5 destinations, stacked items), FAB where a primary action exists |
| Medium | 600–839 dp | collapsed wide navigation rail; short bar with horizontal items in tabletop posture or compact height |
| Expanded | 840–1199 dp | wide navigation rail (expanded rail replaces the drawer), list-detail |
| Large / Extra-large | 1200–1599 / ≥ 1600 dp | wide rail + list-detail or supporting pane (needs `supportLargeAndXLargeWidth = true`) |

Height classes ✓ `WindowSizeClass`: compact < 480, medium 480–899, expanded ≥ 900 dp. Checks: rule 18.

`NavigationSuiteScaffold` picks this by default. Older `NavigationBar`, `NavigationRail` and `NavigationDrawer` remain, but the code steers to the short bar and wide rail. Handle fold posture and avoid the hinge.

- **Adaptive is mandatory:** at target 37 on sw ≥ 600 dp, Android 17 ignores orientation, resizability and aspect-ratio opt-outs (games exempt).
- **Edge-to-edge is mandatory:** enforced from target 35; at target 36 on Android 16+ the opt-out is disabled (rule 15).
- **Predictive back is on:** at target 36 on Android 16+ the system back-to-home, cross-task and cross-activity animations run by default and `onBackPressed` is not called.

## Native parts

- Top-level navigation: `NavigationSuiteScaffold` (short bar, or wide rail by window class).
- Screen title and actions: `TopAppBar`, `MediumFlexibleTopAppBar`, `LargeFlexibleTopAppBar`.
- Primary action: `FloatingActionButton` / `ExtendedFloatingActionButton`, FAB menu; grouped actions: `HorizontalFloatingToolbar` or docked toolbar.
- Related buttons: `ButtonGroup`, connected button group; action plus options: `SplitButton`; on/off button: toggle buttons.
- Choice: `SegmentedButton`, chips, `Switch`, `Checkbox`, `RadioButton`.
- Temporary task: `ModalBottomSheet`, `AlertDialog` / `BasicAlertDialog`.
- Anchored transient: `DropdownMenu` (selectable and checkable items), tooltips.
- Search: slot `SearchBar` (`AppBarWithSearch` is experimental).
- Progress: wavy linear and circular indicators; `LoadingIndicator` (experimental).
- Time: `VibrantTimePickerDialog`. Lists: expressive and segmented `ListItem`. Media rows: `Carousel`.
- Multi-pane: `ListDetailPaneScaffold`, `SupportingPaneScaffold`.

## Accessibility settings

Font scale (to 200%, non-linear), OEM system font (Android 18), display size, TalkBack, Switch Access, color correction and high-contrast text, remove animations (motion schemes must collapse), dark theme.

Review: Core app quality and Adaptive app quality test IDs are the readiness table ✓. Enforced by target SDK, whatever the look: 35 draws edge-to-edge; 36 removes the opt-out and stops calling `onBackPressed`; 37 ignores orientation and resize locks at sw ≥ 600 dp, games exempt ✓.

## Motion

Inherit Navigation transitions, predictive back (system back-to-home and cross-activity animations) and Material components, which read the theme's `MotionScheme`.

- `MotionScheme.expressive()` (theme default, overshoot) or `MotionScheme.standard()` (higher damping). Per screen by level: standard on operating and reading screens, expressive on browsing and moment screens of brand-led apps.
- Spatial springs for position, size, shape; effects springs for color and opacity. Values: Foundations → Springs.
- Springs stay the default. Where they can't run, use Foundations → Easing and durations (rule 17).
- API per relationship, Remove animations behavior and tests: `platforms/android-build.md` → Motion APIs.

## Icons and fonts

- Icons: Material Symbols, Outlined, Rounded or Sharp (no separate Filled font: FILL 1). One style for the whole product. Material Icons classic is no longer updated ✓.
- Axes ✓: FILL 0–1 · wght 100–700 · GRAD −50 to 200 · opsz 20–48. Preferred size 24 dp. Selected: `FILL 1`, with the selection indicator. Mirroring: follow the RTL flag.
- Android screens use Material Symbols even when the iOS target in the same project uses SF Symbols (`craft/icons.md` → Set).
- License ✓: Apache 2.0. Fine in HTML previews and mockups; keep the NOTICE when redistributing files. No stand-in needed.
- Web loading: Google Fonts css2 `family=Material+Symbols+Outlined`, ligature names, `icon_names` subsetting, `display=block` to hide ligature text.
- Font stack: `Roboto, "Roboto Flex", sans-serif`, by name only. Roboto's license was not checked in this run.

## Frame

`platforms/android.preview.md` → Frame, only to draw or check a preview.

## Implementation

`platforms/android-build.md` → Implementation, only when a native build is asked.

## Verification tools

`platforms/android-build.md` → Verification tools (native build).

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** top app bar title, system and predictive back, short navigation bar (compact) or wide rail (medium and up), drawer for many destinations.
- **Signifiers:** filled, tonal, outlined and text button hierarchy; state layers and ripple on every interactive surface.
- **Dialog buttons:** actions trailing-aligned, confirming action last, dismissive before it. The button names the action.
- **Destructive:** prefer acting at once with a Snackbar Undo. A dialog only for irreversible actions, with the verb on the button.
- **Undo:** Snackbar with an Undo action. Predictive back never discards input without a prompt.
- **Settings apply model:** preferences apply immediately. No Save button.
- **Shortcuts:** keyboard shortcuts on large screens and ChromeOS, listed in the Keyboard Shortcuts Helper.
- **Feedback:** state layers, haptics, a loading indicator for waits over about 1 s.

## Tells

Add to Avoid when not chosen.

- **Behavior** (every look): ignored insets, no edge-to-edge · layouts fixed to Roboto glyph metrics · labels clipped or spilling out of buttons and chips.
- **Look** (native look only): iOS-style back chevrons and iOS sheets everywhere · hard-coded hex instead of color roles · ignoring dynamic color with no reason · tween animations with linear easing · bouncy expressive springs on dense data tables · FAB on every screen · bottom nav with more than 5 items · drawer as primary nav on wide windows · Material 2 components mixed with M3 · iOS Dynamic Island, home indicator or iOS status glyphs on an Android frame · a device frame drawn from remembered numbers · button icons that don't match the button size's token (rule 8) · the 80 dp baseline navigation bar drawn as the Expressive default.
