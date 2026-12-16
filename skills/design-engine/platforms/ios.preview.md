# iOS and iPadOS — preview frame

Load this only to draw a preview or check one: the device chrome a preview of a iOS and iPadOS screen draws around the design. Rules, foundations and control metrics are in `platforms/ios.md`; status marks and dates are the same as there.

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
