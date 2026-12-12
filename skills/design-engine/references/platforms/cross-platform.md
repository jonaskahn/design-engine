# Cross-platform guide

Verified as of: 2026-12-11. Read when one product targets several platforms or uses a cross-platform framework.

## Brand layer vs platform layer

Default: **native per platform, brand in content.**

- **Brand layer (shared):** accent color mapped to each platform's accent slot, logo and app icon artwork, illustration and iconography style, voice and copy, content hierarchy, product-specific components (a chart style, a card for your domain object).
- **Platform layer (per target):** navigation structure, window chrome and title bars, materials (Liquid Glass, Mica, Adwaita surfaces), system controls, typography family and ramp, motion system, back/close behavior, menus and shortcuts, accessibility settings.

Choose **one brand design everywhere** only for content-led consumer apps (media, games, marketing-heavy commerce) and only when the user asks. Even then keep platform idioms: back gesture, tab placement, menu bar on Mac, caption buttons and Snap on Windows, system text scaling, reduced motion and transparency. State the cost once: the app stops picking up platform design updates for free.

## What each framework renders faithfully

| framework | Apple Liquid Glass | M3 Expressive | Fluent / WinUI | libadwaita | Breeze |
|---|---|---|---|---|---|
| SwiftUI / UIKit / AppKit | native | — | — | — | — |
| Jetpack Compose | — | native (1.5.0) | — | — | — |
| Compose Multiplatform | imitation on iOS (can embed UIKit views) | Material3, lags Android | imitation | no | no |
| Flutter | imitation (Cupertino is pre-glass) | not official; `material_ui` in progress | `fluent_ui` (imitation) | community packages (imitation) | no |
| React Native | native system bars on iOS get glass | partial via libraries | RN Windows native | no | no |
| .NET MAUI / Uno | native on iOS / Mac Catalyst | imitation | native (WinUI head) | no | no |
| Avalonia | imitation | imitation | Fluent theme (imitation) | no | no |
| Tauri / Electron | window vibrancy only | web imitation | Mica/Acrylic backdrop + Fluent web | no | no |
| Qt / Slint | imitation | Material style (pre-expressive) | Fluent style (imitation) | no | Qt: native via Breeze / Union |
| GTK 4 (any binding) | no | no | no | native | no |

When the chosen framework can only imitate, say so in Build Notes and follow these rules:
- Imitate structure and behavior first (navigation placement, back behavior, sheets, menus), materials last.
- Never fake Liquid Glass with blur + white border on non-Apple targets, and on Apple targets prefer embedding native bars over painting glass.
- Map tokens per platform from one source (DESIGN.md + DTCG tokens with per-platform resolver sets) instead of one hard-coded theme.
- Honor each OS's accessibility settings through the framework's APIs (text scale, reduced motion, high contrast).
- Use each platform's transitions (back gesture, push, sheets) rather than one custom route animation everywhere; see `motion.md` → Cross-platform.

## Desktop Linux

Pick one: GTK/libadwaita for GNOME-first, Kirigami for KDE-first. Neither looks native on the other desktop. Say which and why.

## UX conventions across platforms

The skeleton is per platform even when the brand is shared: dialog button order, the settings apply model, undo, and back behavior follow each target's `## UX conventions`, never one order for every OS (`ux-principles.md` §1). A framework that can't render a platform's dialog or button box natively imitates its order and roles, and Build Notes say so.
