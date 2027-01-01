---
version: alpha
name: Backroom Sessions
description: An Apple TV app for concerts recorded in small rooms, where every song has the colour of light it was played under.
settings:
  status: confirmed 2027-01-01
  targets: [tvos]
  look: mixed
  look-source: suggested
  look-scope: [content]
  market: global · suggested
  density: comfortable
  icon-set: platform
  icons: essential
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: platform
colors:
  surface: "#14151F"
  surface-raised: "#37333F"
  selected: "#5C5766"
  on-surface: "#FBF6EC"
  muted: "#DCD5CA"
  primary: "#FBF6EC"
  on-primary: "#17141C"
  focus: "#FBF6EC"
  gel-amber: "#F59A23"
  gel-straw: "#F7CF6B"
  gel-ember: "#E8432C"
  gel-rose: "#F2728F"
  gel-plum: "#9A4FD0"
  gel-ink: "#3350DC"
  gel-steel: "#78B4E6"
  gel-sea: "#14A89B"
  gel-leaf: "#74B83C"
  gel-work: "#E9DCC6"
typography:
  display:
    fontFamily: Archivo
    fontSize: 88px
    fontWeight: 700
    lineHeight: 1.07
    letterSpacing: -0.01em
  heading:
    fontFamily: Archivo
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.21
  body:
    fontFamily: "-apple-system, SF Pro Text"
    fontSize: 29px
    fontWeight: 500
    lineHeight: 1.31
  caption:
    fontFamily: "-apple-system, SF Pro Text"
    fontSize: 23px
    fontWeight: 500
    lineHeight: 1.3
rounded:
  band: 6px
  card: 14px
  option: 20px
  menu: 30px
  control: 36px
spacing:
  safe-y: 60px
  safe-x: 80px
  card-gap: 40px
  button-gap: 32px
icons:
  play: play.fill
  pause: pause.fill
  previous: backward.end.fill
  next: forward.end.fill
  save: bookmark
  saved: bookmark.fill
  menu: chevron.down
  chosen: checkmark
  problem: exclamationmark.triangle.fill
components:
  button:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.control}"
    height: 72px
  button-focused:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  menu:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.menu}"
  option-focused:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
---

## Overview
Direction: Same room, different light

You pick an evening the way you remember one: by the room and by its light. Six rooms are drawn from the audience's side, each with its own back wall. Each song has a lamp colour, so an evening becomes a strip of light: one band per song, as wide as the song is long. The buttons stay neutral and plain so that the only strong colour on the screen is stage light.

Details: inline

## Colors
Source: lamp filters on a small stage, built for this app. Picked as the recommended direction on 2027-01-01.
Jobs: action and focus `primary` · states: an icon and words · kinds none · place: `gel-*`, one pair per song (wall and beam), only in pictures, strips and the page tint.

- The page behind text is the focused evening's first gel mixed 84% into near-black, so it changes with focus. Text on it stays above 9.5:1.
- Gels never colour a button or text. Bands that are still to be played use 42 to 45% of their gel; a white marker shows the place.
- `gel-work` is the work light after the last song: the band is gone, the room is empty.
- Dark only. TV in a dark room, and pictures need a dark surround.

Details: inline

## Typography
- **Signs:** each room has the letters over its own door, only for its name. Ruta's Laundry: Oleo Script. Keel Loft: Stardos Stencil. Kino Drei: Limelight. Adega Funda: Yeseva One. Halloran's: Ultra. Glasshouse 5: Righteous.
- **Names:** Archivo, slightly wide, for bands, songs and shelf titles.
- **Everything else:** the tvOS system face. Nothing is under 23.
- All brand faces come from Google Fonts under open licences; check each licence file before embedding.

Details: inline

## Layout
Stage 1920 × 1080, safe area 60 and 80. Four cards across at 410 with 40 between. Tab bar on top; it leaves when you scroll and on inner pages. Long shelves and the grid run past the edge to show there is more.

Card strips share one scale (62 minutes = 274 wide), so a short evening looks short.

Details: inline

## Elevation & Depth
Only the focused item has a shadow. Menus sit on `surface-raised`. No glass in the preview; on tvOS the tab bar and menus take the system material.

Details: inline

## Shapes
Bands 6, pictures 14, options 20, menus 30, buttons fully round.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| light strip (card, home, set list, player bar) | — | tvos.html | verified |
| evening card | — | tvos.html | verified |
| room panel | — | tvos.html | verified |
| button, tab, menu with options | — | tvos.html | verified |
| lyrics caption, toast, notice | — | tvos.html | built |
| room scene | — | tvos.html | verified |

Focus is always two signs: a filled light shape and a larger size on buttons; a 6 px ring, a lift and a shadow on pictures; a ring and more height on bands. In the room picker the focused room also gets its light switched on. Selected without focus is `selected` grey. Every choice list is the same menu: title, checkmark, filled row.

Details: inline

## Motion
| what | time |
|---|---|
| focus lift | 200 to 220 ms, ease-out |
| shelf and page scroll | 350 ms, ease-out |
| room light change | 500 ms crossfade, starts 260 ms after focus rests |
| song light change in the player | 700 ms crossfade |
| room panel opens | 380 ms, ease-out |

Reduced motion: instant changes, band and audience stand still. Lights never change faster than focus rests, so they cannot flash.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Home: resume, latest, short, quiet | — | tvos.html | verified |
| Rooms | — | tvos.html | verified |
| Room | — | tvos.html | verified |
| Evenings with length, loudness and order | — | tvos.html | verified |
| Evening and set list; in repair | — | tvos.html | verified |
| Player; where you stand; offline; after the last song | — | tvos.html | built |
| Saved; empty | — | tvos.html | verified |

## Anti-slop ledger
**Signature:** the evening as a strip of stage light; moving along it relights the room behind.

**Rejected defaults:**
- near-black with one loud accent: where to look → focus is light and size, colour is the song's
- a waveform to scrub: where the songs start → one band per song
- vinyl, neon signs, guitars as decoration: that it is about music → the drawn room
- rows named by genre: why to pick one → shelves by time and loudness
- purple gradient stage glow: nothing → lamps with edges and a source

**Conventions:**
- Job: pick an evening that fits the room you like and the time you have · compared: evenings against each other by room and length · answers first: where was I, and what else is there · world: lamp filters, back walls, signs over the door
- Tasks: resume or play an evening; browse by room or date; jump to a song
- Posture: transient, novice
- Use: a few evenings a week, 20 to 60 minutes, from the sofa, often two people
- Skeleton: tvOS tab bar, Back goes up one level and lands where you were, no Back button on the TV
- Skin: room scenes, strips, signs
- Words: "evening", not "show" or "session"; "room", not "venue"; "save", not "favourite"

**Open problems:**
- "Where you stand" (three views of the stage) is an added idea; it needs three camera angles per evening.
- No profiles and no first start with sign-in yet.

**Deliberate exceptions:**
- `font-reflex`: six sign faces — each is one room's sign and is used for nothing else · brief · 2027-01-01

## Do's and Don'ts
- Do: draw every new room from its own back wall, readable as a card at a quarter of the size.
- Do: give neighbouring songs different gels and always show the song's name and length beside the band.
- Don't: use a gel on a button, a state or text.
- Don't: start playing because focus rests on something.
- Don't: use a sign face for anything but its room's name.
- Don't: put stripes, frames or glows around cards at rest.
