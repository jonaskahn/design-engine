# Android — preview frame

Device chrome for Android previews; load only to draw or check one. Rules, metrics, status marks and dates: `platforms/android/look.md`.

## Frame

Look up safe area, insets and screen corner per device (`WindowInsets` on emulator or device).

| device | dp | status |
|---|---|---|
| Pixel 11 (reference) | 412×924 (from Pixel 10 preset: same 1080×2424 px panel, DPR 2.625) | px ✓ Google Store; dp *(secondary)*, derived |
| Pixel 11 Pro | look up (6.3″, 1280×2856 px, 495 ppi) | px ✓ Google Store |
| Pixel 11 Pro XL | look up (6.8″, 1344×2992 px, 486 ppi) | px ✓ Google Store |
| Pixel 10, Pixel 9 | 412×924, DPR 2.625 | *(secondary)* Chromium DevTools presets |
| Pixel Tablet, Pixel 11 Pro Fold | look up | ◌ |

What Android draws ✓ System bars, Android 16 behavior changes (edge-to-edge, predictive back, adaptive: Structure):
- Status bar: transparent over still content or image, translucent over scrolling content. Icons dark or light for contrast. Punch-hole cutout varies by device.
- Gesture navigation (default): transparent bar, handle adapts dark or light. No touch targets in the gesture inset.
- 3-button navigation: translucent system scrim; set it transparent under a bottom bar and pad the bar to draw beneath.
- Large screens: taskbar when shown; caption bar in desktop windowing.
- No official dp found for status bar, nav bar, cutout or display corners: tag them ◌ until read from the emulator. Frame rules: `platforms/device-frames.md`.
