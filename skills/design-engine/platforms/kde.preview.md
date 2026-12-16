# KDE Plasma — preview frame

Load this only to draw a preview or check one: the window chrome a preview of a KDE Plasma screen draws around the design. Rules, foundations and control metrics are in `platforms/kde.md`; status marks and dates are the same as there.

## Frame

Breeze decoration drawn by KWin; Breeze is the default decoration ✓ docs.kde.org kwindecoration.

- Decoration units: gridUnit = height of the title font's 'M' box, rounded up to even; smallSpacing = max(2, gridUnit / 4) ✓ kdecoration decorationsettings.cpp. Title font: Noto Sans 10 pt Regular ✓ kwin settings.cpp.
- Corner radius: 2.5 × smallSpacing, snapped to pixels; rounded corners on by default (`RoundedCorners` true) ✓ breeze.h, kcfg. Since Plasma 6.5 KWin also rounds the bottom corners of Breeze-decorated windows, on by default ✓ blogs.kde.org 6.5 post.
- Title bar: top, bottom and side margins 2 × smallSpacing each; button spacing 2 × smallSpacing; height = max(title font height, button size) + 4 × smallSpacing ✓ breeze.h, breezedecoration.cpp.
- Caption buttons: square, gridUnit × 2 (Default; Tiny 1, Small 1.5, Large 2.5, Very large 3.5). Glyph only; filled circle on hover and press, in text color; close hover red (Negative role), press darker red ✓ breezebutton.cpp, kcfg.
- Button order (KWin default): left Menu (app icon), On all desktops, Exclude from capture; right Context help, Minimize, Maximize, Close ✓ kwin settings.cpp. Visible by default: app icon left; minimize, maximize, close right. On all desktops shows only with more than one virtual desktop (default 1), Context help only when the window offers it, Exclude from capture only when set ✓ kdecoration decorationbutton.cpp, kwin settings.cpp, virtualdesktops.cpp.
- Title centered on the full title bar width ✓ kcfg.
- Borders: none at sides and bottom; no gradient; none when maximized ✓ kcfg. Title bar color = the title bar rows in `platforms/kde.md` → Color; the Kirigami header on the Header set sits below it (visual merge ◌).
- Outline on by default: Frame color mixed with text by `frameContrast`; not drawn when maximized ✓ kcfg, breezedecoration.cpp.
- Shadow Large (default), black, strength 255: offset (0, 12) blur 48 at 0.8, plus offset (0, −6) blur 24 at 0.2; overlap 3 px ✓ breezedecoration.cpp. Small, Medium and Very large exist; see the research file.
- Pixels at defaults, derived from the formulas with decoration gridUnit 10 (◌ the 'M' box height is not rendered): smallSpacing 2, window radius 5, caption buttons 20, title bar 28. Label frames drawn from these "approximate frame".
- Minimum window size: multiples of gridUnit; no number published ✓ HIG Layout.
- Wayland-first: X11 Plasma sessions are being retired in 6.8 ✓ 6.8 notes. CSD windows can get outlines, shadows and rounded corners through window rules since 6.8 ✓.
