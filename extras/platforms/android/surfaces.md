# Android: widgets, Live Updates, tiles

Load when an Android app shows something outside its own window. Look of the app itself: `platforms/android/look.md`. iPhone: `extras/platforms/ios/surfaces.md`. Verified as of: 2026-12-31. Sources: docs/sources/android.md (maintainer notes, not installed).

## Same idea, two systems

Never copy one system's surface to the other. Ask what people want to know, then take the row.

| people want | iPhone | Android |
|---|---|---|
| follow a ride, food on its way, a route, a workout | Live Activity | Live Update |
| know where a parcel is, over days | normal notification (a Live Activity ends after 8 hours) | normal notification: Google says a Live Update "isn't appropriate" ✓ |
| read a chat message | normal notification | normal notification, never a Live Update ✓ |
| switch something on or off | control | Quick Settings tile |
| see a list | the first few items | the whole list, a widget may scroll ✓ |

## Widget

- **Sizes** ✓: no table in dp, because the grid differs by device. Google's best level: it can be resized to 2×1 and to at least two of 1×1, 2×2, 4×2, 4×4 cells. Design each of them, not one that stretches.
- **Fills its cells** ✓: a rectangle touches all four edges of its space.
- **Corner** ✓: the system's own radius on the outside, never a fixed number (the phone maker sets it, 28 dp at most). Inside: that radius minus the padding.
- **Or one shape:** a photo, weather or music widget may be a single expressive shape ✓.
- **Color** ✓: light and dark, plus color from the device or from the app.
- **Targets** 48 × 48 dp ✓.
- **Before sign-in** ✓: show what it is for, or one action. Never an empty box. The picker needs a real preview image.
- **States:** no data yet, old data, no network, private data on the lock screen.

## Live Update

Android 16 and later. An ordinary notification that the system lifts to the top, with a small chip in the status bar.

- **Only when all three are true** ✓: it is going on now, the person started it, and minutes matter. Good: navigation, a call, a ride, food delivery.
- **Not allowed** ✓: ads, promotions, chat, alerts, coming calendar events, shortcuts into the app.
- **System styles only** ✓: Standard, BigText, Call, Progress, Metric. No custom view, no full background color. It has a title and is marked as ongoing.
- **Chip** ✓: always with an icon, 96 dp at most. Text under 7 characters shows whole ("4 min"), longer text may be cut.
- **Sound** only for a change people must act on, like "driver is here", not for a new arrival time ✓.
- **Dismissed stays dismissed** ✓. Never post it again.
- **The end:** last state, then it goes away by itself.

## Quick Settings tile

- For something switched often, without opening the app. Not to launch the app, not only to show information ✓.
- Icon ✓: solid white on transparent, 24 × 24 dp. The system colors it.
- Label up to 18 characters ✓. On and off differ in words too, not only in color.
- Two tiles for an app at most: Google's advice ✓.

## Preview

- Widget: every size you support, light, dark and with two different device colors, longest real text.
- Live Update: collapsed, expanded, on the lock screen, and the chip. Draw the system's style, not your own card.
