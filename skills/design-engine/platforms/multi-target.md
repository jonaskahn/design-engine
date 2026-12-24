# Multi-target

Any native target, or one product on several app types or OS targets. Cross-platform framework in use: `extras/platforms/frameworks.md` → Frameworks. Desktop Linux: GTK/libadwaita for GNOME-first, Kirigami for KDE-first; neither looks native on the other desktop. Say which and why. Verified as of: 2026-12-11.

## Brand layer vs platform layer

Default: **native per platform, brand in content.**

- **Brand layer (shared):** accent in each platform's slot, logo and app icon art, illustration style, icon placement and meaning (glyphs per platform: `elements/icons.md` → Per target), voice and copy, content hierarchy, product components (chart style, domain-object card), brand type for display moments only (body, controls, system text keep the platform face), density within platform options, motion *character* (calm or lively, level per screen type), signature moment.
- **Platform layer (per target):** navigation, window chrome, title bars, materials (Liquid Glass, Mica, Adwaita surfaces), system controls, type family and ramp, transitions and motion tokens, back and close behavior, menus and shortcuts, accessibility settings, dialog button order, settings apply model, undo.

**One brand design everywhere** (`look: custom`): only on user request; native per platform stays **Recommended** for new builds. Fits best in content-led apps (media, games, marketing-heavy commerce). Still keep the platform contract (`platforms/duties/all.md`): back gesture, Mac menu bar, Windows caption buttons and Snap, system text scaling, reduced motion and transparency. State the cost once: no more free platform design updates. Tab placement and other idioms are the app's own choice.

## What each look keeps

`settings.look` decides how much of `platforms/<os>/look.md` applies:

- `native`: all of it, the brand layer on top.
- `reference`: the look the user pointed to is the brand layer (`modes/mirror.md` → 2. Extract). Platform structure, targets and system parts stay unless the user says otherwise.
- `custom`: structure and look are the app's own. The platform contract stays (`platforms/duties/all.md`).
- `mixed`: the layers in `settings.look-scope` follow `custom`, every other layer `native`.

An unlisted part has no checked number: look it up (`extras/intake/research.md` → Missing facts), or draw it as approximate (`rules/base.md` → Origin tags).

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

Empty cell: look it up (`extras/intake/research.md` → Missing facts); never borrow the other column.

## Library

- **One DESIGN.md** for all targets; brand tokens shared. A `## Platform mapping` table under Colors and Typography maps each brand token to each target slot (slot examples: `extras/delivery/templates/library-files.md`). Never invent per-platform tokens.
- `settings.targets` (lead first), file `platforms:` and per-target Structure and Motion Map blocks: `extras/delivery/templates/library-files.md`.
- **Pilot:** lead target's key screen plus one check screen on a second target, one with a different layout pull if there is one (phone vs desktop window): proves the brand layer travels. Not a second direction: it replaces the second screen; pilot stays at two (`extras/delivery/pilot.md` → Which screens).
- Bundles vary only the brand layer. Each sample page shows the lead target.
