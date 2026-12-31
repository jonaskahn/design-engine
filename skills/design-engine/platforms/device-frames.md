# Preview devices

Read when a preview, mockup or screenshot draws a phone or tablet. Native builds skip it: simulator or emulator draws the real device.

Verified as of: 2026-12-14. Sources: https://developer.apple.com/design/resources/ · https://developer.apple.com/design/human-interface-guidelines/layout · https://developer.android.com/design/ui/mobile/guides/foundations/system-bars · https://developer.android.com/develop/ui/compose/layouts/insets · https://useyourloaf.com/blog/iphone-17-screen-sizes/ *(secondary)* · https://useyourloaf.com/blog/ipad-2024-screen-sizes *(secondary)*

## Pick the devices

- One named, current device per target and form factor: `iPhone 18 Pro`, `iPad Air 11 (M4)`, `Pixel 11`. An Android fold, tablet or laptop is drawn at Google's test size. Never "an iPhone" or a remembered size.
- Lead size first; add the smallest supported phone only when layout is tight.
- Record in DESIGN.md `settings.preview-devices`, e.g. `[iPhone 18 Pro, Pixel 11]`; continue and tune reuse them unasked.
- A user-named device wins. A device newer than this file: look it up; never reuse an older row.

## Geometry

Fields per frame, pt (Apple) or dp (Android), portrait and landscape:

| field | Apple | Android |
|---|---|---|
| screen | width × height in pt | width × height in dp |
| safe area / insets | top, bottom, leading, trailing | status bar, navigation bar, display cutout (`WindowInsets`) |
| status bar | height; time leading, glyphs trailing | height; time leading, glyphs trailing |
| cutout | Dynamic Island size and top offset, or none | punch-hole size and position, or none |
| bottom | home indicator size and bottom offset | gesture handle (gesture navigation, default) or three-button bar |
| display corner radius | bezel art | device skin or bezel art |

Rules:
- **Look up, never recall** (`rules/base.md` → Missing facts). Source order: Apple Design Resources product bezels (Photoshop, PNG; scale to points) and Simulator (window `safeAreaInsets`, status bar frame) · Android Studio device definition and emulator skin, `WindowInsets` (`statusBars`, `navigationBars`, `displayCutout`), `adb shell wm size`, `wm density` · then Known rows · then secondary pages, marked *(secondary)*. No source: draw plainly, mark ◌. Corner radius, Island size and punch-hole position are rarely in text: read bezel art or device skin.
- **Unchecked frame:** any ◌ field: caption "approximate frame"; Build Notes list them. Never present a guessed radius or inset as the device's.
- **Each OS draws only its own system parts** (per-OS list: preview files, Known rows). Never copy one OS's part to the other: no iPad home indicator on an Android tablet, no Dynamic Island on a Pixel.
- **Content respects insets.** Top bars start at the safe-area top, not the status bar's bottom when they differ. Bottom bars and floating controls sit above home indicator or gesture handle. Imagery may run under bars (edge-to-edge); text and controls may not.
- **Screen corners** follow the display radius; the bezel adds width outside the screen. Content corners nest concentrically (`platforms/ios/look.md` → Foundations).
- **System glyphs:** the OS's set (Glyphs and fonts, below).
- **Mark the frame:** the screen element carries `data-platform="ios|android"` and `data-device="<name>"`, so the scanner judges its contents by that platform.
- **Bezel art:** official bezel when on disk; device chrome only, never the app. Apple bezels in marketing follow Apple's marketing guidelines: check before a preview leaves the project. No art: plain neutral frame, no fake reflections.

## One sheet for a screen that folds or resizes

The same screen with the same content, five times, each with its size in the caption: **closed** · **open** · **half open**, the fold drawn as a line, no control on it · **narrow window** · **wide window**. Leave out a state the device doesn't have: a three-part fold is never half open, a tablet only has windows. Look at what moves, what disappears and what gets stretched.

## Known rows

Device rows and each OS's system parts live in the preview files: `platforms/ios/frame.md` → Frame (iPhone 18 Pro, 18 Pro Max, Duo, Air, 17, 17e, current iPads) · `platforms/android/frame.md` → Frame (Pixel 11 reference phone).

Change a row there only from a source, with its mark. *(secondary)* and ◌ rows serve a draft frame; refresh from bezels, Simulator or emulator before a pilot is confirmed. A row without a size is looked up before drawing, or drawn plainly and marked ◌.

## Checks

- Look (`checks/quick-check.md` → 2. Look): fields match the device row, only each OS's own parts, nothing interactive under a cutout or home indicator.
- Frame from memory, or one OS's part on the other: mobile tell (`checks/app-tells.md`).

## Glyphs and fonts

The wrong set reads as the wrong platform.

- **Apple:** SF Symbols only where `platforms/ios/look.md` → Icons and fonts allows (check the current license text first; never in a web build). Else that section's stand-in, labelled "stand-in for SF Symbols" in the caption and Build Notes.
- **Android:** Material Symbols, in the profile's style.
- **Fonts:** a system font loads only by name in the font stack (`-apple-system`, `"Segoe UI Variable"`, `Roboto`). Never embed or host a font whose license forbids it.
- **License unclear:** use the platform file's stand-in and label it. A local mockup may use more than a public page.
- **System bars** (time, signal, Wi-Fi, battery, home indicator or gesture handle) drawn as that OS draws them: never another OS's glyphs, never the product's set.
