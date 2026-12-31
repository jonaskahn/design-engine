# Windows default look — sources and open items

Maintainer notes for `skills/design-engine/platforms/windows/look.md` and the colors in `extras/platforms/windows/tokens.json`. Verified as of 2026-12-15. Refresh the rows these sources back when you re-check, then bump the date in both files.

## Sources
- WinAppSDK release channels: https://learn.microsoft.com/windows/apps/windows-app-sdk/release-channels
- Windows 11 release info: https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information
- Typography: https://learn.microsoft.com/windows/apps/design/signature-experiences/typography
- Geometry: https://learn.microsoft.com/windows/apps/design/signature-experiences/geometry
- Layering: https://learn.microsoft.com/windows/apps/design/signature-experiences/layering
- Spacing: https://learn.microsoft.com/windows/apps/design/style/spacing
- Mica / Acrylic: https://learn.microsoft.com/windows/apps/design/style/mica · https://learn.microsoft.com/windows/apps/design/style/acrylic
- Title bar design: https://learn.microsoft.com/windows/apps/design/basics/titlebar-design · Title bar customization: https://learn.microsoft.com/windows/apps/develop/title-bar
- NavigationView: https://learn.microsoft.com/windows/apps/design/controls/navigationview
- Dialogs: https://learn.microsoft.com/windows/apps/develop/ui/controls/dialogs-and-flyouts/dialogs
- Motion: https://learn.microsoft.com/windows/apps/design/signature-experiences/motion · Timing and easing: https://learn.microsoft.com/windows/apps/design/motion/timing-and-easing
- Targeting (touch): https://learn.microsoft.com/windows/apps/develop/input/guidelines-for-targeting
- Contrast themes: https://learn.microsoft.com/windows/apps/design/accessibility/high-contrast-themes
- Snap Layouts: https://learn.microsoft.com/windows/apps/desktop/modernize/ui/apply-snap-layout-menu
- Docs source (Markdown of the Learn pages above): https://github.com/MicrosoftDocs/windows-dev-docs, branch `docs`, `hub/apps/`
- Segoe Fluent Icons: https://learn.microsoft.com/windows/apps/design/style/segoe-fluent-icons-font
- Font FAQ (licensing): https://learn.microsoft.com/typography/fonts/font-faq
- WinUI source (MIT): https://github.com/microsoft/microsoft-ui-xaml · Fluent UI tokens (MIT): https://github.com/microsoft/fluentui · Fluent UI System Icons (MIT): https://github.com/microsoft/fluentui-system-icons
- Windows App SDK 2.0 release notes: https://learn.microsoft.com/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0
- Windows app design: https://learn.microsoft.com/windows/apps/design/
- Fluent 2: https://fluent2.microsoft.design/
- WinUI 3 Gallery: https://github.com/microsoft/WinUI-Gallery

## Open items
- Caption buttons: 46 wide, glyph 10 and Close hover #C42B1C are system-drawn; no first-party number found (docs say only "system-defined color").
- Default accent hexes (#0078D4, #005FB8, #60CDFF): the OS generates them; no official listing.
- Button rendered height 32 is derived (1 + 5 + text line + 6 + 1), no MinHeight setter; plain Button icon size 16.
- ScrollBar rest-state indicator width; 4 px grid (not named on the Spacing page); 2 px contrast-theme borders on cards (only flyout, InfoBar and ContentDialog checked).
- Compact density is a resource dictionary; `XamlControlsResources.UseCompactResources` throws outside experimental builds.
- Not found or not read: 26H2 visible UI changes (official article body unreadable), Figma Windows UI Kit version and date; Fluent web rows not re-checked 2026-12-15.
