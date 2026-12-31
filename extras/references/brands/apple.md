# Apple (Human Interface Guidelines + apple.com)
Source: https://developer.apple.com/design/human-interface-guidelines/ , https://developer.apple.com/videos/play/wwdc2026/269/ , https://developer.apple.com/documentation/bundleresources/information-property-list/uidesignrequirescompatibility , https://developer.apple.com/fonts/ , https://www.apple.com/ (observed)
Verified as of: 2026-12-31
Verify at lock-in: Liquid Glass state for the current OS (the 2027 releases added a user slider for its tint; builds for iOS, iPadOS or macOS 27 ignore `UIDesignRequiresCompatibility`).
Character: Restrained, physical, and content-forward. A functional layer of Liquid Glass controls floats over content; precise typography.
Poor fit for: dense data tools on the web, playful social
Numbers: `platforms/ios/look.md`, `platforms/macos/look.md`.
Brand layer (web, marketing): apple.com pacing, one product per wide band, then a two-column tile grid; large restrained type; never SF fonts off Apple platforms. Open fallback: Hanken Grotesk, Public Sans. Observed on apple.com, 2026-12-31: mostly pale `#f5f5f7` fields with an occasional black band; ink `#1d1d1f`; one blue family (`#0071e3` filled button, `#0066cc` links and outlines, `#2997ff` on black (observed)); tight semibold display; capsule buttons.
Signature moves: Liquid Glass bars and controls over content, floating tab bar that can minimize on scroll, search tab at the trailing end, sheets with detents, sidebar-adaptable tabs on iPad, concentric corners, layered app icons (Default / Dark / Clear / Tinted)
Licensing: SF font files are licensed only for mock-ups of software that runs on Apple platforms; use the system font API, never embed. System chrome and icons are Apple's.
Slop overlap: pill/capsule shapes, translucent blur (right only as system materials on Apple targets)
