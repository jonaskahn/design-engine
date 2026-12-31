# iOS: widgets, Live Activities, controls

Load when an iPhone or iPad app shows something outside its own window. Look of the app itself: `platforms/ios/look.md`. Android, and what matches what: `extras/platforms/android/surfaces.md`. Verified as of: 2026-12-31. Sources: docs/sources/ios.md (maintainer notes, not installed).

Contents: Which one · Widget · Live Activity · Control · App Clip · App Shortcuts · Preview

One surface shows one thing, and a tap opens exactly that thing in the app. It is not a small copy of a screen.

## Which one

| people want | surface |
|---|---|
| a glance at something that changes a few times a day | widget |
| to follow something that has a start and an end, within 8 hours | Live Activity |
| one switch or one action without opening the app | control |
| to use one feature now, without installing | App Clip |
| to ask Siri or start it from search | app schema first, App Shortcut for the rest |
| a message, a parcel over several days | normal notification |

## Widget

- **Sizes** ✓ pt, on a 393 × 852 phone: small 158 × 158, medium 338 × 158, large 338 × 354. Lock Screen: circle 72 × 72, rectangle 160 × 72, inline 234 × 26. On 430 × 932: 170 × 170, 364 × 170, 364 × 382. Apple lists no size for 402 × 874, 440 × 956 or the Duo: draw one of the two above, never a guess.
- **Text and margins** ✓: 11 pt or larger, in system text styles from Large to AX5. Margins of 16 pt, 11 pt for tight groups.
- **Three color modes** ✓: full color, accented (one tint, used by the clear and tinted looks), vibrant (Lock Screen and StandBy at night). Check that meaning survives without color.
- **Your background may vanish** ✓: the system removes it in the accented mode, in StandBy and in CarPlay. Brand color is fine, but nothing may depend on it. A logo is seldom needed; if it is, small and in the top right corner.
- **No live data** ✓: a widget people look at often gets about 40 to 70 updates a day. When people look more often than that, say when the data was last updated.
- **Time runs by itself** ✓: a countdown, a timer or a date updates without a reload (`Text(…, style: .timer)`, `ProgressView(timerInterval:)`).
- **No scrolling list, no text field** ✓. Buttons and toggles work.
- **States:** not signed in, no data yet, old data, private data on a locked phone. Each fits the smallest size.

## Live Activity

- **For** a task with a start and an end: a ride, food on its way, a workout, a match. Never ads ✓.
- **Time limit** ✓: the system ends it after 8 hours. It may stay on the Lock Screen up to 4 hours more. Set when it goes away: 15 to 30 minutes after the end suits most.
- **Lock Screen** ✓: 84 to 160 pt high, or it may be cut. 371 pt wide on a 393 pt phone, margin 14 pt. Your own background color is allowed here.
- **Dynamic Island** ✓: always black. Compact: 52.33 × 36.67 pt on each side. Minimal: 36.67 to 45 wide. In landscape everything fits a circle of 28 pt. Both compact sides read as one thing.
- **Text** in medium weight or heavier ✓.
- **Alert** only for news people must act on. Private details become a harmless summary ✓.
- **The end is designed too:** what happened, and when. Then it leaves.

## Control

Lives in Control Center, on the Lock Screen and on the Action button.

- A symbol, a title and, if it helps, a value ✓. The Lock Screen shows the symbol alone, Control Center adds the words only at larger sizes. So the symbol says it alone, and on and off look different without color.
- One action, done at once. Ask the system to hide title and value on a locked phone when they are private ✓. Opening a lock or a car also asks for Face ID.

## App Clip

- One task from start to finish. Useful before any account ✓. No ads, no splash screen, no tab bar ✓.
- Card ✓: image 1800 × 1200 px, title up to 30 characters, subtitle up to 56.

## App Shortcuts

- For common kinds of apps Apple asks for app schemas first ✓. App Shortcuts cover the rest, 10 for an app at most ✓.
- The answer is complete as spoken text ✓: someone with AirPods sees no picture.

## Preview

- True size in pt, on a 393 × 852 or 430 × 932 phone, on a light and a dark wallpaper.
- A widget in all three color modes. The system computes the tint: caption yours "approximate tint".
- A Live Activity in every shape it has: Lock Screen, compact, minimal, expanded, ended.
- Longest real text, largest text size, no data.
