# Apple (Human Interface Guidelines + apple.com)
Source: https://developer.apple.com/design/human-interface-guidelines/ , https://developer.apple.com/videos/play/wwdc2026/269/ , https://www.apple.com/ (observe marketing)
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`design-references.md`) before relying on values
Platform profiles: `platforms/ios-ipados.md`, `platforms/macos.md` — for native Apple targets they take precedence over this file.
Verify at lock-in: Liquid Glass state for the current OS (26 → 27 added a user transparency slider; 27 SDK ignores the compatibility opt-out).
Character: Restrained, physical, and content-forward. A functional layer of Liquid Glass controls floats over content; precise typography; deference to the user's task.
Poor fit for: dense data tools on the web, playful social
Palette roles: semantic system colors — `systemBackground` `#FFFFFF` / `#000000`, `secondarySystemBackground` `#F2F2F7` / `#1C1C1E`, `label` `#000000` / `#FFFFFF`, `secondaryLabel` `#3C3C4399` / `#EBEBF599`, systemBlue `#007AFF` / `#0A84FF`, systemGreen `#34C759` / `#30D158`, systemRed `#FF3B30` / `#FF453A`, systemOrange `#FF9500` / `#FF9F0A`; brand accent goes in the app tint
Typography: SF Pro / SF Pro Display / SF Pro Text, SF Mono, New York (Apple platforms only, proprietary). Open fallback: `-apple-system` resolves to SF on Apple devices (legitimate only for this reference); elsewhere Hanken Grotesk, Public Sans. iOS Dynamic Type at default size: Large Title 34, Title 1 28, Title 2 22, Title 3 20, Headline 17 semibold, Body 17, Callout 16, Subheadline 15, Footnote 13, Caption 1 12, Caption 2 11 pt; macOS body 13 pt.
Shape & space: fixed, capsule, and concentric shapes (concentric radius = parent radius minus padding); continuous corners; 8pt rhythm; 44×44 pt touch targets; macOS control sizes mini → extra large (large and extra large are capsules)
Motion: interruptible springs; glass morphing between states; strong Reduce Motion support
Signature moves: Liquid Glass bars and controls over content, floating tab bar that minimizes on scroll, search tab, sheets with detents, sidebar-adaptable tabs on iPad, concentric corners, layered app icons (Default / Dark / Clear / Tinted)
Licensing: SF font files are licensed for Apple platforms only; system chrome and icons are Apple's.
Slop overlap: pill/capsule shapes, translucent blur (both legitimate only on Apple targets via system materials — hand-painted imitations are a tell)
