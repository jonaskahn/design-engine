# Android — less common parts

Metrics for parts not on most screens. Load only when a preview or build draws one of them. Status marks and the main table: `platforms/android/look.md` → Control metrics. dp; ✓ = androidx source.

## Less common parts

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Button L | 96 | 48 sides, 32 vertical, gap 12 | full, or square 28; pressed 16 | 32 | - | ✓ `T:ButtonLargeTokens` |
| Button XL | 136 | 64 sides, gap 16 | full, or square 28; pressed 16 | 40 | - | ✓ `T:ButtonXLargeTokens` |
| Split button S | 40, 2 between halves | leading 16 / 12; trailing 13 / 13 | full; inner 12 on hover, 50% selected | trailing 22 | - | ✓ `T:SplitButtonSmallTokens` |
| Connected button group S | 40, gap 2 | - | full outer; inner 4 pressed, 50% selected | - | - | ✓ `T:ConnectedButtonGroupSmallTokens` |
| Segmented button (outlined) | 40 | - | full | 18 | - | ✓ `T:OutlinedSegmentedButtonTokens` |
| Extended FAB S / M / L | 56 / 80 / 96 | 16 / 26 / 28 sides; gap 8 / 12 / 16 | 16 / 20 / 28 | 24 / 28 / 36 | - | ✓ `T:ExtendedFab*Tokens` |
| Navigation bar, baseline (legacy) | 80 | - | none | 24 | - | ✓ `C:NavigationBar` |
| Wide navigation rail, expanded | 220–360 wide | - | none; modal 16 | 24 | - | ✓ `T:NavigationRailExpandedTokens` |
| Docked toolbar | 64 | 16 sides; item gap 4–32 | none | - | - | ✓ `T:DockedToolbarTokens` |
| Tooltip, plain | 24–56 tall, min width 40, max width 200 (token 320) | 8 h, 4 v; 4 to anchor | 4 | - | - | ✓ `C:Tooltip`, conflict |
| Tooltip, rich | max width 320; caret 16 × 8 | 16 sides; 28 to subhead baseline, 24 subhead to text baseline, 16 below text; action min height 36, 8 below | 12; elevation Level2 | - | - | ✓ `C:Tooltip`, `T:RichTooltipTokens` |
| Loading indicator (experimental) | 48 container, 38 shape | - | full | - | - | ✓ `T:LoadingIndicatorTokens` |

- Button L and XL stroke and label: `platforms/android/look.md` → Control metrics.
- Segmented button label: Label Large ✓. Tooltip ✓: plain Body Small; rich subhead Title Small · text Body Medium · action Label Large.

## Pointer sizing

✓ `C:PrecisionPointer`: precision-pointer sizing is off by default. When on with a mouse: button min height 36, dialog padding 20, menu icon-text gap 12. Phones use touch sizing.
