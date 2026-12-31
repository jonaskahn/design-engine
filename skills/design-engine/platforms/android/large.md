# Android folds, tablets and laptops

Read beside `platforms/android/look.md` when a foldable, a tablet, a laptop window or an outer screen is in scope. Width classes and their navigation: `platforms/android/look.md` → Structure. Sizes: `platforms/android/frame.md` → Frame. Verified as of: 2026-12-31. Sources: docs/sources/android.md (maintainer notes, not installed).

## Folds

- **Folding keeps the state:** typed text and the keyboard, scroll position, media position ✓. We add the open sheet. Both screens show the same content, the inner one more of it ✓.
- **Half open** ✓: a flat fold is tabletop (content above, controls below), an upright fold is a book (one page a side). Tabletop is worth it for video and calls, book for long reading. No app needs a layout for every posture.
- **Near the fold:** no control close to it while `isSeparating` is true ✓. That is always so when half open, and on two joined screens even when flat. Dialogs and menus go to one side of the fold ✓. Google gives no distance: keep the pane's own margin.
- **Three-part folds** have no half-open state ✓.
- **Two densities:** outer and inner screen can differ, and a density change restarts the activity ✓. Save the state, load sharp images for both.
- **Outer screen:** one focused use, edge to edge, clear of the camera ✓. A narrow rail can suit it better than a bottom bar. Filters open full screen. Targets stay 48 dp.

## Tablets

- Fields, buttons and sheets never run the full width of a large screen ✓. A Compose sheet stops at 640 dp by itself. Fields and buttons have no maximum of their own: give them one, chosen for what people type.
- Two panes, a feed or a supporting pane: `products/mobile-app.md` → Decisions.
- Window class from `currentWindowAdaptiveInfoV2()`: large and extra-large are on by default. The older `currentWindowAdaptiveInfo()` is deprecated ✓.

## Laptops and desktop windows

Android apps run in free windows on Googlebook, on tablets and on a connected screen.

- **Header bar:** the system draws one on every window, with close and maximize, even in full immersive mode ✓. Tabs, search or the account may go into it. Keep clear of the system's buttons: read `getBoundingRects()`. No height is published: read `WindowInsets.captionBar`.
- **Pointer** ✓: right click opens a context menu, controls you can act on have a hover state, text shows the I-beam, edges that resize show the resize pointer. A scrollbar shows while a mouse or trackpad scrolls. An extra control for the pointer alone may be smaller than 48 dp. Nothing exists only on hover.
- **Several windows of one app** where people compare or copy between things ✓: a "New window" entry (`PROPERTY_SUPPORTS_MULTI_INSTANCE_SYSTEM_UI`, Android 15).
- **Text:** short copy runs to about 60 characters a line ✓.

## Rotation and size locks

At target 36, screens with a smallest width of 600 dp or more ignore locks on rotation, size and aspect ratio, unless the app opts out. At target 37 the opt-out is gone. Games stay out of it ✓. `nosensor` and `locked` still lock: don't use them to get around the rule.
