# Native capture

Contents: Rule · Settings matrix · iOS and iPadOS · Android · macOS · Windows · GNOME · KDE and Qt · Frameworks · Units

How to run a native app, set the platform's settings and collect evidence for review and the gate. Evidence levels: `extras/checks/review/native.md` → Evidence levels. Verified as of: 2026-12-18. Marks: ✓ official, *(secondary)*, ◌ unchecked (`rules/base.md` → Origin tags).

## Rule

- Before a ◌ or *(secondary)* command, read the tool's own help (`xcrun simctl help ui`, `adb shell cmd uimode`). A flag that fails is reported, never guessed.
- Captures are data. Note device, scale, settings and build with every file.
- Pixels give look and contrast only. Target sizes, names, roles and focus come from a tree dump or an audit (E3).
- Never install or run tools on the user's device without their yes.

## Settings matrix

Per key screen, at least: default; largest text; dark; contrast mode; motion off; RTL when shipped; smallest and largest window or size class. Name any state the platform cannot set by script; set it by hand or mark it Not measured.

## iOS and iPadOS

```sh
xcrun simctl boot "<device from settings.preview-devices>"; xcrun simctl install booted App.app; xcrun simctl launch booted com.example.app
xcrun simctl ui booted appearance dark                                     # (secondary)
xcrun simctl ui booted content_size accessibility-extra-extra-extra-large  # AX5 (secondary)
xcrun simctl ui booted increase_contrast enabled                           # (secondary)
xcrun simctl status_bar booted override --time 9:41 --batteryLevel 100     # (secondary)
xcrun simctl io booted screenshot shot.png                                 # PNG at device px (secondary)
```

- Reduce Motion, Reduce Transparency and Bold Text: Accessibility Inspector → Settings pane ✓; no `simctl ui` flag ◌.
- **Audit (E3):** Accessibility Inspector → Audit, then File → Save Audit Report As (HTML) ✓. In a UI test, `try XCUIApplication().performAccessibilityAudit()` fails on each issue; its closure ignores a documented false positive only ✓.
- **Tree:** `print(app.debugDescription)` in a UI test gives type, frame in pt, label, identifier ✓.
- iPad: smallest and largest window size.

## Android

```sh
adb exec-out screencap -p > shot.png                          # ✓; FLAG_SECURE windows come out black
adb shell uiautomator dump /sdcard/ui.xml && adb pull /sdcard/ui.xml   # bounds, content-desc, clickable (secondary)
android layout                                                # Android CLI, JSON tree ✓
adb shell settings put system font_scale 2.0                  # reset 1.0 (secondary)
adb shell cmd uimode night yes                                # (secondary)
adb shell settings put global animator_duration_scale 0       # also transition_ and window_animation_scale ◌
adb shell wm density                                          # dpi for px to dp (secondary)
adb emu fold; adb emu unfold; adb emu rotate                  # emulator ✓
```

- **Audit (E3):** Compose `composeTestRule.enableAccessibilityChecks()` ✓; Espresso `AccessibilityChecks.enable()` ✓; Accessibility Scanner on device ✓.
- Large-screen emulators: resizable AVD, Foldable 802 × 802 dp and 1024 × 768 dp inner displays, Medium Tablet ✓.
- Back: an edge swipe on gesture navigation; `input keyevent 4` skips the predictive animation ◌.
- Compose screenshots: AGP test suites; the standalone `com.android.compose.screenshot` plugin is unmaintained ✓.

## macOS

```sh
screencapture -x -o -l <windowID> win.png    # one window, no shadow (secondary)
screencapture -x -T 3 -l <windowID> menu.png # delay to open a menu (secondary)
defaults write com.apple.universalaccess reduceMotion -bool true   # also reduceTransparency, increaseContrast ◌
```

- Capture key and inactive window, menus open, minimum and default size, full screen; light and dark × Increase Contrast × Reduce Transparency.
- **Audit (E3):** Accessibility Inspector audit adds Parent/child and Action checks on Mac ✓. Same audit in a macOS UI test ✓.
- Menu bar: list menus and shortcuts by hand or with System Events ◌; check them against `platforms/duties/desktop.md`.

## Windows

- Window capture: a DPI-aware PowerShell `CopyFromScreen` script ◌, or Win+Shift+S for the Snap flyout and menus ✓.
- Matrix: four contrast themes (Left Alt + Left Shift + Print Screen) ✓; text scale 225% ✓; display scale 100, 150, 200% and a move between monitors of different DPI ✓; Animation effects and Transparency effects off ✓.
- **Audit (E3):** Accessibility Insights for Windows FastPass (Shift+F8 checks, Shift+F7 tab stops) ✓; Inspect.exe for any toolkit's UIA tree ✓; Narrator developer mode masks what assistive tech cannot see ✓.
- WinAppDriver is unmaintained and the Appium Windows driver deprecated ✓: use them only where already set up.

## GNOME

```sh
GTK_DEBUG=interactive ./app                       # GTK Inspector: tree, geometry, roles ✓
gtk4-broadwayd :5 & GDK_BACKEND=broadway BROADWAY_DISPLAY=:5 ./app   # then open http://127.0.0.1:8085 ✓
mutter --wayland --no-x11 --headless -- ./app     # headless session ✓
```

- Screenshot portal (`org.freedesktop.portal.Screenshot`) is the supported capture route on Wayland ✓; its `gdbus` call ◌. `gnome-screenshot` may fail on GNOME 41+ Wayland *(secondary)*.
- Broadway lets the browser probe capture at exact widths: 360, 600, 1024 px for adaptive apps.
- Matrix: light, dark, high contrast, large text, accent; portal keys `color-scheme`, `contrast`, `reduced-motion` ✓.
- **Tree (E3):** Accerciser or Elevado over AT-SPI: name, role, state, extents ✓.

## KDE and Qt

```sh
spectacle -b -n -a -d 1000 -o out.png   # active window; -e drops decoration ✓
QT_SCALE_FACTOR=2 ./app                 # scale test ◌
LANGUAGE=ar ./app                       # RTL test ◌
```

- In-process: `QQuickWindow::grabWindow()` ✓, `QWidget::grab()` ◌; `QT_QPA_PLATFORM=offscreen` for tests ◌.
- Matrix: system font at 14 ✓; an unfamiliar color scheme ✓; Animation speed at Instant *(secondary)*.
- **Tree (E3):** selenium-webdriver-at-spi, as KDE CI runs it ✓; GammaRay for Qt object trees.

## Frameworks

| framework | captures | tree and checks |
|---|---|---|
| Flutter | `flutter screenshot`; goldens with `matchesGoldenFile` ✓ | `meetsGuideline(androidTapTargetGuideline)`, `iOSTapTargetGuideline`, `labeledTapTargetGuideline`, `textContrastGuideline` ✓ |
| React Native | react-native-owl, Detox `device.takeScreenshot` *(secondary)* | Appium page source |
| Any native or hybrid | Appium `getScreenshot` ✓; Maestro `takeScreenshot` ✓ | Appium `getPageSource()`; Maestro hierarchy ✓ |
| Compose Multiplatform | Roborazzi desktop; iOS experimental *(secondary)* | Compose semantics tree |

## Units

| platform | unit | from capture px |
|---|---|---|
| iOS, iPadOS, macOS | pt | px ÷ scale (2 or 3) ◌ |
| Android | dp | px × 160 ÷ dpi ✓ |
| Windows | epx | px ÷ (scale% ÷ 100) ✓ |
| Flutter | logical px | px ÷ devicePixelRatio ✓ |
| GNOME, KDE | px | px ÷ display scale ◌ |
