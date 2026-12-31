# macOS default look — sources and open items

Maintainer notes for `skills/design-engine/platforms/macos/look.md` and the tracking in `extras/platforms/macos/tokens.json`. Verified as of 2026-12-15. Refresh the rows these sources back when you re-check, then bump the date in both files.

## Sources
- HIG: https://developer.apple.com/design/human-interface-guidelines/
- HIG Typography: https://developer.apple.com/design/human-interface-guidelines/typography.md
- HIG Color: https://developer.apple.com/design/human-interface-guidelines/color.md
- HIG Materials: https://developer.apple.com/design/human-interface-guidelines/materials.md
- HIG Windows: https://developer.apple.com/design/human-interface-guidelines/windows.md
- HIG Toolbars: https://developer.apple.com/design/human-interface-guidelines/toolbars.md
- HIG Sidebars: https://developer.apple.com/design/human-interface-guidelines/sidebars.md
- HIG Menus, Buttons, Toggles: https://developer.apple.com/design/human-interface-guidelines/menus.md · https://developer.apple.com/design/human-interface-guidelines/buttons.md · https://developer.apple.com/design/human-interface-guidelines/toggles.md
- HIG Accessibility (targets 28 / 20, spacing, contrast): https://developer.apple.com/design/human-interface-guidelines/accessibility.md
- HIG The menu bar, Split views, Alerts, Segmented controls, Mac Catalyst: https://developer.apple.com/design/human-interface-guidelines/the-menu-bar.md · https://developer.apple.com/design/human-interface-guidelines/split-views.md · https://developer.apple.com/design/human-interface-guidelines/alerts.md · https://developer.apple.com/design/human-interface-guidelines/segmented-controls.md · https://developer.apple.com/design/human-interface-guidelines/mac-catalyst.md
- HIG touch input (2026-10-28): https://developer.apple.com/design/human-interface-guidelines/designing-for-macos.md · https://developer.apple.com/design/human-interface-guidelines/gestures.md · https://developer.apple.com/design/human-interface-guidelines/pointing-devices.md
- NSSplitViewItem sidebar and inspector: https://developer.apple.com/documentation/appkit/nssplitviewitem/init(sidebarwithviewcontroller:).md · https://developer.apple.com/documentation/appkit/nssplitviewitem/init(inspectorwithviewcontroller:).md
- HIG SF Symbols, SF Symbols app: https://developer.apple.com/design/human-interface-guidelines/sf-symbols.md · https://developer.apple.com/sf-symbols/
- macOS 27 and 27.3 release notes: https://developer.apple.com/documentation/macos-release-notes/macos-27-release-notes.md · https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes.md
- macOS Golden Gate 27.2.1 security content (date): https://support.apple.com/nl-be/149718
- WWDC25 310 (Tahoe AppKit), WWDC26 289 (27 AppKit), WWDC26 269 (27 SwiftUI): https://developer.apple.com/videos/play/wwdc2025/310/ · https://developer.apple.com/videos/play/wwdc2026/289/ · https://developer.apple.com/videos/play/wwdc2026/269/
- *(secondary, WebKit, pre-26)* macOS control cell sizes: https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebCore/platform/graphics/mac/controls/ButtonMac.mm · …/ToggleButtonMac.mm
- *(secondary, Mr. Macintosh)* build numbers: https://mrmacintosh.com/macos-27-golden-gate-is-now-available-for-all-users/ · https://mrmacintosh.com/macos-golden-gate-27-2-1-update-everything-you-need-to-know/
- Apple Design Resources, license: https://developer.apple.com/design/resources/ · https://developer.apple.com/support/downloads/terms/apple-design-resources/Apple-Design-Resources-License-20230621-English.pdf

## Open items
- ◌ All control heights, padding and radii: measure in the macOS 27 UI Kit.
- ◌ Traffic-light size and spacing; window corner radius (press reports 16 pt and 20 pt; neither is Apple's).
- ◌ Sidebar icon sizes and row heights per S / M / L.
- ◌ Desktop motion durations: none published.
- ◌ 8 pt grid and 20 pt window margins.
- Unconfirmed: 26.1 Clear / Tinted option; slider location in System Settings › Appearance (press only); build numbers 26A428 and 26B131 (press only).
- ◌ Text field, search, switch, segmented and pop-up heights under 27; focus ring width.
- Open: HIG Buttons (44 × 44 general rule) and HIG Accessibility (macOS 28 / 20) disagree; this file follows the platform row.
- Open: SF Symbols app license text (inside the download, not read). Does it allow exported SVGs in a local HTML mockup?
- Open: what the Liquid Glass slider does to sidebar and toolbar opacity at its extremes.
- Open: HIG "What's new" lists nothing after 2025-12-16 while pages carry 2026-06-08 entries; per-page change logs win.
