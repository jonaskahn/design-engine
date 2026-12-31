# Mobile app

Native or hybrid mobile screens and flows. Always load the OS files (`platforms/ios/look.md`, `platforms/android/look.md`): they settle chrome, controls, materials, type, motion, icons. Tells: `checks/app-tells.md`. Any preview drawing a phone or tablet frame also loads `platforms/device-frames.md`.

A responsive web page on a phone is web, mobile-first, not this type.

## Required context

Collect only what is missing: screen or flow · targets: iOS/iPadOS, Android or both (tablets, foldables) · framework if decided (SwiftUI, UIKit, Compose, Flutter, React Native, Compose Multiplatform, MAUI…) · role, primary task · primary and secondary actions · data, entities, states · design system or component library.

Posture leans transient: primary task one step from launch; every gesture has a visible alternative.

## Decisions

**Look and platform approach:** one question, `intake/look.md` → Look question. Native: Liquid Glass on iOS, M3 Expressive on Android. A custom brand experience loses automatic glass, the glass slider, dynamic color, OS design updates.

**Navigation model:** defaults from the OS files (`platforms/ios/look.md` → Default rules, rules 5 and 14; `platforms/android/look.md` → Default rules, rule 9). Decide only the product-specific: tab-based top level (3–5 destinations) · single stack with home screen · hub with search as main entry · modal task flows on top.

**Screen structure:** single scroll · segmented or tabbed · form-driven flow · and three that use a wide window:
- **List and detail** (iPad split view, Android list-detail pane). Narrow: one at a time, and back returns to the same row.
- **Feed:** set the smallest useful item width, the number of columns follows. One item may span several columns, reading order stays. Narrow: one column.
- **Supporting pane:** the main content plus help, filters or details that mean nothing without it, about 70 to 30. Narrow: below the content or in a sheet. Compose's own pane shows one at a time instead, so build the sheet.

**Primary action:** toolbar or top app bar · bottom accessory or app bar · FAB or FAB menu (Android only, one per screen) · inline.

**Sheets and modals:** detent sheet for secondary tasks · full-screen modal for focused tasks · minimal modals.

**First start:** a new app, or an app people open for the first time in this task: flow First run (`products/index.md` → Flow).

## Required states

Skeleton or loading · empty · offline · permission denied · pull-to-refresh · pagination end · validation and error · destructive confirmation · resized window or split view (iPhone apps resize on iOS 27; Android multi-window).

## Emphasis

Thumb reach, safe areas and insets (edge-to-edge), minimum targets (`UX-F1`), text scaling, OS accessibility settings (OS files). Motion: native transitions and gestures first; a profile per screen.
