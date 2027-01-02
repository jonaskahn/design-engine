# Platform contract: mobile

Duties on iOS, iPadOS and Android. Rule and judging: `platforms/duties/all.md`. Verified as of: 2026-12-18; between screens 2026-12-22.

| item | iOS, iPadOS | Android |
|---|---|---|
| target | hit region 44 × 44 pt, drawn control 28 pt min ✓; about 12 pt between bezeled, 24 pt between unbezeled ✓ | 48 × 48 dp, 8 dp apart ✓ |
| text | body 17 pt, 11 pt min ✓; Dynamic Type to AX5 (body 53 pt), no clipping or overlap, adjacent views stack ✓; custom fonts scale and honor Bold Text ✓ | body 12 sp min, sizes in sp ✓; font scale 200% (non-linear on Android 14+) without clipping ✓ |
| contrast | 4.5:1 text, 3:1 at 18 pt or 14 pt bold, 3:1 non-text and control states ✓; Increase Contrast gives a higher scheme when defaults miss ✓ | 4.5:1 small text, 3:1 large text and non-text ✓ |
| color settings | follows light and dark; dark-only fine for immersive media ✓; color never the only signal ✓ | light and dark both work ✓; color never the only signal ✓ |
| back | visible back control on pushed screens plus edge swipe; no custom gesture replaces either ✓ | system back works everywhere; predictive back on target SDK 36, `onBackPressed` no longer called ✓ |
| chrome | content and controls inside safe areas; backgrounds may bleed ✓ | edge-to-edge with insets handled (target SDK 35+) ✓; no letterbox, state kept on rotation, fold and resize ✓; on target SDK 37, a smallest width of 600 dp or more ignores orientation, size and aspect-ratio locks, games exempt ✓ |
| keyboard | Full Keyboard Access reaches every control; standard shortcuts keep their meaning (iPad) ✓ | Tab and arrows reach every control, focus visible on custom drawables, Esc works (large screens) ✓ |
| screen reader | VoiceOver: name, trait, value on every control ✓ | TalkBack: role, name, state, merged semantics, click labels ✓ |
| motion | Reduce Motion and Reduce Transparency honored ✓ | Remove animations (animator scale 0): nothing stuck mid-state or hidden ✓ |
| gestures | every gesture has an onscreen path; no system edge gesture taken ✓ | every gesture has an onscreen path; system gesture areas kept clear ✓ |

Where a media screen stays dark (camera, viewer, player), the sheets and menus over it are dark too.

## Between screens

| item | iOS, iPadOS | Android |
|---|---|---|
| coming back | same screen, same scroll position ✓; input kept ◌ | from Recents or the lock screen: the exact state; restarted within minutes: as close to it as possible ✓ |
| start | launch screen nearly the same as the first screen, with no text, logo or ad ✓ | first screen within 2 s, else a sign of progress ✓ |
| waiting | something shows at once, with placeholders; the rest stays usable ✓ | stored content shows at once, then updates ✓ |
| permissions | asked when the feature is used, with a plain purpose; a screen before the system alert has one button that leads to it ✓ | asked when the feature is used, with a reason; refused or taken back, the rest still works ✓; approximate location when it is enough ✓ |
| notifications | urgency is honest; marketing only after a clear opt-in, never time sensitive; choices inside the app ✓ | one channel per kind, honest priority, grouped; no ads or cross-promotion ✓ |
| offline | loaded content stays readable, a failed send is kept ◌ | reading stored content works; a failed send is kept or retried ✓ |
| sharing, filling in | system share sheet ◌ | system share sheet, autofill hints ✓ |

## Look at it

Read each setting first and write it down. Put it back after the picture, even when the check fails: it is the user's machine.

| step | iOS Simulator | Android emulator or device |
|---|---|---|
| picture | `xcrun simctl io booted screenshot <temp>/a.png` ◌ | `adb exec-out screencap -p > <temp>/a.png` ✓ |
| dark | `xcrun simctl ui booted appearance dark` *(secondary)* | `adb shell cmd uimode night yes` ◌ |
| largest text | `xcrun simctl ui booted content_size accessibility-extra-extra-extra-large` ◌ | `adb shell settings put system font_scale 2.0` ◌ |
| read it, put it back | the same command with no value reads it ◌; then set what it said | `adb shell cmd uimode night`, `adb shell settings get system font_scale` ◌; `null` means never set: `settings delete system font_scale` ◌ |

◌ or *(secondary)* here: if the command errors, use the settings screen.
