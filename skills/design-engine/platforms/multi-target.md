# Multi-target

A native target, or one product on several. Desktop Linux: GTK/libadwaita for GNOME-first, Kirigami for KDE-first; neither looks native on the other desktop. Verified as of: 2026-12-11; who draws 2026-12-31.

## Brand layer vs platform layer

Default: **native per platform, brand in content.**

- **Brand layer (shared):** accent in each platform's slot, logo and app icon art, illustration style, icon placement and meaning (glyphs per platform: `elements/icons.md` → Per target), voice and copy, content hierarchy with its first answer (`direction/first-view.md` → First answer), product components (chart style, domain-object card), brand type for display moments only (body, controls, system text keep the platform face), density within platform options, motion *character* (calm or lively, level per screen type), signature moment.
- **Platform layer (per target):** navigation, window chrome, title bars, materials (Liquid Glass, Mica, Adwaita surfaces), system controls, type family and ramp, transitions and motion tokens, back and close behavior, menus and shortcuts, accessibility settings, dialog button order, settings apply model, undo.

**One brand design everywhere** (`look: custom`): only on user request; native per platform stays **Recommended** for new builds. Fits best in content-led apps (media, games, marketing-heavy commerce). Still keep the platform contract (`platforms/duties/all.md`): back gesture, Mac menu bar, Windows caption buttons and Snap, system text scaling, reduced motion and transparency. State the cost once: no more free platform design updates. Navigation stays where people expect it unless the user picked another place (`UX-H12`); other idioms are the app's own choice.

## Who draws the control?

Ask this before promising a native look from a framework.

- **The system draws** (SwiftUI, UIKit, Compose on Android, Expo UI, NativeScript, .NET MAUI): use the system's part and never paint over it. Glass, dynamic color and text size come free. NativeScript and MAUI show Android's older parts until the app turns Material 3 on.
- **The framework draws** (Flutter, Compose outside Android, Avalonia): parts are imitations. Say so once. Exception: Google's own Material parts, in Flutter's `material_ui` and in Compose, which are official as far as their changelog says. Structure, back, sheets and text size come first, materials last.
- **A web view draws** (Capacitor, Ionic, Tauri, Electron): web rules inside the page, system rules for window, back and safe areas.
- **Liquid Glass on iOS from a framework that draws:** not real. Put the system's own bar in, or use a solid bar. Never blur plus a white line.
- **Transitions and the back gesture** follow each platform, never one animation everywhere.

## What each look keeps

`settings.look` decides how much of `platforms/<os>/look.md` applies:

- `native`: all of it, the brand layer on top.
- `reference`: the look the user pointed to is the brand layer (`modes/mirror.md` → 2. Extract). Platform structure, targets and system parts stay unless the user says otherwise.
- `custom`: layout and look are the app's own. Where navigation sits and the platform contract stay (`platforms/duties/all.md`).
- `mixed`: the layers in `settings.look-scope` follow `custom`, every other layer `native`.

An unlisted part has no checked number: look it up (`rules/base.md` → Missing facts), or draw it as approximate (`rules/base.md` → Origin tags).

## Native by default

Each part follows its platform unless the user says otherwise. Shared layout never means shared controls.

| need | iOS | Android |
|---|---|---|
| one of few, inline | segmented control | segmented button or button group |
| one of many, in sheet | list rows with checkmark | radio list; filter chips if several stay on |
| filter by tags | tokens in search field, or menu | filter chips |
| primary action | toolbar or prominent button | FAB (one per screen) or filled button |
| back | back button with parent's title, swipe back | top app bar `arrow_back`, predictive back |
| more actions | `Menu` from `ellipsis` | `DropdownMenu` from `more_vert` |
| confirm destructive act | confirmation dialog with Cancel | verb dialog, or act then offer Undo |
| brief notice with undo | in-app banner or inline undo | Snackbar |
| text entry | plain field in list or form | filled or outlined field |
| on/off | toggle | switch |
| top-level sections | floating tab bar | navigation bar |
| sheet | detents and grabber | modal bottom sheet, drag handle |

Empty cell: look it up (`rules/base.md` → Missing facts); never borrow the other column.

## Library

- **One DESIGN.md** for all targets; brand tokens shared. A `## Platform mapping` table under Colors and Typography maps each brand token to each target slot. Never invent per-platform tokens.
- `settings.targets`: lead target first.
- **Pilot:** lead target's key screen plus one check screen on a second target, one with a different layout pull if there is one (phone vs desktop window): proves the brand layer travels. Not a second direction: it replaces the second screen; pilot stays at two (`modes/sketch.md` → Pilot).
- Bundles vary only the brand layer. Each sample page shows the lead target.
