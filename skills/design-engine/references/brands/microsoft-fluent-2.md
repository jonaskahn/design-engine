# Microsoft Fluent 2 (WinUI 3 / Windows App SDK)
Source: https://fluent2.microsoft.design/ , https://learn.microsoft.com/windows/apps/design/ , https://github.com/microsoft/WinUI-Gallery
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`design-references.md`) before relying on values
Platform profile: `platforms/windows-winui.md` — for native Windows it takes precedence over this file.
Verify at lock-in: Windows App SDK version (2.x since April 2026) and any Fluent revision.
Character: Professional and broadly appealing. Dense enough for Office-scale apps, approachable enough for consumer apps; calm Mica surfaces with the user's accent.
Poor fit for: boutique/artisan brands, editorial
Palette roles: web tokens — colorNeutralBackground1 `#ffffff`, colorNeutralForeground1 `#242424`, colorBrandForeground1 `#0f6cbd`, colorBrandBackground `#0f6cbd`, colorDangerForeground1 `#b10e1c`, colorSuccessForeground1 `#107c10`, dark background `#292929` / `#1f1f1f`. Native WinUI: theme resources only (`AccentFillColorDefaultBrush`, `CardBackgroundFillColorDefaultBrush`, `TextFillColorPrimaryBrush`) so the user's accent and high contrast work.
Typography: Segoe UI Variable (system/proprietary). Open fallback: Selawik, Noto Sans. Windows ramp (px size/line): Caption 12/16, Body 14/20, Body Strong 14/20 semibold, Body Large 18/24, Subtitle 20/28, Title 28/36, Title Large 40/52, Display 68/92 (semibold above Body Large).
Shape & space: 4px control radius, 8px overlay radius (flyouts, dialogs, windows), 2px small elements; 4px grid
Materials: Mica (app window base), Mica Alt (tabbed title bars), Acrylic (transient surfaces only); solid fallback when transparency is off
Motion: short and purposeful; connected animations; respects "animation effects" off
Signature moves: Mica window, NavigationView left pane, TabView in the title bar, CommandBar, InfoBar, TeachingTip, settings cards, two-stroke focus visual
Licensing: Segoe UI Variable and Segoe Fluent Icons are Windows system fonts — never bundle; Fluent UI System Icons (MIT) when bundling is required.
