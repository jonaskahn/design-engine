# iOS and iPadOS — recent changes

Release notes behind `platforms/ios/look.md`. Load only to refresh that file, check a fact against a release, or when the user asks what changed. Rules, metrics and status marks: `platforms/ios/look.md`.

## Recent changes

- **iOS 26 (2025):** Liquid Glass, a material for the *functional layer* (controls and navigation floating above content) that refracts content behind it and morphs between states. Content stays on standard materials. 26.1 added a Clear / Tinted choice ◌: not found on official pages.
- **iOS 27 (2026):** the choice became a slider (Settings › Appearance › Liquid Glass, "ultraclear" to fully tinted); standard glass follows it. `UIDesignRequiresCompatibility` is ignored with the 27 SDK ◌: not found in the 27 release notes. iPhone apps can be resized: layout by size class, never by device idiom. iPad apps get a distinct inactive appearance (`appearsActive` lets custom chrome dim). On iPhone the bottom tab bar shows at every size by default, with a sidebar opt-in (rule 5); the `prominent` tab stays visible when the tab bar collapses (WWDC26 278). New toolbar and minimize APIs and `TabsPickerStyle` (`platforms/ios/look.md` → Native parts, marked 27). `controlSize`, `buttonSizing` and `ButtonBorderShape` reset to defaults inside sheets and popovers. Sharper app icons.
- **iPhone Duo (2026-10):** the first folding iPhone, outer and inner display. Bars, status bar and Dynamic Island move to the trailing side; camera and fold are reserved regions; iPhone gets Split View. Duo screenshots are required from April 2027 for apps built with the iOS 27.1 SDK or later (App Store Connect). Rules: rule 15 and `platforms/ios/frame.md` → Frame.
- *(press)* On 27 the system may draw a uniform toolbar across the top when content scrolls under floating bars, tuned with the scroll edge effect APIs ◌ (MacRumors 2026-06-10; no first-party wording found).
- *(press)* 27 glass diffuses busy content more, adds a darkened edge and brighter highlights, dark-mode glass is lighter. Don't encode a "high-contrast glass mode" or `glassEffect` signature changes from blogs: unverified.
