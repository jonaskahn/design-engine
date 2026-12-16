# Multi-target

One product on several app types (web + mobile + desktop), several OS targets (iOS + Android), or a cross-platform framework. Verified as of: 2026-12-11.

## Brand layer vs platform layer

Default: **native per platform, brand in content.**

- **Brand layer (shared):** accent mapped to each platform's accent slot, logo and app icon art, illustration style, icon placement and meaning (glyphs come from each platform: `craft/icons.md` → Per target), voice and copy, content hierarchy, product-specific components (a chart style, a card for your domain object), brand type for display moments only (body, controls and system text keep the platform face), density among the platform's own options, motion *character* (calm or lively, which level each screen type gets) and the signature moment. This is the one definition; other files cite it.
- **Platform layer (per target):** navigation structure, window chrome and title bars, materials (Liquid Glass, Mica, Adwaita surfaces), system controls, type family and ramp, transitions and motion tokens, back and close behavior, menus and shortcuts, accessibility settings, dialog button order, settings apply model, undo.

**One brand design everywhere** only for content-led consumer apps (media, games, marketing-heavy commerce), and only when the user asks. Even then keep platform idioms: back gesture, tab placement, menu bar on Mac, caption buttons and Snap on Windows, system text scaling, reduced motion and transparency. State the cost once: the app stops picking up platform design updates for free.

## Native by default

Unless the user says how a part should look, each target draws it the way its platform does. Shared layout never means shared controls. Common pairs:

| need | iOS | Android |
|---|---|---|
| pick one of a few, inline | segmented control | segmented button or button group |
| pick one of many, in a sheet | list rows with a checkmark | radio list, or filter chips when several can stay on |
| filter by tags | tokens in the search field, or a menu | filter chips |
| primary action | toolbar button or prominent button | FAB (one per screen) or filled button |
| back | back button with the parent's title, swipe back | top app bar `arrow_back`, predictive back |
| more actions | `Menu` from `ellipsis` | `DropdownMenu` from `more_vert` |
| confirm a destructive act | confirmation dialog with Cancel | dialog with the verb, or act and offer Undo |
| brief notice with undo | in-app banner or inline undo | Snackbar |
| text entry | plain text field in a list or form | filled or outlined text field |
| on/off | toggle | switch |
| top-level sections | floating tab bar | navigation bar |
| sheet | sheet with detents and grabber | modal bottom sheet with drag handle |

A cell with no current platform answer: look it up (`core/rules.md` → Research → Missing facts), don't borrow the other column.

## Library

- **One DESIGN.md** for every target. Brand tokens are shared. A `## Platform mapping` table under Colors and Typography maps each brand token to each target's slot (`accent` → iOS app tint, M3 seed, WinUI accent, `--accent-bg-color`, Kirigami highlight). Never invent per-platform tokens.
- `settings.targets` lists the targets, lead target first.
- Component and screen files carry `platforms:`. A screen that differs per target holds one Structure and Motion Map block per target.
- **Pilot:** the lead target's key screen, plus one check screen on a second target that pulls the layout differently (phone vs desktop window). The check screen proves the brand layer travels. It is not a second direction, and it takes the place of the second screen, so the pilot stays at two (`library/library.md` → Which screens).
- Bundles vary only the brand layer. Each sample page shows the lead target.

## Frameworks

Which platform looks each cross-platform framework draws natively, and what to do when it imitates: `platforms/frameworks.md` → Frameworks. Load it only when a framework is in play.

## Desktop Linux

Pick one: GTK/libadwaita for GNOME-first, Kirigami for KDE-first. Neither looks native on the other desktop. Say which and why.
