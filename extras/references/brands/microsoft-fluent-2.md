# Microsoft Fluent 2 (WinUI 3 / Windows App SDK)
Source: https://fluent2.microsoft.design/ (color, typography) , https://learn.microsoft.com/windows/apps/design/ (materials, typography, controls, focus visuals) , `@fluentui/tokens` 1.0.0-alpha.25 on npm (published) , https://learn.microsoft.com/typography/fonts/font-faq
Verified as of: 2026-12-31
Verify at lock-in: Windows App SDK version (2.x since April 2026; 2.7.2 on 2026-12-08) and any Fluent revision.
Character: Professional and broadly appealing. Dense enough for Office-scale apps, approachable enough for consumer apps; calm Mica surfaces with the user's accent.
Poor fit for: boutique/artisan brands, editorial
Numbers: `platforms/windows/look.md`.
Brand layer (web): Fluent web tokens — colorNeutralBackground1 `#ffffff`, colorNeutralForeground1 `#242424`, colorBrandBackground `#0f6cbd` (hover `#115ea3`, pressed `#0c3b5e`), colorStatusDangerForeground1 `#b10e1c`, colorStatusSuccessForeground1 `#0e700e`, dark backgrounds 1 / 2 `#292929` / `#1f1f1f`; radius 4px medium, 6px large; motion 50–500ms. Segoe UI on the web, by name only; Segoe UI Variable on Windows, never bundled; open fallback Selawik, Noto Sans.
Signature moves: Mica window, Acrylic only on transient flyouts, NavigationView left pane, TabView in the title bar, CommandBar, InfoBar, TeachingTip, settings cards, two-stroke focus visual (2px outer, 1px inner)
Licensing: Segoe UI Variable and Segoe Fluent Icons are Windows fonts — never bundle or ship to another platform; Fluent UI System Icons (MIT) when bundling is required.
