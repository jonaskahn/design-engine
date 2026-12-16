# Mobile app

Native or hybrid mobile screens. Always load the OS files too: `platforms/ios.md` and/or `platforms/android.md`. They settle chrome, controls, materials, type, motion and icons. This file covers the product's screens and flows. Tells: `apps/tells.md`. Any preview, mockup or sample that draws a phone or tablet frame also loads `apps/mobile/devices.md`.

A responsive web page on a phone is not this type: it is web, mobile-first.

## Required context

Collect only what is missing:
- the screen or flow being designed;
- targets: iOS/iPadOS, Android, or both (tablets, foldables);
- framework, if decided (SwiftUI, UIKit, Compose, Flutter, React Native, Compose Multiplatform, MAUI…);
- user role and primary task;
- primary and secondary actions on the screen;
- data, entities and states needed;
- an existing design system or component library.

Posture leans transient: the primary task one step from launch, every gesture with a visible alternative.

## Decisions

**Look and platform approach:** one question, `core/look.md` → Look question. Native here means Liquid Glass on iOS and M3 Expressive on Android. Cost of one custom brand experience on mobile: it loses automatic glass, the glass slider, dynamic color and OS design updates.

**Navigation model:** defaults come from the OS file (iOS floating tab bar or the iOS 27 sidebar opt-in, `platforms/ios.md` → Default rules, rule 5; iPad sidebar-adaptable tabs; Android navigation bar → rail by window size class). Decide only what is product-specific: tab-based top level (3–5 destinations) · single stack with a home screen · hub with search as main entry · modal task flows on top.

**Screen structure:** single scrollable screen · segmented or tabbed screen · list-to-detail (split view on iPad, list-detail pane on Android tablets) · form-driven flow.

**Primary action:** toolbar or top app bar · bottom accessory or bottom app bar · FAB or FAB menu (Android only, one per screen) · inline in content.

**Sheets and modals:** sheet with detents for secondary tasks · full-screen modal for focused tasks · minimal modal use.

## Required states

Skeleton or loading · empty · offline · permission denied · pull-to-refresh · end of pagination · validation and error · destructive confirmation · resized window or split view (iPhone apps are resizable on iOS 27; Android multi-window).

## Emphasis

Thumb reach, safe areas and insets (edge-to-edge), minimum targets (`UX-F1`), text scaling, the OS accessibility settings in each OS file. Motion: native transitions and gestures first, a profile per screen.
