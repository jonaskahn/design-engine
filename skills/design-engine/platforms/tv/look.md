# TV

Apple TV (tvOS) and Google TV or Android TV, seen from the sofa and moved by a remote. Read with `products/focus-app.md`. Verified as of: 2026-12-31. Marks: `rules/base.md` → Origin tags.

Contents: Loads · Not covered · Shared by both · Numbers · Where they differ · Structure · Playing · Required states · Duties · Preview · Sources

## Loads

Stage 1: this file and `products/focus-app.md`; also `platforms/multi-target.md` for both systems or a phone app beside it. No phone look file, no web profile. The check: `platforms/duties/all.md` and → Duties here. `settings.look` works as on any platform: native controls by default, brand in pictures, words and accent.

Starting range (`direction/brief.md`): Safe controls; Distinct in pictures, the lead of the home screen and the player.

## Not covered

Samsung, LG and Fire TV: their guides could not be read, so no number here is theirs. Take the shared rules, and get the canvas, the oldest browser and the code of the Back key from their own pages (`products/unknown-device.md`).

## Shared by both

- Few choices, large pictures, few words. A title and one line; the rest on the detail screen.
- Dark by default: a white screen lights the room. No thin weights, no fine lines, no pure red on black.
- Text and controls inside the safe area. Backgrounds and rows of cards run to the edge, and a cut card shows that there is more.
- No Back button on the screen, no hamburger, no footer, no long page of text.
- Nothing plays with sound because focus rested on it, unless the user turned that on.
- Several people use one TV: profiles, no private message or purchase history on the home screen, and a PIN before paying.

## Numbers

| | tvOS, in pt | Google TV, in dp |
|---|---|---|
| canvas | 1920 × 1080 (from the grid below) | 960 × 540 ✓ |
| safe area | 60 top and bottom, 80 sides ✓ | 27 top and bottom, 48 sides at least; the grid uses 58 sides ✓ |
| cards across, width | 2: 860 · 3: 560 · 4: 410 · 5: 320 · 6: 260 ✓ | 1: 844 · 2: 412 · 3: 268 · 4: 196 ✓; 5: the guide says 124, its own grid gives about 152, so check ◌ |
| gap | 40 across, 100 down at least ✓ | 20 across ✓; 12 columns of 52 |
| text, usual and smallest | 29 and 23 ✓ | read in `tv-material`: body 16 sp, smallest label 11 sp *(secondary)* |
| type steps (size/line) | 76/96 · 57/66 · 48/56 · 38/46 · 31/38 · 29/36 · 25/32 · 23/30 ✓ | display 57, 45, 36 · headline 32, 28, 24 · title 22, 16, 14 sp *(secondary)* |
| control, usual and smallest | 66 × 66 and 56 × 56 ✓ | button at least 40 high *(secondary)* |
| focused size | the system's own effect; no number given ✓ | 1.025, 1.05 or 1.1 *(secondary)* |

One dp is two px on a 1080p picture, so compare after doubling.

## Where they differ

| | tvOS | Google TV |
|---|---|---|
| main navigation | tab bar at the top, fixed | drawer at the side, or tabs at the top |
| Back | to the parent screen | to the previous place; from content first back to the menu, then out, with no "Leave?" question ✓ |
| pointer | avoid one ✓ | some remotes have one: every focusable item also needs hover, click and scroll, with larger targets ✓ |
| focus effect | lift, light and parallax by the system; never replace it ✓ | scale, border, glow or color; the same everywhere ✓ |
| outside the app | Top Shelf | channels, Continue watching |

Icons, banners and shelf sizes: the store's page, at build time.

## Structure

**Home:** one lead (continue, or what is new), then rows by reason ("Because it rains this week"), never by table name. · **Detail:** play leads and has focus, then episodes or parts. · **Search:** recent and suggested first, voice where the system has it. · **Sign-in:** a code and an address, or a QR code, for the phone; the TV moves on by itself. · **Settings:** a list, one level.

## Playing

- Play and pause work at any moment, whatever has focus. Confirm on the picture shows the controls.
- Controls leave by themselves and come back with any press. While they are gone, a press never triggers a hidden button.
- Subtitles and audio language are one press away and are remembered. Leaving keeps the position to the second.

## Required states

First start with no account · Continue with nothing to continue · slow network: poster and title before the picture · picture lost while playing · title gone or not in this country · profile for children · remote with no answer · back from standby.

## Duties

- text and controls at or above the numbers here, inside the safe area
- every item reached with the arrows, focus always seen (`products/focus-app.md` → Rules)
- text on a picture meets the contrast floor on the picture's worst part
- captions for speech, and the system's caption style honored
- the system's settings for larger or bolder text, less motion and the screen reader reach every custom part
- no exit question, no trap: Back leaves in the end

## Preview

A stage of 1920 × 1080 scaled to fit, safe area as a line that can be turned off, arrows, Enter and Esc running. Add one picture at a quarter of the size: that is about what the sofa sees ◌. Not shown: distance, parallax, picture settings, the remote. Say so.

## Sources

tvOS: Apple HIG [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Focus and selection](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection). Google TV: [Layouts](https://developer.android.com/design/ui/tv/guides/styles/layouts), [Navigation](https://developer.android.com/training/tv/get-started/navigation), [Pointer remotes](https://developer.android.com/blog/posts/increasing-app-discovery-and-engagement-on-google-tv).
