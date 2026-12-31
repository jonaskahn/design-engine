# iOS and iPadOS default look — sources and open items

Maintainer notes for `skills/design-engine/platforms/ios/look.md` and `extras/platforms/ios/tokens.json`. Verified as of 2026-12-15. Refresh the rows these sources back when you re-check, then bump the date in both files.

## Sources
- `platforms/device-frames.md`, read 2026-12-14: https://developer.apple.com/design/resources/ · https://developer.apple.com/design/human-interface-guidelines/layout · https://developer.android.com/design/ui/mobile/guides/foundations/system-bars · https://developer.android.com/develop/ui/compose/layouts/insets · https://useyourloaf.com/blog/iphone-17-screen-sizes/ *(secondary)* · https://useyourloaf.com/blog/ipad-2024-screen-sizes *(secondary)*
- `extras/platforms/ios/surfaces.md`, all read 2026-12-31: HIG Widgets (size table, text, margins, color modes, background, logo), HIG Live Activities (sizes, 28 pt circle, 14 pt margin, weight, ads, background, summary, dismissal), HIG Controls, HIG App Clips, HIG App Shortcuts (10, spoken text, app schemas first), under https://developer.apple.com/design/human-interface-guidelines/ · refresh budget: https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date · dates and timers: https://developer.apple.com/documentation/widgetkit/displaying-dynamic-dates · no scrolling or text input: https://developer.apple.com/documentation/widgetkit/creating-a-widget-extension · 8 hours, 4 more, 160 pt: https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities. Apple says nothing about parcels in a Live Activity: "normal notification" for a parcel over several days follows from the 8 hours.
- `platforms/ios/large.md`, all read 2026-12-31: HIG Windows, Multitasking, Toolbars and Designing for iPhone Duo (under https://developer.apple.com/design/human-interface-guidelines/) · https://developer.apple.com/documentation/technologyoverviews/preparing-your-app-for-iphone-duo · https://developer.apple.com/documentation/technologyoverviews/adjusting-bar-behavior-on-iphone-duo · https://developer.apple.com/documentation/uikit/uiview/layoutregion · custom bars beside the window controls: https://developer.apple.com/videos/play/wwdc2025/208/ and https://developer.apple.com/videos/play/wwdc2025/282/. The list "typed text, scroll position, open sheet" is ours: Apple only asks for the same state on both displays.
- Simulator, dark appearance from the command line (Apple staff, accepted answer), read 2026-12-31: https://developer.apple.com/forums/thread/121115. Not found on a page of Apple: the `io … screenshot` and `content_size` commands (◌ in `platforms/duties/mobile.md` → Look at it).
- HIG: https://developer.apple.com/design/human-interface-guidelines/
- HIG Designing for iPhone Duo: https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo
- HIG SF Symbols: https://developer.apple.com/design/human-interface-guidelines/sf-symbols
- HIG change log: https://developer.apple.com/design/whats-new/
- Apple Design Resources (UI kits, bezels, fonts): https://developer.apple.com/design/resources/
- SF Symbols: https://developer.apple.com/sf-symbols/
- Design Resources License (2023-06-21): https://developer.apple.com/support/downloads/terms/apple-design-resources/Apple-Design-Resources-License-20230621-English.pdf
- Adopting Liquid Glass: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
- WWDC26 269 What's new in SwiftUI: https://developer.apple.com/videos/play/wwdc2026/269/
- iPhone compare: https://www.apple.com/iphone/compare/
- iPhone Duo specs: https://www.apple.com/iphone-duo/specs/
- iPad compare: https://www.apple.com/ipad/compare/
- HIG Buttons (Markdown, read 2026-12-14): https://developer.apple.com/design/human-interface-guidelines/buttons.md
- HIG Accessibility (Markdown, read 2026-12-14): https://developer.apple.com/design/human-interface-guidelines/accessibility.md
- HIG Pointing devices (iPadOS pointer effects) and Accessibility (visionOS control size row), read 2026-12-31: https://developer.apple.com/design/human-interface-guidelines/pointing-devices.md
- HIG pages read as Markdown 2026-12-15: color.md, typography.md, dark-mode.md, alerts.md, segmented-controls.md, toggles.md, sheets.md, search-fields.md, tab-bars.md (all under https://developer.apple.com/design/human-interface-guidelines/)
- App Store Connect screenshot specifications (device px, Duo inner and outer): https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications
- Tech specs: iPhone 18 Pro https://support.apple.com/en-us/148590 · iPhone Air https://support.apple.com/en-us/125092 · iPhone 17e https://support.apple.com/en-us/126470 · iPad mini (A20 Pro) https://support.apple.com/en-us/149482
- Pausing and resuming uploads (`checks/stress.md`: an upload that lost its network goes on; from iOS 17, when the server supports it. The page speaks of a lost connection, not of Wi-Fi by name), read 2026-12-31 in a copy of 2026-11-22: https://developer.apple.com/documentation/foundation/pausing-and-resuming-uploads.md
- iOS 27 release notes: https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27-release-notes
- WWDC25 356 (capsules), WWDC25 323 (buttons, sheets), WWDC25 284, WWDC26 278 (tab bars): https://developer.apple.com/videos/play/wwdc2025/356/ · https://developer.apple.com/videos/play/wwdc2025/323/ · https://developer.apple.com/videos/play/wwdc2025/284/ · https://developer.apple.com/videos/play/wwdc2026/278/
- Continuous corners: https://developer.apple.com/documentation/swiftui/roundedcornerstyle/continuous · https://developer.apple.com/documentation/quartzcore/calayercornercurve/continuous
- WebKit form controls (first-party source, web controls, not UIKit): https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebCore/rendering/cocoa/RenderThemeCocoa.mm
- *(secondary, BDEfvox)* CSS fit of the continuous corner, measured against Core Animation renders: https://github.com/BDEfvox/apple-design-skill (shape.md)
- *(secondary)* Developer forum, UIButton.Configuration default content insets (a user's answer, not Apple staff): https://developer.apple.com/forums/thread/733541
- MDN browser-compat-data (`corner-shape` support): https://github.com/mdn/browser-compat-data
- *(press)* MacRumors, 2026-06-10: iOS 27 uniform top toolbar when content scrolls under bars (no first-party wording found)

## Open items
- Width of the iPad window controls: no page of Apple gives it.
- Button and icon-button padding and height under iOS 27: `extras/platforms/ios/tokens.json` holds 12 / 7 pt *(secondary)* and 44 pt ◌. Measure a `.bordered` and a `.glassProminent` button at the default Dynamic Type size in the Simulator or read the iOS 27 UI Kit, then mark them ✓.
- iOS 27 point heights for nav bar, tab bar, fields, switch, slider, segmented control, row, grabber, status bar, home indicator: read from the iOS 27 Figma kit or the Simulator.
- @3x / @2x scale factors behind every derived pt size: no Apple text states them. Duo inner 669 × 951 is derived from the ASC screenshot size: confirm in the Simulator.
- 18 Pro and Duo safe areas, status bar, Dynamic Island size, screen corner radius: only in bezel art or the Simulator.
- Air, 17e and Duo safe areas and corners; the 17e notch shape: bezels or Simulator.
- UIKit switch size under 27: WebKit's web form switch is 64 × 28; UIKit not measured.
- SF Symbols app license text; HIG still names SF Symbols 7 as the latest feature set while the download says 27.
- 26.1 Clear/Tinted toggle and how the 27 slider interacts with Reduce Transparency and Increase Contrast: not found on official pages.
- iOS 27.1 and 27.2 release dates: the release notes pages give none. iOS 27.3 is in beta (27.3 release notes, SDK with Xcode 27.3 beta).
- iOS 27 uniform top toolbar on scroll: press only. Find first-party wording (HIG Toolbars, WWDC26) before treating it as a rule.
