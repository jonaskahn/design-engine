# Platform contract

Duties every app keeps on its OS, whatever it looks like. One home for these values; OS files hold the look. Verified as of: 2026-12-18. Marks: `core/rules.md` → Origin tags.

## Rule

- The contract holds under every `settings.look`: `native`, `reference`, `custom`, `mixed`. A custom look is never a contract finding; a missing duty is.
- Values are floors. A native look adds its own metrics on top (`platforms/<os>.md` → Control metrics).
- The user's accent color belongs to the native look, not the contract: a custom look may use its own.
- A row with no number gives the test, not a threshold. Never invent the number.

## Mobile

| item | iOS, iPadOS | Android |
|---|---|---|
| target | hit region 44 × 44 pt, drawn control 28 pt min ✓; about 12 pt between bezeled, 24 pt between unbezeled ✓ | 48 × 48 dp, 8 dp apart ✓ |
| text | body 17 pt, 11 pt min ✓; Dynamic Type to AX5 (body 53 pt), no clipping or overlap, adjacent views stack ✓; custom fonts scale and honor Bold Text ✓ | body 12 sp min, sizes in sp ✓; font scale 200% (non-linear on Android 14+) without clipping ✓ |
| contrast | 4.5:1 text, 3:1 at 18 pt or bold, 3:1 non-text and control states ✓; Increase Contrast gives a higher scheme when defaults miss ✓ | 4.5:1 small text, 3:1 large text and non-text ✓ |
| color settings | follows light and dark; dark-only fine for immersive media ✓; color never the only signal ✓ | light and dark both work ✓; color never the only signal ✓ |
| back | visible back control on pushed screens plus edge swipe; no custom gesture replaces either ✓ | system back works everywhere; predictive back on target SDK 36, `onBackPressed` no longer called ✓ |
| chrome | content and controls inside safe areas; backgrounds may bleed ✓ | edge-to-edge with insets handled (target SDK 35+) ✓; no letterbox, state kept on rotation, fold and resize ✓; on target SDK 37, sw ≥ 600 dp ignores orientation and resize locks ✓ |
| keyboard | Full Keyboard Access reaches every control; standard shortcuts keep their meaning (iPad) ✓ | Tab and arrows reach every control, focus visible on custom drawables, Esc works (large screens) ✓ |
| screen reader | VoiceOver: name, trait, value on every control ✓ | TalkBack: role, name, state, merged semantics, click labels ✓ |
| motion | Reduce Motion and Reduce Transparency honored ✓ | Remove animations (animator scale 0): nothing stuck mid-state or hidden ✓ |
| gestures | every gesture has an onscreen path; no system edge gesture taken ✓ | every gesture has an onscreen path; system gesture areas kept clear ✓ |

## Desktop

| item | macOS | Windows | GNOME | KDE, Qt |
|---|---|---|---|---|
| target | control 28 × 28 pt default, 20 × 20 pt min ✓ | 40 × 40 epx when touch is supported *(secondary)* | 24 × 24 px floor *(secondary)* | 24 × 24 px floor; KDE gives none ◌ |
| text | body 13 pt, 10 pt min ✓ | text scale 100–225%: wraps, never clips ✓ | Large Text: labels stay readable ✓ | system font at 14: nothing cut off ✓ |
| contrast | 4.5:1, 3:1 at 18 pt or bold ✓; Increase Contrast ✓ | 4.5:1 text ✓; four contrast themes use `SystemColor*` pairs ✓ | high contrast renders correctly ✓ | an unfamiliar color scheme stays usable ✓ |
| color settings | follows light and dark ✓ | follows light and dark ✓ | portal `color-scheme`, `contrast` ✓ | Qt `colorScheme` (6.5), `contrastPreference` (6.10) ✓ |
| escape | Esc closes sheets and popovers, ⌘W closes the window ✓ | Esc closes transient UI ✓ | Esc closes dialogs and popovers ✓ | Esc closes dialogs and popovers ✓ |
| window | key and inactive states; move, resize, tiling, full screen through the system; nothing behind the camera housing ✓ | caption buttons always visible; empty title space drags; double-click maximizes; right-click opens system menu; Snap Layouts work; min width ≤ 500 epx ✓ | desktop size 1024 × 600 px; phone-capable apps down to 360 × 294 px ✓ | window decoration works; no clipped content at small sizes ◌ |
| menus | menu bar: app menu (About, Settings ⌘,, Hide, Quit), Window menu (Minimize, Zoom), View menu (Enter Full Screen); every toolbar command also in a menu ✓ | — | — | — |
| keyboard | Full Keyboard Access; standard shortcuts keep their meaning (⌘Q, ⌘W, ⌘Z, ⌘C, ⌘F, ⌘,) ✓ | every pointer action has a key path; standard accelerators; F6 between regions in multi-pane apps; access keys unique per scope ✓ | everything reachable by keyboard; Tab, Ctrl+Tab, F10, Shift+F10, Esc; shortcuts use Ctrl, never Alt or Super ✓ | keyboard-only run passes; accelerators unique ✓ |
| screen reader | VoiceOver names every control, parent and child, actions ✓ | Narrator and UI Automation: name, role, state ✓ | Orca reads every element; the app works with the display off ✓ | Orca announces "label, type"; no repeated labels in a window ✓ |
| motion | Reduce Motion and Reduce Transparency honored ✓ | Animation effects off and Transparency effects off honored; blur falls back to solid ✓ | portal `reduced-motion` ✓ | Animation speed at Instant means instant or static *(secondary)*; Qt `motionPreference` (6.12) ✓ |
| DPI | 1x and 2x displays ✓ | per-monitor DPI; crisp after a move between monitors ✓ | fractional scaling ◌ | `QT_SCALE_FACTOR` and fractional scaling ◌ |

## Judging

- **Severity:** a contract item that blocks a task or breaks a Floor is P0; one that slows a top task is P1; one off a top task is P2. Evidence rules: `quality/gate.md` → Severity.
- **No evidence, no pass.** An item the run could not check is `Not measured`, listed by name.
- **One question per item:** does the duty survive? A custom back button that keeps edge swipe passes. A custom title bar that keeps Snap passes.
- **Web views** in a native shell keep both this table and web Floors (`core/rules.md` → Floors).
