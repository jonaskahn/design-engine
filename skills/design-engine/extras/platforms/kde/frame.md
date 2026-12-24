# KDE Plasma — preview frame

Window chrome for KDE Plasma previews; load only to draw or check one. Rules, metrics, status marks and dates: `extras/platforms/kde/look.md`.

## Frame

KWin draws the default Breeze decoration ✓ docs.kde.org kwindecoration.

- Units: gridUnit = title font 'M' box height, rounded up to even; smallSpacing = max(2, gridUnit/4) ✓ kdecoration decorationsettings.cpp. Title font: Noto Sans 10 pt Regular ✓ kwin settings.cpp.
- Corner radius: 2.5 × smallSpacing, pixel-snapped; on by default (`RoundedCorners` true) ✓ breeze.h, kcfg. Plasma 6.5+: bottom corners rounded too, on by default ✓ blogs.kde.org 6.5 post.
- Title bar: margins and button spacing 2 × smallSpacing each; height = max(title font height, button size) + 4 × smallSpacing ✓ breeze.h, breezedecoration.cpp.
- Caption buttons: square, gridUnit × 2 (Default; Tiny 1, Small 1.5, Large 2.5, Very large 3.5). Glyph only; text-color circle on hover, press; close hover red (Negative role), press darker ✓ breezebutton.cpp, kcfg.
- Button order (KWin default): left Menu (app icon), On all desktops, Exclude from capture; right Context help, Minimize, Maximize, Close ✓ kwin settings.cpp. Shown by default: app icon; minimize, maximize, close. On all desktops only with 2+ virtual desktops (default 1); Context help only when offered; Exclude from capture only when set ✓ kdecoration decorationbutton.cpp, kwin settings.cpp, virtualdesktops.cpp.
- Title centered on full bar width ✓ kcfg.
- Borders: none at sides, bottom or when maximized; no gradient ✓ kcfg. Title bar color: `extras/platforms/kde/look.md` → Color, title bar rows; Kirigami header (Header set) below it (visual merge ◌).
- Outline, on by default: Frame color mixed with text by `frameContrast`; none when maximized ✓ kcfg, breezedecoration.cpp.
- Shadow Large (default), black, strength 255: offset (0, 12) blur 48 at 0.8, plus offset (0, −6) blur 24 at 0.2; overlap 3 px ✓ breezedecoration.cpp. Small, Medium, Very large: look up.
- Default pixels with decoration gridUnit 10 (◌: 'M' box height not rendered): smallSpacing 2, window radius 5, caption buttons 20, title bar 28. Label such frames "approximate frame".
- Minimum window size: gridUnit multiples, no published number ✓ HIG Layout.
- X11 Plasma sessions retiring in 6.8 ✓ 6.8 notes. Since 6.8 window rules can give CSD windows outlines, shadows, rounded corners ✓.
