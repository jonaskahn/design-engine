# Android — default look

Verified as of 2026-12-15 · Android 17 (API 37), QPR2 = SDK 37.2 · Compose Material3 1.5.0 (M3 Expressive; latest 1.6.0-alpha02) · Compose 1.13, BOM 2026.11.01 · metrics read from androidx-main 4ff154fe (carries 1.6.0-alpha work) · next check 2027-03

## Sources
- Compose Material3 releases: https://developer.android.com/jetpack/androidx/releases/compose-material3
- Compose Nov 2026 release: https://developer.android.com/blog/posts/jetpack-compose-november-2026-release
- Material 3 in Compose: https://developer.android.com/develop/ui/compose/designsystems/material3
- Window size classes: https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes
- `W:WindowSizeClass`: https://github.com/androidx/androidx/blob/androidx-main/window/window-core/src/commonMain/kotlin/androidx/window/core/layout/WindowSizeClass.kt
- Accessibility, touch target: https://developer.android.com/guide/topics/ui/accessibility/apps
- System bars: https://developer.android.com/design/ui/mobile/guides/foundations/system-bars
- Android 16 behavior changes: https://developer.android.com/about/versions/16/behavior-changes-16
- Android 17 release notes: https://developer.android.com/about/versions/17/release-notes
- Android 18 Beta 1: https://developer.android.com/blog/posts/the-first-beta-of-android-18
- androidx tokens (`T:` below): https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens
- androidx components (`C:` below): https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3
- Pixel 11 specs: https://store.google.com/product/pixel_11_specs?hl=en-US
- Material Symbols: https://developers.google.com/fonts/docs/material_symbols

## When this is the default
`settings.look: native` on an Android target: Jetpack Compose with Material3, or a Views, Flutter, Compose Multiplatform or web preview drawn to look like it. Phone first, with the window-class rules for tablets and foldables. It does not cover Wear OS, TV, Auto, or a brand look layered on Material (`brands/material-3.md`, `brands/google-expressive.md`).

## Default rules
1. Theme with `MaterialExpressiveTheme`: dynamic color on, a seed-generated fallback scheme, `MotionScheme.expressive()`; `standard()` on dense data screens.
2. Color only through roles. Separate layers with `surface` and `surfaceContainerLowest…Highest`, not drop shadows. Shadows only where the component has one (FAB, menu, nav bar Level2).
3. Type on the M3 ramp in the system sans. Emphasized weights only for hero or selected moments. No height or line count tied to Roboto metrics: from Android 18 the OEM can change the system sans.
4. Corners only from the scale: 4 · 8 · 12 · 16 · 20 · 28 · 32 · 48 · full.
5. Spacing on the 4 dp scale; 2, 6, 10 and 14 only inside components. 16 dp side insets on compact width.
6. Every tappable element gets a 48 × 48 dp target, even when its visual is 32 or 40.
7. Default button: 40 dp full-round pill, Label Large, 24 dp sides. Sized expressive buttons (XS 32 · S 40 · M 56 · L 96 · XL 136) take their own padding, icon and label from the table.
8. A button's icon matches its size token: 18 in the default button (`ButtonDefaults`; token 20, see Open items), 20 in XS and S, 24 in M, 32 in L, 40 in XL.
9. Compact width: 64 dp short navigation bar, 3–5 destinations, 56 × 32 pill indicator in `secondaryContainer`. Medium width and up: 96 dp collapsed wide navigation rail. Tabletop posture or compact height: short bar with horizontal items.
10. Top app bar small 64 dp with a Title Large title; medium flexible 112 or large flexible 120 for roots with a big title.
11. Lists: rows 56 / 72 / 88, 16 dp insets, 24 dp icons (20 in expressive lists), 40 dp avatars. Grouped expressive lists: 4 dp item corners, 16 dp group, 2 dp gaps.
12. Text fields 56 dp, 16 dp horizontal padding, filled (4 dp top corners) or outlined (4 dp), 24 dp icons.
13. Dialogs 280–560 dp wide, 28 dp corners, 24 dp padding, actions trailing. Bottom sheets max 640 dp wide, 28 dp top corners, 32 × 4 handle.
14. One FAB at most per screen: 56 dp, corner 16, end side above the nav bar. A floating toolbar (64 dp, full corners) where several actions belong together.
15. Draw edge-to-edge: transparent status bar and gesture area, content padded by the insets, nothing tappable in the gesture inset. Inset sizes come from the device, never memory.
16. Icons: Material Symbols, one style per product, 24 dp, FILL 1 for selected.
17. Motion: springs, not durations. Where springs can't run (web previews, Views transitions, CSS), use the easing and duration tokens in Foundations → Motion. Under "remove animations" everything jumps to its end.
18. Never lock orientation or resizability; check layouts at 600, 840, 1200 and 1600 dp wide and on both sides of 480 and 900 dp tall. Predictive back is on: back gestures preview the destination.

## Foundations

**Type** (sp, size/line height; weights R 400 · M 500 · B 700) ✓ `T:TypeScaleTokens`, `T:TypefaceTokens`

| style | L | M | S | weight | emphasized |
|---|---|---|---|---|---|
| Display | 57/64 (−0.25) | 45/52 | 36/44 | R | M |
| Headline | 32/40 | 28/36 | 24/32 | R | M |
| Title | 22/28 R | 16/24 M (+0.15) | 14/20 M (+0.1) | as shown | M · B · B |
| Body | 16/24 (+0.5) | 14/20 (+0.25) | 12/16 (+0.4) | R | M |
| Label | 14/20 (+0.1) | 12/16 (+0.5) | 11/16 (+0.5) | M | B |

Emphasized styles change weight only. `WeightSemibold` 600 exists but the ramp doesn't use it. Family tokens `Brand` and `Plain` = `FontFamily.SansSerif` (Roboto on Pixel); variable family "Roboto Flex".

**Spacing** ✓ `T:MeasurementTokens`: 0 · 2 · 4 · 6 · 8 · 10 · 12 · 14 · 16 · 20 · 24 · 32 · 36 · 40 · 48 · 56 · 64 · 72 dp. Base unit 4.

**Shape** ✓ `T:ShapeTokens`, `C:Shapes`: none 0 · extraSmall 4 · small 8 · medium 12 · large 16 · largeIncreased 20 · extraLarge 28 · extraLargeIncreased 32 · extraExtraLarge 48 · full. All are `Shapes()` slots.

**Elevation** ✓ `T:ElevationTokens`: Level0 0 · 1 = 1 · 2 = 3 · 3 = 6 · 4 = 8 · 5 = 12 dp. Shown mainly as a tonal overlay; shadow only on components that have one.

**Color** ✓ `C:ColorScheme`, `C:MaterialTheme`, Material 3 in Compose
- Roles: primary/secondary/tertiary with on-, container and on-container; inversePrimary; background; surface, surfaceVariant, surfaceTint, inverseSurface, inverseOnSurface; surfaceBright, surfaceDim, surfaceContainerLowest / Low / default / High / Highest; error set; outline, outlineVariant, scrim; primaryFixed, primaryFixedDim, onPrimaryFixed, onPrimaryFixedVariant (same for secondary, tertiary).
- Five key colors, each a 13-tone palette. Dynamic color on Android 12+ (`dynamicLight/DarkColorScheme(context)`) with a fallback. Expressive default scheme: `expressiveLightColorScheme()`.
- QPR2 adds wallpaper styles Neutral, Soft, Bright, Bold and a hue slider: dynamic palettes vary more. Check contrast on all four.

**Pointer sizing** ✓ `C:PrecisionPointer`: flag `isPrecisionPointerComponentSizingEnabled` is off by default. When on with a mouse: button min height 36, dialog padding 20, menu icon-text gap 12. Phones use touch sizing.

**Motion** ✓ `T:StandardMotionTokens`, `T:ExpressiveMotionTokens` (damping / stiffness): standard spatial 0.9 / 1400 · 700 · 300 (fast · default · slow); expressive spatial 0.6 / 800 · 0.8 / 380 · 0.8 / 200; effects (both) 1.0 / 3800 · 1600 · 800.

**Easing and durations** ✓ `T:MotionTokens`, fallback only (rule 17): emphasized cubic-bezier(0.2, 0, 0, 1) · emphasized decelerate (0.05, 0.7, 0.1, 1) · emphasized accelerate (0.3, 0, 0.8, 0.15) · standard (0.2, 0, 0, 1) · standard decelerate (0, 0, 0, 1) · standard accelerate (0.3, 0, 1, 1) · legacy (0.4, 0, 0.2, 1) · linear. Durations ms: short 50 · 100 · 150 · 200; medium 250 · 300 · 350 · 400; long 450 · 500 · 550 · 600; extra long 700 · 800 · 900 · 1000.

**Window size classes** ✓ `W:WindowSizeClass`: width 600 (medium) · 840 (expanded) · 1200 (large) · 1600 (extra large); height 480 (medium) · 900 (expanded) dp, lower bounds.

## Control metrics

dp. Native builds use the stock components; previews copy these. ✓ = androidx source; ◌ = model knowledge.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Button, default (filled, tonal, outlined, text) | 40, min width 58 | 24 sides, 8 top/bottom; 16 on the icon side; text button 12 (16 end with icon) | full | 18 (`ButtonDefaults`; token 20, conflict), gap 8 | 48 | ✓ `C:Button`, `T:BaselineButtonTokens` |
| Button XS | 32 | 12 sides, gap 4 | full, or square 12; pressed 8 | 20 | 48 | ✓ `T:ButtonXSmallTokens` |
| Button S | 40 | 16 sides, gap 8 | full, or square 12; pressed 8 | 20 | 48 | ✓ `T:ButtonSmallTokens` |
| Button M | 56 | 24 sides, 16 vertical, gap 8 | full, or square 16; pressed 12 | 24 | - | ✓ `T:ButtonMediumTokens` |
| Button L | 96 | 48 sides, 32 vertical, gap 12 | full, or square 28; pressed 16 | 32 | - | ✓ `T:ButtonLargeTokens` |
| Button XL | 136 | 64 sides, gap 16 | full, or square 28; pressed 16 | 40 | - | ✓ `T:ButtonXLargeTokens` |
| Icon button XS / S / M / L / XL | 32 / 40 / 56 / 96 / 136 | default 6 / 8 / 16 / 32 / 48 each side; narrow 4 / 4 / 12 / 16 / 32; wide 10 / 14 / 24 / 48 / 72 | full, or square 12 / 12 / 16 / 28 / 28 | 20 / 24 / 24 / 32 / 40 | 48 | ✓ `T:IconButton*Tokens`, `C:IconButton` |
| Split button S | 40, 2 between halves | leading 16 / 12; trailing 13 / 13 | full; inner 12 on hover, 50% selected | trailing 22 | - | ✓ `T:SplitButtonSmallTokens` |
| Connected button group S | 40, gap 2 | - | full outer; inner 4 pressed, 50% selected | - | - | ✓ `T:ConnectedButtonGroupSmallTokens` |
| Segmented button (outlined) | 40 | - | full | 18 | - | ✓ `T:OutlinedSegmentedButtonTokens` |
| FAB S / baseline / M / L | 40 / 56 / 80 / 96 | - | 12 / 16 / 20 / 28 | 24 / 24 / 28 / 36 | - | ✓ `T:Fab*Tokens` |
| Extended FAB S / M / L | 56 / 80 / 96 | 16 / 26 / 28 sides; gap 8 / 12 / 16 | 16 / 20 / 28 | 24 / 28 / 36 | - | ✓ `T:ExtendedFab*Tokens` |
| Text field (filled, outlined) | min 56, min width 280 | 16 horizontal; 4 above supporting text | filled 4 top corners; outlined 4 | 24 | - | ✓ `C:TextFieldDefaults`, `T:*TextFieldTokens` |
| Text field indicator | filled 1, focused 2; outlined 1, focused 2 (token 3) | - | - | - | - | ✓ conflict, see Open items |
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
| Navigation bar, baseline (legacy) | 80 | - | none | 24 | - | ✓ `C:NavigationBar` |
| Wide navigation rail, collapsed | 96 wide (narrow 80); 44 top space; items 4 apart | item 64 tall (56 short), indicator 16 sides | none; indicator `secondaryContainer` | 24 | - | ✓ `T:NavigationRailCollapsedTokens`, `T:NavigationRailColorTokens` |
| Wide navigation rail, expanded | 220–360 wide | - | none; modal 16 | 24 | - | ✓ `T:NavigationRailExpandedTokens` |
| Docked toolbar | 64 | 16 sides; item gap 4–32 | none | - | - | ✓ `T:DockedToolbarTokens` |
| Floating toolbar | 64 (64 wide vertical) | 8 inner sides, 4 between; 16 from screen edge (24 vertical) | full | 24 (its icon buttons, S) | - | ✓ `T:FloatingToolbarTokens`, `T:IconButtonSmallTokens` |
| Search bar | 56 | 16 sides; 16 icon-text gap | full | 24; avatar 30 | 48 | ✓ `T:SearchBarTokens` |
| Dialog | width 280–560 | 24 all round; 16 under icon and title; 24 under text; 8 between buttons | 28 | 24 | - | ✓ `C:AlertDialog`, `T:DialogTokens` |
| Bottom sheet | max width 640; peek 56 | handle 32 × 4, 22 above and below | 28 top | - | - | ✓ `C:SheetDefaults`, `T:SheetBottomTokens` |
| Tooltip, plain | 24–56 tall, min width 40, max width 200 (token 320) | 8 h, 4 v; 4 to anchor | 4 | - | - | ✓ `C:Tooltip`, conflict |
| Tooltip, rich | max width 320; caret 16 × 8 | 16 sides; 28 to subhead baseline, 24 subhead to text baseline, 16 below text; action min height 36, 8 below | 12; elevation Level2 | - | - | ✓ `C:Tooltip`, `T:RichTooltipTokens` |
| Snackbar | 48 (68 two lines); max width 600 | 16 start, 8 on the action side, 14 vertical; `SnackbarHost` overload adds 12 outside | 4 | 24 | - | ✓ `C:Snackbar`, `T:SnackbarTokens` |
| Progress, linear | 4 (10 large); wave amplitude 3, wavelength 40 (20 indeterminate); 4 track gap; stop dot 4 | - | full | - | - | ✓ `T:LinearProgressIndicatorTokens` |
| Progress, circular | 40 (48 large), stroke 4; wave amplitude 1.6, wavelength 15 | - | full | - | - | ✓ `T:CircularProgressIndicatorTokens` |
| Loading indicator (experimental) | 48 container, 38 shape | - | full | - | - | ✓ `T:LoadingIndicatorTokens` |
| Badge | dot 6; large 16 | - | full | - | - | ✓ `T:BadgeTokens` |
| Divider | 1; list dividers inset 16 | - | - | - | - | ✓ `T:DividerTokens` |
| Touch target | 48 × 48, every clickable `Surface` (button, chip, FAB, card), checkbox, radio, switch, icon button | - | - | - | 48 | ✓ `C:InteractiveComponentSize` (`LocalMinimumInteractiveComponentSize`), Accessibility guide |

- Outlined button stroke: 1 for XS–M, 2 for L, 3 for XL ✓. Button labels ✓: Label Large (default, XS, S), Title Medium (M), Headline Small (L), Headline Large (XL).
- Active indicator ✓ `T:NavigationBarTokens`, `T:NavigationRailColorTokens`: `secondaryContainer`; active icon `onSecondaryContainer`, inactive `onSurfaceVariant` (nav bar and rail).

**Label styles** ✓ `T:*Tokens` (`TypographyKeyTokens`), `C:AppBar`, `C:Menu`, `C:ShortNavigationBar`

| part | style |
|---|---|
| Chips (all four), segmented button | Label Large |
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
| Tooltip | plain Body Small; rich subhead Title Small · text Body Medium · action Label Large |

- A part not listed: look it up (`core/rules.md` → Missing facts) or draw it as approximate.

### Machine-readable metrics

The rendered probe (`scripts/probe/`) reads this block; keep it in step with the table above. Values in dp. A field
named in `unconfirmed` is ◌ in the table: the probe reports a miss against it as Soft with "unconfirmed value".

```json metrics
{
  "platform": "android",
  "unit": "dp",
  "verified": "2026-12-15",
  "parts": {
    "button": { "height": 40, "pad": { "sides": 24, "iconSide": 16, "vertical": 8 }, "icon": 18, "iconGap": 8, "radius": "full", "target": 48, "source": "T:BaselineButtonTokens, C:Button, C:InteractiveComponentSize" },
    "icon-button": { "height": 40, "pad": { "sides": 8 }, "icon": 24, "radius": "full", "target": 48, "source": "T:IconButtonSmallTokens" },
    "chip": { "height": 32, "pad": { "sides": 16, "iconSide": 8 }, "icon": 18, "iconGap": 8, "radius": 8, "target": 48, "source": "C:Chip, T:*ChipTokens, C:InteractiveComponentSize" },
    "fab": { "height": 56, "radius": 16, "icon": 24, "sizes": { "S": 40, "baseline": 56, "M": 80, "L": 96 }, "source": "T:Fab*Tokens" },
    "fab-extended": { "height": 56, "pad": { "sides": 16 }, "icon": 24, "iconGap": 8, "radius": 16, "source": "T:ExtendedFab*Tokens" },
    "list-row": { "height": 56, "pad": { "sides": 16, "vertical": 8 }, "iconGap": 16, "source": "T:ListTokens, C:ListItem" },
    "tab-bar": { "height": 64, "indicator": [56, 32], "icon": 24, "source": "T:NavigationBarTokens" },
    "sheet": { "radiusTop": 28, "handle": [32, 4], "maxWidth": 640, "source": "C:SheetDefaults, T:SheetBottomTokens" },
    "toast": { "height": 48, "pad": { "sides": 16, "actionSide": 8, "vertical": 14 }, "radius": 4, "maxWidth": 600, "source": "C:Snackbar, T:SnackbarTokens" },
    "dialog": { "pad": { "sides": 24, "vertical": 24 }, "radius": 28, "source": "C:AlertDialog, T:DialogTokens" }
  }
}
```

## Frame

| device | dp | safe area / insets | screen corner | status |
|---|---|---|---|---|
| Pixel 11 (reference) | 412 × 924 (derived from Pixel 10 preset, same 1080 × 2424 px panel at DPR 2.625) | look up: `WindowInsets` on emulator or device | look up | px ✓ Google Store; dp *(secondary)*, derived |
| Pixel 11 Pro | look up (6.3″, 1280 × 2856 px, 495 ppi) | look up | look up | px ✓ Google Store |
| Pixel 11 Pro XL | look up (6.8″, 1344 × 2992 px, 486 ppi) | look up | look up | px ✓ Google Store |
| Pixel 10, Pixel 9 | 412 × 924, DPR 2.625 | look up | look up | *(secondary)* Chromium DevTools presets |
| Pixel Tablet, Pixel 11 Pro Fold | look up | look up | look up | ◌ |

What Android draws ✓ System bars, Android 16 behavior changes:
- Edge-to-edge is mandatory: enforced from target 35; at target 36 on Android 16+ the opt-out is disabled. Content runs under both bars.
- Status bar: transparent over still content or an image, translucent when content scrolls under it. Dark or light icons for contrast. Punch-hole cutout varies by device.
- Gesture navigation (default): transparent bar, a handle that adapts dark or light. No touch targets in the gesture inset.
- 3-button navigation: a translucent system scrim; set it transparent under a bottom bar and pad the bar to draw beneath.
- Large screens: taskbar when shown; caption bar in desktop windowing.
- Predictive back: at target 36 on Android 16+, back-to-home, cross-task and cross-activity animations are on by default and `onBackPressed` is not called.
- Android 17 at target 37 on sw ≥ 600 dp ignores orientation, resizability and aspect-ratio opt-outs (games exempt).
- No official dp for status bar, nav bar, cutout or display corners was found: tag them ◌ until read from the emulator. Frame rules: `apps/mobile/devices.md`.

## Icons and fonts in previews
- Icons: Material Symbols, Outlined, Rounded or Sharp (no separate Filled font: FILL 1). Material Icons classic is no longer updated ✓.
- Axes ✓: FILL 0–1 · wght 100–700 · GRAD −50 to 200 · opsz 20–48. Preferred size 24.
- License ✓: Apache 2.0. Fine in HTML previews and mockups; keep the NOTICE when redistributing files. No stand-in needed.
- Web loading: Google Fonts css2 `family=Material+Symbols+Outlined`, ligature names, `icon_names` subsetting, `display=block` to hide ligature text.
- Font stack: `Roboto, "Roboto Flex", sans-serif`, by name only. Roboto's license was not checked in this run.

## Native parts
- Top-level navigation → `NavigationSuiteScaffold` (short bar, or wide rail by window class).
- Screen title and actions → `TopAppBar`, `MediumFlexibleTopAppBar`, `LargeFlexibleTopAppBar`.
- Primary action → `FloatingActionButton` / `ExtendedFloatingActionButton`; grouped actions → `HorizontalFloatingToolbar` or docked toolbar.
- Related buttons → `ButtonGroup`, connected button group; action plus options → `SplitButton`; on/off button → toggle buttons.
- Choice → `SegmentedButton`, chips, `Switch`, `Checkbox`, `RadioButton`.
- Temporary task → `ModalBottomSheet`, `AlertDialog` / `BasicAlertDialog`.
- Anchored transient → `DropdownMenu` (selectable and checkable items), tooltips.
- Search → slot `SearchBar` (`AppBarWithSearch` is experimental).
- Progress → wavy linear and circular indicators; `LoadingIndicator` (experimental).
- Time → `VibrantTimePickerDialog`. Lists → expressive and segmented `ListItem`. Media rows → `Carousel`.
- Multi-pane → `ListDetailPaneScaffold`, `SupportingPaneScaffold`.

## Open items
- ◌ Status bar height, cutout size and position, display corner radius for Pixel 11 family: read from the Android Studio device definition or emulator.
- Pixel 11 dp viewport is derived; Pixel 11 Pro and Pro XL default densities unknown.
- Conflicts (Compose renders the Defaults): outlined field focused border 2 (Defaults) vs 3 (token); plain tooltip max width 200 (Defaults) vs 320 (token); default button icon 18 (`ButtonDefaults.IconSize`, still marked TODO) vs 20 (`BaselineButtonTokens.IconSize`); chip icon-label gap 8 (`ChipContent`) vs 4 (`ChipsTokens` Expressive draft).
- Trunk (`androidx-main`) values may differ from the 1.5.0 tag. m3.material.io spec pages were unreadable (JavaScript only).
- High-contrast schemes: Compose Material3 has no contrast-level API or medium / high static schemes ✓ `DynamicTonalPalette.android.kt`. On API 34+ dynamic schemes read the system role colors; ◌ whether those follow the user's contrast setting is unchecked.
- ◌ Font scale to 200%: not checked.
- ◌ The I/O 2026 "8 dp spacing system" claim could not be read (m3.material.io is JavaScript only). `T:MeasurementTokens` is still a 4 dp scale with 2 / 6 / 10 / 14 steps: keep it.


<!-- merged from platforms/android.md -->

# Android — Material 3 Expressive

Verified as of: 2026-12-15. Current: Android 17 (API 37, stable 2026-06-16), QPR2 = SDK 37.2 (2026-12-03); Android 18 Beta 1 since 2026-12-04. M3 Expressive, stable in Compose Material3 1.5.0 (2026-11-18) with Jetpack Compose 1.13 (BOM 2026.11.01, Kotlin 2.2+, compileSdk 37.1). Compose Material 2 deprecated. Android 17 is "Compose-first": new UI APIs only for Compose, Views in maintenance mode.
Sources: https://developer.android.com/jetpack/androidx/releases/compose-material3 · https://developer.android.com/blog/posts/jetpack-compose-november-2026-release · https://developer.android.com/blog/posts/android-17-is-here · https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes · https://github.com/androidx/androidx/blob/androidx-main/window/window-core/src/commonMain/kotlin/androidx/window/core/layout/WindowSizeClass.kt · https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MotionTokens.kt · https://m3.material.io/

## Default

`MaterialExpressiveTheme` with dynamic color, the expressive motion scheme and stock components. Brand enters through a seed color (dynamic color on, brand fallback when unavailable), type choice, shape emphasis and content.

Deviate:
- Dense productivity or data screens → `MotionScheme.standard()` and baseline (non-emphasized) type. Expressive overshoot hurts scanning.
- A brand that must not shift with wallpaper → disable dynamic color, generate a fixed scheme from the brand seed. Cost: the app stops matching the user's system palette.

## What changed vs baseline M3

- **Shape:** 35-shape library with built-in morphing; components morph (buttons square up when pressed, the loading indicator morphs continuously). The corner scale gains three `Shapes()` slots: largeIncreased, extraLargeIncreased, extraExtraLarge (`platforms/android.md` → Foundations).
- **Motion:** spring physics replaces duration + easing (Motion, below).
- **Type:** an emphasized variant of every baseline style; it changes weight only, never size or line height.
- **Color:** dynamic color (HCT tonal palettes) and the `surfaceContainer*` hierarchy stay; `expressiveLightColorScheme()` is the Expressive default. Expressive containers are more vibrant, and QPR2's wallpaper styles (Neutral, Soft, Bright, Bold) widen dynamic palettes: re-check contrast.
- **Components:** ButtonGroup, SplitButton, FAB menu, LoadingIndicator, docked and floating toolbars, wavy progress, toggle buttons, expressive TimePicker, updated TopAppBar/BottomAppBar, expressive lists (segmented, rounded, highlighted selection), updated nav bar and rail.
- Google reports 46 studies, 18,000+ participants, up to 4× faster element finding: vendor evidence, cite as such.

## Tokens

Color roles only (`primary`, `onPrimary`, `primaryContainer`, `surface`, `surfaceContainerLow…Highest`, `*Fixed` roles, `outline`, `error`…), never raw hex in components. Type and shape from the theme. Spacing on the 4 dp scale. Touch targets ≥ 48 × 48 dp. Elevation is tonal; shadows only where the component spec has them. Never fix a height or line count to Roboto metrics: from Android 18 the OEM can change the system sans.

## Control metrics

Sizes, radii, type and frames: `platforms/android.md`. Native builds use the stock components.

- Padding follows the control, not the frame: icon and label are vertically centered on one line; never shrink side padding to fit a longer label.
- Text in a control never runs past its edges. Buttons and chips truncate with an ellipsis or the layout gives them room; list items wrap to their two- or three-line size (`components.md` → Fit).

## Structure

| window class | width | navigation |
|---|---|---|
| Compact | < 600 dp | short navigation bar (3–5 destinations, stacked items), FAB where a primary action exists |
| Medium | 600–839 dp | collapsed wide navigation rail; short bar with horizontal items in tabletop posture or compact height |
| Expanded | 840–1199 dp | wide navigation rail (expanded rail replaces the drawer), list-detail |
| Large / Extra-large | 1200–1599 / ≥ 1600 dp | wide rail + list-detail or supporting pane (needs `supportLargeAndXLargeWidth = true`) |

Height classes ✓ `WindowSizeClass`: compact < 480, medium 480–899, expanded ≥ 900 dp. Check each layout at 600, 840, 1200 and 1600 dp wide and on both sides of 480 and 900 dp tall (`platforms/android.md` rule 18).

This is `NavigationSuiteScaffold`'s default choice. The older `NavigationBar`, `NavigationRail` and `NavigationDrawer` types remain, but the code steers to the short bar and wide rail.

Adaptive scaffolds (`NavigationSuiteScaffold`, `ListDetailPaneScaffold`, `SupportingPaneScaffold`), Navigation3 integration, fold posture and hinge avoidance.

- **Adaptive is mandatory:** at target 37 on sw ≥ 600 dp, Android 17 ignores orientation, resizability and aspect-ratio opt-outs (games exempt). Layouts must adapt.
- **Edge-to-edge is mandatory:** enforced from target 35, and at target 36 on Android 16+ the opt-out is disabled. Handle insets.
- **Predictive back is on:** at target 36 on Android 16+ the system back-to-home, cross-task and cross-activity animations run by default and `onBackPressed` is not called.

## Accessibility settings

Font scale (to 200%, non-linear), OEM system font (Android 18), display size, TalkBack, Switch Access, color correction and high-contrast text, remove animations (motion schemes must collapse), dark theme.

## Motion

Inherit Navigation transitions, predictive back (system back-to-home and cross-activity animations, in-app through Navigation or `PredictiveBackHandler`), and Material components, which read the theme's `MotionScheme`. Also `AnimatedContent`, `animateContentSize`, `Modifier.animateItem()`, shared elements (`SharedTransitionLayout`; check stability for your Compose version).

| relationship | API |
|---|---|
| hierarchy | Navigation (Navigation3) transitions + predictive back; shared axis X |
| object persists | `SharedTransitionLayout` + `sharedElement()`; `MaterialContainerTransform` (Views) |
| peers | fade through |
| sequence | shared axis X |
| temporary task | `ModalBottomSheet`, dialogs |
| anchored transient | `DropdownMenu`, tooltips |
| in-place change | `animateContentSize`, `AnimatedContent`, shape morph |
| list change | `Modifier.animateItem()` |
| content arrival | placeholder → content crossfade |
| gesture | `AnchoredDraggable`, predictive back |
| feedback | ripple and state layer, shape squaring on press |
| value change | `AnimatedContent` |

- `MotionScheme.expressive()` (theme default, overshoot) or `MotionScheme.standard()` (higher damping). Per screen by level: standard on operating and reading screens, expressive on browsing and moment screens of brand-led apps.
- Tune with `MaterialTheme.motionScheme.{fast|default|slow}{Spatial|Effects}Spec()`, not raw specs. Spatial springs for position, size, shape; effects springs for color and opacity.
- Expressive spatial springs have lower damping and overshoot; effects springs are the same in both schemes. Values: `platforms/android.md` → Foundations.
- Springs stay the default. Where they can't run (web previews, CSS, Views transitions), use the easing and duration tokens (`platforms/android.md` → Foundations → Easing and durations).
- Views: the four Material patterns: container transform, shared axis, fade through, fade.
- Switch: "Remove animations" sets the animator duration scale to 0; Compose animations jump to their end. Custom loops and Lottie must check `Settings.Global.ANIMATOR_DURATION_SCALE`.
- Test: Developer options › Animator duration scale at 5× and off.

## Icons

Material Symbols, variable axes fill, weight, grade, optical size (ranges and license: `platforms/android.md`). No separate Filled font. One style (outlined, rounded or sharp) for the whole product. 24 dp by default. Selected: `FILL 1`, with the selection indicator. Mirroring: follow the RTL flag. Android screens use Material Symbols even when the iOS target in the same project uses SF Symbols (`craft/icons.md` → Per target).

## Implementation

- **Jetpack Compose:** `androidx.compose.material3:material3:1.5.0`; `MaterialExpressiveTheme`, `MotionScheme`. Still experimental in 1.5.0, needing `@OptIn(ExperimentalMaterial3ExpressiveApi::class)`: `LoadingIndicator`, `ContainedLoadingIndicator`, `MaterialShapes`, `AppBarWithSearch`, carousel parallax, static `BottomSheet`. 1.5.0 breaks: Slider is stateful (`SliderState`), `LocalMotionScheme` → `MaterialTheme.motionScheme`, `TopAppBarDefaults.isAtTop` → `isAtStart`.
- **Views/XML:** Material Components for Android. Views are in maintenance mode from Android 17: prefer Compose for new screens.
- **Compose Multiplatform:** Material3, lags Android releases. Check the version.
- **Flutter:** M3 Expressive is **not available** officially. Work lives in the separate `material_ui` package (springs merged 2026-11-07; lists in backlog). Community packages (`material_3_expressive`, `material_expressive`): label as third-party imitation.
- **React Native / web:** imitation via libraries; Material Web is baseline M3.

## Verification tools

Compose UI tests with accessibility checks, Espresso `AccessibilityChecks`, Accessibility Scanner, Compose Preview screenshot tests, Paparazzi or Roborazzi across font scale × light/dark × dynamic color on/off × size classes, TalkBack pass.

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

Add to Avoid when not chosen: iOS-style back chevrons and iOS sheets everywhere · hard-coded hex instead of color roles · ignoring dynamic color with no reason · tween animations with linear easing · bouncy expressive springs on dense data tables · FAB on every screen · bottom nav with more than 5 items · drawer as primary nav on wide windows · ignored insets, no edge-to-edge · Material 2 components mixed with M3 · iOS Dynamic Island, home indicator or iOS status glyphs on an Android frame · a device frame drawn from remembered numbers · button icons that don't match the button size's token (default 18, XS and S 20, M 24, L 32, XL 40) · the 80 dp baseline navigation bar drawn as the Expressive default · layouts fixed to Roboto glyph metrics · labels clipped or spilling out of buttons and chips.
