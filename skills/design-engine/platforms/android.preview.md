# Android — preview frame

Load this only to draw a preview or check one: the device chrome a preview of a Android screen draws around the design. Rules, foundations and control metrics are in `platforms/android.md`; status marks and dates are the same as there.

## Frame

| device | dp | safe area / insets | screen corner | status |
|---|---|---|---|---|
| Pixel 11 (reference) | 412 × 924 (derived from Pixel 10 preset, same 1080 × 2424 px panel at DPR 2.625) | look up: `WindowInsets` on emulator or device | look up | px ✓ Google Store; dp *(secondary)*, derived |
| Pixel 11 Pro | look up (6.3″, 1280 × 2856 px, 495 ppi) | look up | look up | px ✓ Google Store |
| Pixel 11 Pro XL | look up (6.8″, 1344 × 2992 px, 486 ppi) | look up | look up | px ✓ Google Store |
| Pixel 10, Pixel 9 | 412 × 924, DPR 2.625 | look up | look up | *(secondary)* Chromium DevTools presets |
| Pixel Tablet, Pixel 11 Pro Fold | look up | look up | look up | ◌ |

What Android draws ✓ System bars, Android 16 behavior changes (edge-to-edge, predictive back and adaptive rules: Structure):
- Status bar: transparent over still content or an image, translucent when content scrolls under it. Dark or light icons for contrast. Punch-hole cutout varies by device.
- Gesture navigation (default): transparent bar, a handle that adapts dark or light. No touch targets in the gesture inset.
- 3-button navigation: a translucent system scrim; set it transparent under a bottom bar and pad the bar to draw beneath.
- Large screens: taskbar when shown; caption bar in desktop windowing.
- No official dp for status bar, nav bar, cutout or display corners was found: tag them ◌ until read from the emulator. Frame rules: `apps/mobile/devices.md`.
