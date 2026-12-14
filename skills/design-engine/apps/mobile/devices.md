# Preview devices

Read when a preview, mockup or screenshot draws a phone or tablet: a design-only HTML preview, a sample page, a direction pick. Native builds don't need it: the simulator or emulator draws the real device.

Verified as of: 2026-12-14. Sources: https://developer.apple.com/design/resources/ · https://developer.apple.com/design/human-interface-guidelines/layout · https://developer.android.com/design/ui/mobile/guides/foundations/system-bars · https://developer.android.com/develop/ui/compose/layouts/insets · https://useyourloaf.com/blog/iphone-17-screen-sizes/ *(secondary)* · https://useyourloaf.com/blog/ipad-2024-screen-sizes *(secondary)*

## Pick the devices

- One named, current device per target and form factor: `iPhone 18 Pro`, `iPad Air 11 (M4)`, `Pixel 11`, `Pixel Tablet`. Never "an iPhone" or a size you remember.
- Lead size first. Add the smallest supported phone only when the layout is tight.
- Record them in DESIGN.md `settings.preview-devices`, e.g. `[iPhone 18 Pro, Pixel 11]`. Continue and tune reuse them, no question.
- A device the user names wins. A device newer than this file: look it up (below), don't reuse an older row.

## Geometry

Every frame takes these fields for its device, in points (Apple) or dp (Android), portrait and landscape:

| field | Apple | Android |
|---|---|---|
| screen | width × height in pt | width × height in dp |
| safe area / insets | top, bottom, leading, trailing | status bar, navigation bar, display cutout (`WindowInsets`) |
| status bar | height; time leading, glyphs trailing | height; time leading, glyphs trailing |
| cutout | Dynamic Island size and top offset, or none | punch-hole size and position, or none |
| bottom | home indicator size and bottom offset | gesture handle (gesture navigation, the default) or three-button bar |
| display corner radius | from the bezel art | from the device skin or the bezel art |

Rules:
- **Look up, never recall.** Each field comes from `kernel/rules.md` → Research → Missing facts. Order for frames: Apple Design Resources product bezels (Photoshop and PNG; scale to points) and the Simulator (`safeAreaInsets` on the window, the status bar frame) · Android Studio's device definition and emulator skin for the device, `WindowInsets` (`statusBars`, `navigationBars`, `displayCutout`), `adb shell wm size` and `wm density` · then the known rows below · then secondary pages, marked *(secondary)*. A field with no source is drawn plainly and tagged `[knowledge]`.
- **Unchecked frame:** when any field is `[knowledge]`, the preview caption says "approximate frame" and Build Notes list the fields. Never present a guessed radius or inset as the device's.
- **Each OS draws only its own system parts.** iOS: status bar, Dynamic Island, home indicator. Android: status bar, cutout, gesture handle or three-button bar, taskbar on large screens when it shows. Never copy one OS's part to the other: no iPad home indicator on an Android tablet, no Dynamic Island on a Pixel.
- **Content respects the insets.** Top bars start at the safe-area top, not at the status bar's bottom when the two differ. Bottom bars and floating controls sit above the home indicator or gesture handle. Imagery may run under the bars (edge-to-edge), text and controls may not.
- **Screen corners** follow the device's display radius. The bezel adds its own width outside the screen. Content corners inside the screen nest concentrically (`design/ios.md` → Foundations).
- **System glyphs** in the status bar follow the OS's set (`_shared/icons.md` → Previews). Time `9:41` on iOS.
- **Mark the frame:** the element that holds a device's screen carries `data-platform="ios|android"` and `data-device="<name>"`, so `measure.mjs` and the scanner judge what is inside it by that platform's numbers (`_shared/quality/verify.md` → Rendered comfort).
- **Bezel art:** prefer the official bezel when it is on disk; it shows only device chrome, never the app. Using Apple's product bezels in marketing follows Apple's marketing guidelines: check before a preview leaves the project. Without art, draw a plain neutral frame, no fake reflections.

## Known rows

Device rows live with each platform's default look, one place per number:

- iOS and iPadOS: `design/ios.md` → Frame (iPhone 18 Pro, 18 Pro Max, Duo, Air, 17, 17e, current iPads). There is no plain iPhone 18.
- Android: `design/android.md` → Frame (Pixel 11 as the reference phone).

Fill or change a row there, only from a source, with its mark. *(secondary)* and ◌ rows are good for a draft frame; refresh them from the bezels, Simulator or emulator before a pilot is confirmed. A row that says "look up" is looked up before the frame is drawn, or the field is drawn plainly and tagged `[knowledge]`.

Display corner radius, Dynamic Island size and punch-hole position are rarely published in text: read them from the bezel art or the device skin, or tag them `[knowledge]`.

## Checks

- Visual pass (`_shared/quality/verify.md` → Visual → Preview frames): fields match the device row, each OS shows only its own parts, nothing interactive sits under a cutout or the home indicator.
- A frame drawn from memory, or one OS's system part on the other, is a mobile tell (`apps/mobile/tells.md`).
