# GNOME — default look

Verified as of 2026-12-15 · GNOME 51 "A Coruña" (2026-09-16) · libadwaita 1.10.0 (stable branch `libadwaita-1-10`) · GTK 4.23 · next check 2027-03 (GNOME 52 due 2027-03-17)

All sizes are CSS px at scale 1 unless they say sp or pt. "derived" means arithmetic on verified values (min-size plus padding), not a measured render.

## Sources
- HIG: https://developer.gnome.org/hig/
- HIG adaptive: https://developer.gnome.org/hig/guidelines/adaptive.html
- HIG UI icons: https://developer.gnome.org/hig/guidelines/ui-icons.html
- HIG header bars: https://developer.gnome.org/hig/patterns/containers/header-bars.html
- libadwaita docs: https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/
- libadwaita CSS variables: https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/css-variables.html
- libadwaita adaptive layouts: https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/adaptive-layouts.html
- libadwaita stylesheet 1.10: https://gitlab.gnome.org/GNOME/libadwaita/-/tree/libadwaita-1-10/src/stylesheet
- GNOME 51 developers: https://release.gnome.org/51/developers/
- wm schema: https://gitlab.gnome.org/GNOME/gsettings-desktop-schemas/-/raw/master/schemas/org.gnome.desktop.wm.preferences.gschema.xml.in
- Icon theme license: https://gitlab.gnome.org/GNOME/adwaita-icon-theme/-/raw/master/COPYING
- libadwaita source 1.10 (AdwClamp, `_colors.scss`, `_lists.scss`, NEWS): https://github.com/GNOME/libadwaita/tree/libadwaita-1-10/src
- GtkSwitch measure: https://github.com/GNOME/gtk/blob/main/gtk/gtkswitch.c
- Adwaita fonts license: https://raw.githubusercontent.com/GNOME/adwaita-fonts/main/LICENSE
- Inter license: https://raw.githubusercontent.com/rsms/inter/master/LICENSE.txt

## When this is the default
`settings.look: native` for a GNOME target: GTK 4 with libadwaita (C, Rust, Python, Vala, GJS, Go, Blueprint). A KDE target uses `platforms/kde.md`; a Qt app on GNOME uses `platforms/qt.md` with this file for chrome. Flutter or web imitations of Adwaita are look-alikes: these numbers guide them, but they are not native. Does not cover GTK 3 or apps without libadwaita.

## Default rules
1. Draw libadwaita 1.10 on GNOME 51. Recheck when GNOME 52 ships.
2. UI text is Adwaita Sans 11pt, code is Adwaita Mono 11pt. No other UI font.
3. Use only the libadwaita type ramp (table below). No all caps.
4. Button, toggle, header-bar title and button-row labels are bold. Content text is sentence case.
5. Standard controls are 34px tall with a 9px radius. Text buttons pad 17px horizontally; icon buttons are 34×34.
6. The window has 15px corners and the CSD shadow; corners go square when maximized, fullscreen or tiled.
7. The top bar is an AdwHeaderBar (46px inside AdwToolbarView): flat icon buttons, bold centred title, primary menu at the end, one close button at the trailing edge. No minimize, maximize or menubar.
8. Surfaces come from libadwaita variables (Colour table). Text is rgb(0 0 6 / 80%) on light, #ffffff on dark.
9. The user's accent (default blue #3584e4) colours only suggested actions, switches, checks, sliders, selection and focus. At most one suggested-action per view.
10. Settings and forms are boxed lists: 12px-radius card, 54px rows (50px header plus 2px padding top and bottom), 12px side padding, a 1px divider under every row but the last, AdwClamp column (600sp) with 24px / 12px margins, 24px between groups.
11. Grouped content uses `.card` (12px radius, three-layer soft shadow), never a hand-drawn bordered box.
12. Segmented choices use AdwToggleGroup (34px, 3px inset, white active segment), never a row of linked buttons.
13. 3–5 peer views: view switcher in the header bar, moving to a bottom bar below 550sp. More: AdwSidebar (25%, 180–280sp, 36px rows, 9px radius), collapsing into a navigation stack below 400sp.
14. Layouts work from 360×294px (phone) to 1024×600px and up (desktop). Breakpoints are in sp so they follow text size.
15. Popovers have 15px radius with 32px menu items; tooltips 9px radius, white on rgb(0 0 6 / 80%); alert dialogs 18px radius with 44px buttons. Dialogs become bottom sheets when narrow.
16. Transient feedback is a bottom pill toast with Undo. Empty states are AdwStatusPage: 128px dimmed icon, `.title-1`.
17. Icons are 16px Adwaita symbolics; 32, 64 or 128 only when large. No other sizes.
18. Spacing stays on the 6px grid: 3px half-steps, 12px and 24px blocks.
19. State changes animate at 200ms ease-out-quad; motion drops when reduced motion is on.
20. Check every preview in light, dark and high contrast (`prefers-contrast: more`), narrow and wide.

## Foundations

**Type ramp** (`_labels.scss`; base 11pt, ≈14.67px at 96 dpi, px derived) ✓

| class | size | weight | line-height | ≈px |
|---|---|---|---|---|
| `.title-1` | 181% | 800 | - | 26.5 |
| `.title-2` | 136% | 800 | - | 20 |
| `.title-3` | 136% | 700 | - | 20 |
| `.title-4` | 118% | 700 | - | 17.3 |
| `.heading` | 100% | 700 | - | 14.67 |
| `.body` | 100% | 400 | 140% | 14.67 |
| `.caption-heading` | 82% | 700 | - | 12 |
| `.caption` | 82% | 400 | 140% | 12 |
| `.document` | 12pt | - | 140% | 16 |
| `.monospace` | 11pt Adwaita Mono | - | - | 14.67 |
| `.numeric` | tabular-nums | - | - | - |

- Schema defaults: `font-name` and `document-font-name` 'Adwaita Sans 11', `monospace-font-name` 'Adwaita Mono 11', titlebar 'Adwaita Sans Bold 11' ✓. libadwaita's `--document-font-size` is 12pt ✓, so `.document` renders at 12pt, not the schema's 11.
- Subtitles: `font-size: smaller` plus `.dimmed` ✓.
- Typographic characters (HIG): curly quotes, × U+00D7, … U+2026, ’ U+2019, • U+2022, en dash for ranges, narrow no-break space before units ✓.

**Spacing** ✓: base 6px, 3px half-steps, 12px blocks. Menu margin 6px, menu padding 12px, toolbar and header-bar spacing 6px, AdwPreferencesPage margin 24px 12px with 24px between groups, group spacing 6px, status page margin 36px 12px (compact 24px). Separator 1px; `.spacer` 12px.

**Radius scale** ✓ (`_common.scss`)

| token | value | used by |
|---|---|---|
| `$check_radius` | 6px | checkbox, toggle inside a group |
| `$button_radius` | 9px | buttons, entries, toggle groups, tabs, tooltip |
| `$menu_radius` | 9px | menu items, sidebar rows |
| `$card_radius` | 12px | cards, boxed lists, frames |
| `$popover_radius` | 15px | popovers, menus |
| `$dialog_radius` | 15px | AdwDialog floating |
| `--window-radius` | 15px | window; 0 maximized, fullscreen, tiled |
| OSD toolbar | 15px | |
| `$alert_radius` | 18px | AdwAlertDialog |
| pill, circular / toast | 9999px / 150px | |
| switch track / trough | 14px / 99px | switch; scale, progress |

**Colour** ✓ (css-variables page; light / dark)

| role | light | dark |
|---|---|---|
| window | #fafafb | #222226 |
| view | #ffffff | #1d1d20 |
| header bar (backdrop) | #ffffff (#fafafb) | #2e2e32 (#222226) |
| sidebar (backdrop) | #ebebed (#f2f2f4) | #2e2e32 (#28282c) |
| secondary sidebar | #f3f3f5 | #28282c |
| card | #ffffff | rgb(255 255 255 / 8%) |
| dialog / popover | #fafafb / #ffffff | #36363a / #36363a |
| destructive / success / warning bg | #e01b24 / #2ec27e / #e5a50a | #c01c28 / #26a269 / #cd9309 |

- Accents (`--accent-<name>`, default blue): blue #3584e4 · teal #2190a4 · green #3a944a · yellow #c88800 · orange #ed5b00 · red #e62d42 · pink #d56199 · purple #9141ac · slate #6f8396. `--accent-fg-color` #ffffff. `--accent-color` (text, icon) is computed in oklab: blue gives #0461be light, #81d0ff dark ✓.
- Fills are currentColor tints: buttons 10% / 15% hover / 30% active; boxed-list rows 3% hover / 8% active ✓.
- Named stylesheet colours (`_colors.scss`) ✓: `$hover_color` currentColor 7% (active 16%) · `$selected_color` currentColor 10% (hover 13%, active 19%); in views accent bg 25% (32% / 39%) · `$trough_color` currentColor 15% (hover 20%, active 25%; HC 30 / 40 / 50%) · `$slider_color` white 80% mixed with the view bg (hover white) · `$toast_bg_color` #505053, text white · `$window_outline_color` rgb(255 255 255 / 7%) (HC 30%), drawn as a 1px inset outline on the window. Focus ring: `--accent-color` at 50% (HC 80%).
- `--border-opacity` 15% (HC 50%), `--dim-opacity` 55% (HC 90%), `--disabled-opacity` 50% (HC 40%). High contrast adds 1px borders to buttons, entries, toggle groups, rows, popovers, cards ✓.
- No materials or blur. Card shadow `0 0 0 1px rgb(0 0 6/3%), 0 1px 3px 1px rgb(0 0 6/7%), 0 2px 6px 2px rgb(0 0 6/3%)`; popover `0 0 0 1px rgb(0 0 0/5%), 0 1px 5px 1px rgb(0 0 0/9%), 0 2px 14px 3px rgb(0 0 0/5%)` ✓.

**Density** ✓: one density. Controls 34px; menus 32px and sidebar rows 36px; `.collapse-spacing` header bar 40px.

**Motion** ✓: button, row and toggle transitions 200ms `cubic-bezier(0.25, 0.46, 0.45, 0.94)`; backdrop 200ms ease-out; tab separators 150ms ease-in-out; expander arrow 200ms. Reduced motion: most libadwaita widgets (1.9), GtkSpinner, GtkStack, GtkRevealer (GTK 4.23), the shell (GNOME 51). `enable-animations` default true.

## Control metrics

All from the `libadwaita-1-10` stylesheet unless noted.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Text button (also suggested, destructive) | 34px (derived) | 5px 17px | 9px | - | 34 | ✓ _buttons.scss |
| Pill button | 44px (derived) | 10px 32px | 9999px | - | 44 | ✓ _buttons.scss |
| Icon button / circular | 34×34 (derived) | 5px / 0 | 9px / 9999px | 16px | 34 | ✓ _buttons.scss |
| Icon + text button | 34px | 5px 9px, 4px gap | 9px | 16px | 34 | ✓ _buttons.scss |
| OSD button | min 32×32 | - | 9px | - | 32 | ✓ _buttons.scss |
| Entry | 34px | 0 9px, 6px icon gap | 9px | 16px at 70% | 34 | ✓ _entries.scss |
| Checkbox / radio | 20px box (derived) | 3px (text 4px), 4px gap | 6px / 50% | 14px glyph | 26 (derived) | ✓ _checks.scss |
| Switch | 46×26 (derived: GtkSwitch is 2 × the 20px slider wide, plus 3px padding) | 3px | track 14px, knob 50% | - | 26 | ✓ _switch.scss, gtkswitch.c `gtk_switch_measure` |
| Slider | scale min 10px; knob 20px | 12px | trough 99px | - | 20 | ✓ _scale.scss |
| Toggle group | 34px (3px inset + 28px toggles) (derived) | toggle 0 8px | group 9px, toggle 6px; `.round` 17 / 14px | 16px | 34 | ✓ _toggle-group.scss |
| Boxed-list row (AdwActionRow) | 54px (derived: 50px min header + 2px row padding top and bottom); 1px divider below every row but the last | 12px sides, 6px title block, 3px title–subtitle | 12px on first/last | 16px | 54 | ✓ _lists.scss |
| Button row (AdwButtonRow) | 40px min | 12px sides | 12px in list | 16px | 40 | ✓ _lists.scss |
| Rich list row | 32px min | 8px 12px, 12px gap | - | - | 32 | ✓ _lists.scss |
| Menu item | 32px min, 40px min width | 0 12px | 9px | 14px check, 16px arrow | 32 | ✓ _menus.scss |
| Popover / menu popover | content / 120px min width | 8px / 6px | 15px | - | - | ✓ _popovers.scss, _menus.scss |
| Tooltip | content | 6px 10px | 9px | - | - | ✓ _tooltip.scss |
| Tab (AdwTabBar) | 34px (derived) | 4px | 9px | close 24px circle | 34 | ✓ _tab-view.scss |
| View switcher, wide | 34px | 2px 12px, 6px gap | 9px | 16px | 34 | ✓ _view-switcher.scss |
| View switcher bar, narrow | label 18px min | 4px top | - | 16px | - | ✓ _view-switcher.scss |
| Header bar | 46px in AdwToolbarView or as titlebar; 47px standalone; 40px `.collapse-spacing` | 6px 7px 7px 7px, 6px gap | 0 | 16px | 34 | ✓ _header-bar.scss |
| Toolbar / action bar | - | 6px / 7px 6px 6px 6px, 6px gap | OSD 15px | 16px | 34 | ✓ _toolbars.scss |
| Sidebar row: `.navigation-sidebar` / AdwSidebar | 36px min | 0 8px, margin 0 6px 2px / 3px 14px, 12px icon gap | 9px | 16px | 36 | ✓ _sidebars.scss |
| Split-view sidebar | 25%, 180–280sp | - | - | - | - | ✓ NavigationSplitView docs |
| AdwDialog floating | content | - | 15px | - | - | ✓ _dialogs.scss |
| Bottom sheet | full width; 30px side margins when not narrow | - | - | - | - | ✓ _dialogs.scss |
| Alert dialog | buttons 44px (derived), 60px min width | message 32px top, 24px sides; responses 24px (12px top), 12px gap | sheet 18px, buttons 12px | - | 44 | ✓ _message-dialog.scss |
| Progress bar | trough 8px, 150px min width; `.osd` 2px | - | 99px | - | - | ✓ _progress-bar.scss |
| Toast | content; margin 12px, 24px bottom | 6px (12px start), 6px gap | 150px | - | - | ✓ _misc.scss |
| Status page | icon 128px (compact 96, spinner 64) | margin 36px 12px, 36px gap | - | 128px, weight 134 | - | ✓ _misc.scss |
| Preferences group header | 34px min | 6px gap | - | - | - | ✓ _preferences.scss |

Chips or tags: no libadwaita widget ✓. AdwClamp and AdwClampLayout: maximum-size 600, tightening-threshold 400, unit sp, so both follow text size ✓ adw-clamp.c, adw-clamp-layout.c.

## Frame

| item | value | status · source |
|---|---|---|
| Decorations | client-side; the header bar is the title bar | ✓ _window.scss |
| Window corners | 15px; 0 when maximized, fullscreen or tiled | ✓ css-variables, _window.scss |
| Button layout | `appmenu:close`: close only, at the trailing (right) end. No minimize, maximize | ✓ wm schema |
| Close button | 24px visible circle (16px icon + 4px) in a 34px hit area (derived); fill currentColor 10% / 15% hover / 30% active; 3px between buttons | ✓ _header-bar.scss |
| Title | system font, bold, centred, 12px side padding; subtitle smaller, dimmed | ✓ wm schema, _header-bar.scss |
| Title-bar clicks | double: maximize; right: window menu; middle: nothing | ✓ wm schema |
| Focused shadow | `0 0 14px 5px rgb(0 0 0/15%), 0 0 5px 2px rgb(0 0 0/10%), 0 0 0 1px rgb(0 0 0/5%)` | ✓ _window.scss |
| Unfocused | `0 0 14px 5px transparent, 0 0 10px 5px rgb(0 0 0/8%), 0 0 0 1px rgb(0 0 0/5%)`; header bar takes the backdrop colour, contents at 50% opacity | ✓ _window.scss, _header-bar.scss |
| Window outline | `1px solid $window_outline_color`, offset -1px | ✓ _window.scss |
| Split views | window buttons hidden in the middle of a split view | ✓ NavigationSplitView docs |
| Minimum size | desktop 1024×600px; phone-capable apps scale to 360×294px | ✓ HIG adaptive |
| Breakpoints | view switcher → bottom bar `max-width: 550sp`; sidebars collapse `400sp`; triple pane `860sp` then `500sp`; tab bar `500px`; AdwMultiLayoutView `400sp` | ✓ adaptive-layouts |
| Triple pane | outer min 470 / max 780 / fraction 0.47; inner max 260 / fraction 0.38 | ✓ adaptive-layouts |
| Materials | none: flat fills and shadows, no blur | ✓ stylesheet |

## Icons and fonts in previews
- Icons: Adwaita symbolic set, 16×16px (also 32, 64, 128), 2px main strokes, pixel-aligned, recoloured by the toolkit ✓. Full colour only for app icons and large content items.
- adwaita-icon-theme license: LGPLv3 or CC BY-SA 3.0 US ✓. Credit line: "GNOME Project" is enough; link to www.gnome.org where available. Keep the icons under share-alike.
- Icon Development Kit: CC0-1.0 (GitLab license detection) ✓. Prefer its glyphs where they exist: no attribution. Browse with the Icon Library app.
- Where allowed: local mockups and public previews, with the credit above. No stand-in needed.
- Fonts: Adwaita Sans and Adwaita Mono, SIL OFL 1.1 ✓ adwaita-fonts LICENSE. Load by name; OFL allows bundling them in a preview.
- Font stack: `"Adwaita Sans", Inter, sans-serif`; mono `"Adwaita Mono", monospace`. Inter is the upstream family, also SIL OFL 1.1 ✓ Inter LICENSE.txt.

## Native parts
- Window and top bar: AdwApplicationWindow + AdwToolbarView + AdwHeaderBar. 3–5 peer views: AdwViewSwitcher, AdwViewSwitcherBar when narrow.
- Many sections: AdwSidebar or AdwViewSwitcherSidebar in AdwNavigationSplitView; AdwOverlaySplitView for an overlay sidebar.
- Drill-down: AdwNavigationView (back button, swipe).
- Segmented choice: AdwToggleGroup; view switch inside content: AdwInlineViewSwitcher.
- Settings: AdwPreferencesDialog with boxed lists of AdwActionRow, AdwSwitchRow, AdwButtonRow.
- Confirmation: AdwAlertDialog; responses go side by side or stacked by available space, and by default stack at medium sizes ✓ adw-alert-dialog.c. Other modal tasks: AdwDialog (bottom sheet when narrow), AdwBottomSheet.
- Menus: primary menu button (`open-menu-symbolic`) with a GtkPopoverMenu.
- Feedback: AdwToastOverlay, AdwSpinner, AdwBanner. Empty: AdwStatusPage.
- Documents: AdwTabView, AdwTabBar, AdwTabOverview. About and shortcuts: AdwAboutDialog, AdwShortcutsDialog (AdwApplication adds `app.shortcuts` on Ctrl+? when a `shortcuts-dialog.ui` resource defines it ✓ adw-application.c).

## Open items
- Rendered GtkSwitch and boxed-list row sizes: derived from source only. Confirm in GTK Inspector.
- Open: pt-to-px (11pt ≈ 14.67px assumes 96 dpi at scale 1); Icon Development Kit COPYING.md text (only GitLab's detection read).
- Open: AdwAlertDialog left-to-right response order; the source docs only say buttons stack vertically at medium sizes.
- Recheck libadwaita 1.11 (GNOME 52) after 52.alpha on 2027-01-09.


<!-- merged from platforms/gnome.md -->

# GNOME — GTK 4 / libadwaita

Verified as of: 2026-12-14. Current: GNOME 51 (2026-09-16) with libadwaita 1.10.0 and GTK 4.23. GNOME 50 / libadwaita 1.9 is oldstable. libadwaita `main` is 1.11.alpha; GNOME 52 is due 2027-03-17 (alpha 2027-01-09).
Sources: https://developer.gnome.org/hig/ · https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/ · https://release.gnome.org/51/developers/

Sizes, radii, type and frames: `platforms/gnome.md`.

## Default

libadwaita widgets, header bar, system accent, Adwaita Sans, adaptive layouts. Brand belongs in the app icon, illustration, content and, optionally, a fixed accent override.

Deviate (custom CSS, a brand accent) only through libadwaita's CSS variables, so dark and high contrast still work. A GNOME-first app won't look native on KDE: say so if KDE users matter.

## Recent changes

- **1.8 (GNOME 49):** AdwShortcutsDialog / AdwShortcutLabel, CSS media queries, `.document` style class, optimized window and dialog shadows (NEWS wording; values in `platforms/gnome.md`).
- **1.9 (GNOME 50):** AdwSidebar (sections, tooltips, context menus, drop targets) and AdwViewSwitcherSidebar (replaces GtkStackSidebar); most widgets honor the system reduced-motion preference; autoloaded `style-dark.css` / `style-hc.css` / `style-hc-dark.css` deprecated: use `style.css` with media queries.
- **1.10 (GNOME 51):** AdwCssClassBinding; `:prefix` / `:suffix` on AdwSidebar and AdwViewSwitcherSidebar; AdwOverlaySplitView's overlay sidebar gets its own style class; AdwEnumListModel deprecated (use GtkEnumList); AdwSpinnerPaintable supports icon weight.
- **GTK 4.23 (GNOME 51):** GtkSvg renders all SVG icons, GtkSpinner is an animated SVG; GtkSpinner, GtkStack and GtkRevealer respect reduced motion; CSS `font-width`; the stylesheet sets `-gtk-icon-weight`.
- **GNOME 48:** Adwaita Sans (custom Inter) and Adwaita Mono (custom Iosevka) became the system fonts; buttons and entries slightly more rounded. That they replaced Cantarell and Source Code Pro is `[knowledge]`.

## Tokens

- **Accent:** follows the system by default (nine accents, values in `platforms/gnome.md`). Use `--accent-bg-color`, `--accent-fg-color`, `--accent-color` (standalone text or icon variant). Override: `:root { --accent-bg-color: var(--accent-green); }`.
- **Fonts:** Adwaita Sans (UI), Adwaita Mono, through `--document-font-family` and `--monospace-font-family`.
- **Style classes:** `.suggested-action`, `.destructive-action`, `.flat`, `.raised`, `.pill`, `.circular`, `.title-1`…`.title-4`, `.heading`, `.body`, `.caption`, `.caption-heading`, `.document`, `.monospace`, `.numeric`, `.dimmed`, `.boxed-list`, `.boxed-list-separate`, `.card`, `.activatable`, `.frame`, `.property`, `.navigation-sidebar`, `.toolbar`, `.spacer`, `.osd`, `.linked`, `.inline`, `.round` (toggle group), `.compact` (status page), `.selection-mode`, `.icon-dropshadow` / `.lowres-icon`, `.accent` / `.success` / `.warning` / `.error`.
- **Copy:** header capitalization for titles and header buttons, sentence case elsewhere.

## Structure

AdwApplicationWindow + AdwToolbarView + AdwHeaderBar (no menubar: a primary menu plus header actions). Window controls: close only, at the trailing end (`appmenu:close`); never draw minimize or maximize by default. AdwToggleGroup for segmented choices, AdwInlineViewSwitcher for view switching inside content. AdwViewSwitcher / AdwViewSwitcherBar for 3–5 top-level views, AdwSidebar for more. AdwPreferencesDialog with boxed lists for settings. AdwStatusPage for empty states. AdwTabView / AdwTabOverview for documents. AdwToastOverlay for transient feedback; AdwAlertDialog for confirmation. AdwAboutDialog.

**Adaptive:** AdwBreakpoint restructures by available size; AdwNavigationSplitView collapses into AdwNavigationView; AdwOverlaySplitView turns the sidebar into an overlay; AdwBottomSheet; AdwMultiLayoutView; AdwDialog becomes a bottom sheet when narrow. Target phone sizes as well as desktop sizes; express breakpoints in sp so they follow text size (minimums and breakpoints in `platforms/gnome.md`).

**Header bar:** start = main actions (new, add, open, back); centre = title or view switcher; end = menus. Few controls, flat, each with a tooltip. No label-only, suggested or linked buttons in the main header bar; group with `.spacer` separators, not `.linked`. Leave blank space for dragging.

## Accessibility settings

High contrast, large text, reduced motion, system dark style, Orca, keyboard navigation and mnemonics, the user's accent.

## Motion

Inherit `AdwNavigationView` push and pop with swipe, `AdwNavigationSplitView` collapse, `AdwDialog` (bottom sheet when narrow), `AdwToast`, `AdwTabOverview`, `AdwCarousel`, `AdwBottomSheet`.

| relationship | API |
|---|---|
| hierarchy | `AdwNavigationView` (swipe-back) |
| peers | `AdwViewStack` (crossfade only with `enable-transitions`) |
| sequence | `AdwCarousel` |
| temporary task | `AdwDialog` |
| anchored transient | `GtkPopover` |
| in-place change | `AdwTimedAnimation` |
| list change | `GtkListView` model changes |
| content arrival | `AdwSpinner` → content |
| gesture | `AdwSwipeTracker` + `AdwSpringAnimation` |

- Tune with `AdwTimedAnimation` (duration + `AdwEasing` such as `ADW_EASE_OUT_CUBIC`) for system-triggered changes; `AdwSpringAnimation` with `AdwSpringParams` (damping ratio, mass, stiffness; `clamp` forbids overshoot) for gestures.
- Switch: Settings › Accessibility › Reduce Animation (`gtk-enable-animations`). Adwaita animations skip themselves; libadwaita 1.9 widgets honor reduced motion.
- Test: the switch on, and GTK Inspector.

## Icons

Adwaita symbolic icons (`*-symbolic`), recolored by the theme. App-specific symbolics drawn in the same style; copy glyphs from the Icon Development Kit and browse them with the Icon Library app. Full-colour icons only for the app icon and large content items. Sizes and licenses: `platforms/gnome.md`.

## Implementation

C · Rust (gtk4-rs, libadwaita-rs, Relm4) · Python (PyGObject) · Vala · JavaScript (GJS) · Go (gotk4) · Blueprint for UI definitions. Flutter libadwaita packages and web imitations are look-alikes only.

## Verification tools

Accerciser (AT-SPI tree), Orca smoke test, GTK Inspector (Ctrl+Shift+D) for CSS and widget tree, screenshots in light / dark / high contrast × narrow / wide.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** header bar title or view switcher, sidebar for many sections, back button from AdwNavigationView.
- **Signifiers:** flat buttons only in header bars and toolbars; buttons in content keep their frame.
- **Dialog buttons** (not re-verified 2026-12-14): AdwAlertDialog puts the affirmative trailing (Cancel, then the action). Destructive responses use the destructive appearance; the safe response is default and close response.
- **Destructive:** prefer acting at once with an AdwToast Undo; an alert naming the object for anything irreversible.
- **Undo:** AdwToast with "Undo" for deletes; Ctrl+Z in editors.
- **Settings apply model:** AdwPreferencesDialog applies instantly. No OK or Apply.
- **Shortcuts:** GNOME standard shortcuts, listed in AdwShortcutsDialog, opened with Ctrl+? (not re-verified 2026-12-14).
- **Feedback:** AdwSpinner, toasts, progress in the header bar.

## Tells

Add to Avoid when not chosen: a menubar · hard-coded colors instead of accent variables · custom CSS breaking dark or high contrast · more than one suggested-action per view · title case everywhere · hand-made 1 px bordered cards instead of `.card` or boxed lists · fixed-width windows that don't adapt · GtkStackSidebar in new code · bundled fonts replacing Adwaita Sans · minimize and maximize buttons in the default chrome · a row of linked buttons instead of AdwToggleGroup · round window corners when maximized or tiled · deprecated classes: `.flat` on header bars (1.4, use AdwToolbarView), `.dim-label` (1.7, use `.dimmed`), `.opaque` (1.6), `.large-title` (1.2), `.content`, `.sidebar`, `.app-notification` · AdwEnumListModel in new code (1.10, use GtkEnumList).
