# Qt default look — sources and open items

Maintainer notes for `skills/design-engine/extras/platforms/qt/look.md` and `extras/platforms/qt/tokens.json`. Verified as of 2026-12-15. Refresh the rows these sources back when you re-check, then bump the date in both files.

## Sources
- Qt Quick Controls styles: https://doc.qt.io/qt-6/qtquickcontrols-styles.html
- FluentWinUI3 style: https://doc.qt.io/qt-6/qtquickcontrols-fluentwinui3.html
- macOS style: https://doc.qt.io/qt-6/qtquickcontrols-macos.html
- iOS style: https://doc.qt.io/qt-6/qtquickcontrols-ios.html
- Material style: https://doc.qt.io/qt-6/qtquickcontrols-material.html
- Universal style: https://doc.qt.io/qt-6/qtquickcontrols-universal.html
- What's new in 6.12: https://doc.qt.io/qt-6.12/whatsnew612.html
- QIcon: https://doc.qt.io/qt-6/qicon.html
- Safe areas (6.9 blog): https://www.qt.io/blog/expanded-client-areas-and-safe-areas-in-qt-6.9
- Qt on macOS 26: https://www.qt.io/blog/qt-on-macos-26-tahoe
- Style source (qtdeclarative 6.12): https://raw.githubusercontent.com/qt/qtdeclarative/6.12/src/quickcontrols/
- Style source (qtbase 6.12: windows11, platform fonts, dialog layouts): https://github.com/qt/qtbase/tree/6.12/src
- KDE style choice (plasma-integration): https://github.com/KDE/plasma-integration
- Apple typography (macOS default size): https://developer.apple.com/design/human-interface-guidelines/typography
- Segoe Fluent Icons: https://learn.microsoft.com/en-us/windows/apps/design/style/segoe-fluent-icons-font

## Open items
- Rendered px of the Quick Windows style: taken from uxtheme at run time; measure on Windows 10 and 11.
- ◌ Material and iOS styles look pre-Expressive and pre-Liquid-Glass; no Qt statement says they will change.
- Open: real macOS 26 heights of Qt-drawn controls.
- Open: Qt 6.13 schedule and any style roadmap.
