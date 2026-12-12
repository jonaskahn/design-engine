# Mobile App Branch

Use for native or hybrid mobile app screens. Always read the platform profile(s) too — `platforms/ios-ipados.md` and/or `platforms/android-m3e.md`; they settle navigation chrome, controls, materials, type, and motion. This branch covers what the profiles don't: the product's screens and flows.

## Required context

Missing facts to collect:

- the screen or flow being designed;
- target platform: iOS/iPadOS, Android, or both (and tablets/foldables);
- framework, if decided (SwiftUI, UIKit, Compose, Flutter, React Native, Compose Multiplatform, MAUI…);
- user role and primary task;
- primary and secondary actions on the screen;
- required data, entities, and states;
- existing design system or component library, if any.

The top three tasks and the posture go on the brief's Tasks and Posture lines (`ux-principles.md` §5). Mobile utilities are often transient: the primary task reachable in one step from launch, and every gesture with a visible alternative.

## Branch decisions

### Platform approach

- Native on each platform (recommended): Liquid Glass on iOS/iPadOS, Material 3 Expressive on Android
- Shared product layout, native chrome and controls per platform
- One custom brand experience on both (state the cost: loses automatic glass, slider, dynamic color, and OS design updates)

### Navigation model

Defaults come from the profile (iOS floating tab bar / iPad sidebar-adaptable tabs; Android navigation bar → rail by window size class). Decide only what is product-specific:

- Tab-based top level (3–5 destinations)
- Single stack with a home screen
- Hub with search as the main entry
- Modal task flows on top of either

### Screen structure

- Single scrollable screen
- Segmented or tabbed screen
- List-to-detail (adapts to split view on iPad / list-detail pane on Android tablets)
- Form-driven flow

### Primary action placement

- In the toolbar / top app bar
- Bottom accessory or bottom app bar
- FAB or FAB menu (Android only, one per screen)
- Inline within content

### Sheets and modals

- Sheet with detents for secondary tasks
- Full-screen modal for focused tasks
- Minimal modal use

## Required states

- Skeleton or loading
- Empty state
- Offline
- Permission denied
- Pull-to-refresh
- End-of-pagination
- Validation and error
- Destructive-action confirmation
- Resized window / split view (iPhone apps are resizable on iOS 27; Android multi-window)

## Emphasis

Thumb reach, safe areas and insets (edge-to-edge), minimum targets (44 pt iOS / 48 dp Android), text scaling, and the OS accessibility settings listed in each profile. Motion: native transitions and gestures first, a motion profile per screen, per `motion.md`.
