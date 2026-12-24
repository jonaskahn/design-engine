# KDE Plasma — less common parts

Metrics for parts not on most screens. Load only when a preview or build draws one of them. Main table, units and sources: `extras/platforms/kde/look.md` → Control metrics. px at 1×.

## Less common parts

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Menu button indicator | width 20 | | 5 | | | ✓ breezemetrics.h |
| Spinbox | arrow button width 20 | frame 6 | 5 | | | ✓ breezemetrics.h |
| Menubar item | font height + 12 | margin width 10, height 6 | | | | ✓ breezemetrics.h |
| Toolbar (QtWidgets) | separator 8, extension 20 | item margin 6, item spacing 0 | | 22 | | ✓ breezemetrics.h |
| OverlaySheet | content width, capped at the parent; top at least 54 below the parent top | content 8, header 8 (close button + 4) | 5 (Card background); phone drag handle 54×5, fully rounded | | | ✓ OverlaySheet.qml |
| PlaceholderMessage | text width parent − 32 | spacing 8, action button 18 below | | | | ✓ PlaceholderMessage.qml |
| Scrollbar | extent 21, slider 8, min slider 20 | no-button end 3 | handle 4 (pill) | | | ✓ breezemetrics.h, breezehelper.cpp |
| Group box | title margin 4 | | 5 | | | ✓ breezemetrics.h |
| Column header | arrow 10 | margin 6, item spacing 4 | | | | ✓ breezemetrics.h |
| Splitter | 1 | | | | | ✓ breezemetrics.h |
