---
version: alpha
name: TrailPulse
description: Hiking companion for iPhone, iPad, Android phone and tablet that shows what is still to climb, on a map that works without signal.
settings:
  status: confirmed 2026-12-31
  targets: [ios, android]
  look: native
  look-source: user
  market: global · suggested
  density: regular
  icon-set: platform
  icons: balanced
  range: safe
  borders: structural
  text-direction: ltr
  breakpoints: platform
  preview-devices: [iPhone 18 Pro, iPad Air 11, Pixel 11, Android tablet 1280x800]
colors:
  surface: "#f2f2f7"
  surface-raised: "#ffffff"
  on-surface: "#16161a"
  muted: "#5d5d66"
  border: "#d9d9de"
  primary: "#a3107c"
  on-primary: "#ffffff"
  primary-soft: "#f6e1ef"
  route: "#b01b88"
  route-strong: "#99106f"
  success: "#1a7748"
  warning: "#a83f00"
  error: "#c4122a"
  info: "#1d5f91"
  daylight: "#9a5b00"
  focus: "#a3107c"
  kind-1: "#1b66b8"
  kind-2: "#76502c"
  kind-3: "#1a7748"
  kind-4: "#4d5966"
  kind-5: "#bd4a00"
  profile-past: "#e3e5e0"
  profile-ground: "#c6ccc0"
  map-ground: "#f1f3ea"
  map-forest: "#d2e3c2"
  map-rock: "#e0e0de"
  map-contour: "#a4693a"
  map-water: "#2a79b3"
  map-lake: "#b2d8ec"
  surface-dark: "#000000"
  surface-raised-dark: "#1c1c1e"
  on-surface-dark: "#f4f4f6"
  muted-dark: "#a9a9b2"
  border-dark: "#38383c"
  primary-dark: "#f07fcd"
  on-primary-dark: "#33051f"
  primary-soft-dark: "#4a2140"
  route-dark: "#e560bd"
  route-strong-dark: "#f07fcd"
  warning-dark: "#ffa56b"
  error-dark: "#ff7a7e"
  info-dark: "#8fcbf0"
  daylight-dark: "#f0b45a"
  kind-1-dark: "#2f7fd3"
  kind-2-dark: "#98703f"
  kind-3-dark: "#2b8a59"
  kind-4-dark: "#687684"
  kind-5-dark: "#cd5a10"
  profile-past-dark: "#2c302c"
  profile-ground-dark: "#3c433b"
  map-ground-dark: "#252925"
  map-forest-dark: "#22342a"
  map-rock-dark: "#35383a"
  map-contour-dark: "#b48a63"
  map-water-dark: "#56a6da"
  map-lake-dark: "#1d4560"
typography:
  lead:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 58px
    fontWeight: 750
    lineHeight: 1
    letterSpacing: -0.01em
  map-name:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.2
  map-height:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 12.5px
    fontWeight: 500
    lineHeight: 1.2
  map-water:
    fontFamily: Sofia Sans Condensed
    fontSize: 14.5px
    fontWeight: 500
    lineHeight: 1.2
  body-ios:
    fontFamily: -apple-system, system-ui, sans-serif
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.294
    letterSpacing: -0.43px
  body-android:
    fontFamily: Roboto, Roboto Flex, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  ios-group: 26px
  ios-panel: 34px
  ios-capsule: 999px
  android-item: 4px
  android-group: 16px
  android-pane: 28px
  android-full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  half-1: 2px
  half-2: 6px
  half-3: 10px
  half-4: 14px
  half-5: 20px
  half-6: 28px
icons:
  trail: "navigation-arrow | navigation"
  log: "map-pin | location_on"
  hikes: "path | hiking"
  maps: "map-trifold | map"
  add-waypoint: "map-pin-plus | add_location_alt"
  water: "drop | water_drop"
  shelter: "house-line | cottage"
  viewpoint: "binoculars | visibility"
  junction: "signpost | signpost"
  hazard: "warning | warning"
  daylight: "sun-horizon | wb_twilight"
  layers: "stack | layers"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.ios-capsule}"
    height: 50px
  waypoint-row-selected:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.on-surface}"
  profile-above:
    backgroundColor: "{colors.route}"
---

## Overview
Direction: "What is still above you" [user]

For people already on the path, one hand free, in glare or rain, often without signal. They ask one thing again and again: what is left, and is there light enough for it? The first screen answers with one large number, the climb left, and draws it: the route's profile is cut at the walker's own height, and what is still to climb to the chosen place is filled, with a pale step for the ground beyond it. The same height is drawn on the map as a line, with a light tint over the ground above it.

Passed over: "The trail, unrolled" (the route as a vertical strip of places) and "Home before dark" (the familiar full map, led by the daylight to spare). Its daylight sentence was kept.

## Colors
Source: picked by the user on 2026-12-31, direction bundle 1, built from map printing. Red-violet is the overprint color on orienteering maps because nothing on the ground has it. No web research was done for the palette.
Jobs: action {colors.primary} · route and climb left {colors.route}, a shade of the same ink, because the route is what you act on · states {colors.success} saved, {colors.warning} not saved or after dark, {colors.error} mistake · kinds kind-1 = water with a drop, kind-2 = shelter with a house, kind-3 = viewpoint, kind-4 = junction with a signpost, kind-5 = hazard with a triangle · place: the ground above you and the selected row, in a pale step of the ink.
Both themes follow the system. Dark re-tunes the ink lighter with dark labels, the hill shading weaker and the ground dark green-gray; it is not an inversion. Map colors belong to the map and are never used for controls.

Limits, light: `border` 1.4:1 on `surface-raised`, `profile-ground` 1.6:1, `profile-past` 1.3:1: lines and areas, never text or the only sign. `route` 5.6:1 on `map-ground`, 3.8:1 on `profile-ground`: line and fill. `map-contour` 4.0:1 and `map-water` 4.2:1 on `map-ground`: lines, never small text. `muted` 5.3:1 or more on every surface: text.
Limits, dark: `border-dark` 1.5:1, `profile-ground-dark` 1.7:1: lines and areas only. White on `kind-1-dark` to `kind-5-dark` is 4.1:1 to 4.7:1: glyphs, never small text. `route-dark` 3.3:1 on `profile-ground-dark`: fill only.

## Platform mapping
| token | iOS, iPadOS | Android |
|---|---|---|
| primary | app tint, #a3107c / #f07fcd | `primary`, #9a1874 / #ffaedb |
| primary-soft | selected row #f6e1ef / #4a2140 | `secondaryContainer` #f8d9e8 / #5a3f4d; FAB `primaryContainer` #ffd8ec / #7a1159 |
| surface | grouped background #f2f2f7 / #000000 | `surface` #fff8f9 / #181215 |
| surface-raised | #ffffff / #1c1c1e | `surfaceContainerLow` #fbf1f5 / #201a1d; items `surfaceContainerHigh` #efe5ea / #2f282b |
| on-surface, muted | #16161a, #5d5d66 | `onSurface` #201a1d, `onSurfaceVariant` #514349 |
| error | #c4122a / #ff7a7e | `error` #ba1a1a / #ffb4ab |

Dynamic color is off on Android: the route on the map and the button must stay the same ink whatever the wallpaper. Cost: the app does not match the person's system palette.

Details: inline

## Typography
The system face does all the work of the interface: SF Pro on Apple, Roboto on Android, in the platform's own text styles. Sofia Sans Semi Condensed (Google Fonts, SIL Open Font License, license file not opened in this run) is for two things only: the lead number and the lettering on map and profile, where narrow letters leave more ground visible. Water names are slanted, as on printed topographic maps, in Sofia Sans Condensed. Fallback: the system face.

| token | iOS, iPadOS | Android |
|---|---|---|
| screen title | Large Title 34/41 bold | 28/36 regular |
| row title | Headline 17/22 semibold | Body Large 16/24 |
| second line | Footnote 13/18 | Body Medium 14/20 |
| tab label | 11/13 semibold (iPad 15) | Label Medium 12/16 |
| lead | 58 | 60 phone, 66 tablet |

Heights, times and distances use tabular figures.

Details: inline

## Layout
| screen | regions |
|---|---|
| iPhone, Android phone | map under the bars, route panel below it with a handle for a second, taller height; four sections at the bottom |
| iPad | map edge to edge, section bar at the top, places ahead at the right, profile strip below |
| Android tablet | navigation rail with the FAB, map pane, places ahead, profile strip as a supporting pane |
| Log, Hikes, Maps | phone: list, then a pushed detail; tablet: list and detail side by side |

Steps of 4; the half steps (2, 6, 10, 14, 20, 28) only inside controls and between lines of one part. Margins 16, on tablets 16 to 24. The order in the panel never changes: destination, number, profile, daylight, then the action. On a tablet the profile sits under the map as in a printed guidebook.

Details: inline

## Elevation & Depth
iOS: glass for floating controls over the map, menus, alerts and the section bar only; panels, rows and sheets are solid. Reduce Transparency and Increase Contrast make it solid. Android: tone separates panes; shadow only on the FAB, menus and controls that lie on the map.

Status bar: where the map or a list runs under it, the content fades out toward the top edge, on iOS over 66 pt (iPad 34) into the bar material, on Android phone over 56 dp into the surface. The clock, signal and battery never stand on bare map lines. The Android tablet needs none, its map starts below the bar.

Details: inline

## Shapes
iOS: capsules for controls, 26 for groups, 34 for panels. Android: 4 between rows of a group, 16 outside, 28 for panes and sheets, full for buttons.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| lead number with destination menu | — | all four files, `leadHead` | verified |
| climb profile with look-ahead | — | `profile`, `chartBox` | verified |
| topographic map | — | `LiveMap`, `mapInner`, `mapLabels` | built |
| waypoint pin and row | — | `mapLabels`, `logList` | verified |
| waypoint form | — | `sheet`, type `wp` | verified |
| offline map row with progress | — | `mapsList` | verified |
| select field, menu | — | `selectField`, `menu` | verified |
| slider, switch, checkbox, chip | — | `slider`, `sw`, `chk`, `logHead` | built |
| banner with undo (iOS), snackbar (Android) | — | `toast` | verified |

- **One of many** in a form: iOS a list row with its value and a pop-up menu, Android an outlined menu field as wide as the field. In a bar: a menu with a check mark.
- **On or off:** iOS switch. Android checkbox in the list of layers, switch for a single setting, chips for filters.
- **Text field:** iOS plain field in a grouped row, label at the left; Android outlined with its label in the border. An error stands under the field, with an icon and an example.
- **Slider:** iOS thin track with a wide knob; Android 16 dp track with a bar handle. The value is always written beside the label.
- **Profile:** drag or use the arrow keys to look ahead; the same spot shows on the map, with height, distance and time below. "Back to me" ends it.
- **Heights on the profile:** every label belongs to one mark. "You, 1,400 m" at your point, the chosen place's own height beside its ring in the action ink, "Top, 1,899 m" at the highest point still ahead when that is another point. A label never sits right above another place's mark; a mark closer than 16 px to the ring is left out.
- **Climb left:** the sum of every rise on the way. Where that is more than the difference in height, the line says "Climbs left to" and the highest point on the way is named: phone in the sentence below the profile, tablet as "Highest" under the distance. The arrow then points at that highest point, not at the place.
- **Heights of places:** one place, one height, on every hike, map, profile and list. A pass stands on the crest of its path.
- **Map at the start:** it opens on the way to the chosen place, then moves or zooms out by the least that keeps logged pins out from under chips and buttons. A place name goes to the side of its mark that the route leaves free.
- **Row value:** heights and times stand at the end edge, the distance from you below.

## Motion
| token | value | used for |
|---|---|---|
| panel | 300 ms, cubic-bezier(.2,.8,.2,1) | route panel, sheets |
| menu | 140 ms ease-out, from .96 | menus |
| switch | 180 ms ease-out | switches |
| notice | 200 ms ease-out | banner, snackbar |

Trail: operating, many looks an hour, level 1. The map follows the finger and does not glide. The position moves only while recording and can be paused. Native builds use the system's own transitions. Reduced motion: every change is instant.

| moment | trigger | pattern | feedback | reduced motion |
|---|---|---|---|---|
| choose a destination | menu or row | number, line and map change in place | the row fills, the ring moves on map and profile | the same |
| look ahead | drag on the profile | marker follows the finger | same spot on the map, values below | the same |
| log a waypoint | Save | sheet closes, pin appears | notice with Undo | instant |
| pull the panel | handle or drag | panel follows, then settles | more places ahead | jumps |

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Trail | — | ios-phone, ios-tablet, android-phone, android-tablet | built |
| Log, waypoint detail and form | — | same files | built |
| Hikes, hike detail | — | same files | built |
| Offline maps, save a map | — | same files | built |

States drawn: look-ahead · hike ended · paused · log empty, no match · name missing · route not saved offline · download running, stopped, new version · back after dark.

## Anti-slop ledger
**Signature:** your own height as a line across profile and map. What is still to climb to the chosen place is filled in full ink, the ground above you beyond it in a pale step.

**Rejected defaults:**
- full map with a small statistics row: what is left → the climb left leads, the map serves it
- forest green or safety orange as the accent: the route against the ground → overprint red-violet, which the ground never has
- contour lines as decoration: nothing → contours only where they are the map
- a wall of trail photos with star ratings: how hard a hike is → each hike as its profile, all on one scale
- streaks, badges and records: nothing

**Conventions:**
- Job: tell a walker what is left and whether there is light for it · compared: the climb and time left against the daylight left · answers first: how much climb is left to the next place? · world: contour, spot height, overprint, signpost, spring, col
- Tasks: see what is left (many times an hour); log a spring, fork or hazard (a few times a day); check that the map is saved (before leaving)
- Posture: transient · intermediate
- Use: seconds at a time, outdoors, gloves and glare, often no signal [suggested]
- Skeleton: four sections; tab bar on iOS, navigation bar or rail on Android; back returns to the same row; settings apply at once
- Skin: the profile, the map and its lettering
- Words: "hike", not "activity"; "waypoint", not "POI"; "saved map", not "tile pack"; "climb", not "elevation gain"
- Times: 4 km an hour on the flat, 300 m an hour up, 500 m an hour down; the longer part plus half the shorter. Always an estimate.

**Open problems:**
- system parts drawn from published or approximate metrics; iOS control heights, status bar and window insets need a check on a device · all files · 2026-12-31

**Deliberate exceptions:**
- `backdrop-blur` — Liquid Glass on floating controls, menus and the section bar only, solid under Reduce Transparency · platform · 2026-12-31
- `off-scale-spacing` — 3, 5, 7, 9, 13 and 18 px sit inside controls and beside glyphs, from each platform's control metrics · platform · 2026-12-31
- `icon-missing` — the search field carries its search icon, the scanner reads only the input · platform · 2026-12-31

## Do's and Don'ts
- Do: keep the number, the profile and the daylight sentence together and before the buttons.
- Do: show in words what a color says: "6.9 km not saved offline", "1 h 39 min before dark".
- Do: write every time as an estimate and every height with its unit.
- Don't: use the overprint ink for anything but the route, the climb left, the selection and the main action.
- Don't: use map colors on controls, or contour lines as a pattern.
- Don't: put glass on panels, rows or sheets.
- Don't: use Material chips, outlined fields or Material Symbols on iOS, or iOS switches and chevrons on Android.
- Don't: show a number without what it refers to, or a height beside a mark that has another height, or 0 for something unknown.
- Don't: add streaks, badges, star ratings or invented reviews.
- Don't: draw one-sided stripes, purple to blue gradients or glowing cards.
