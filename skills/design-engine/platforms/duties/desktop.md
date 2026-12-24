# Platform contract: desktop

Duties on macOS, Windows, GNOME and KDE. Rule and judging: `platforms/duties/all.md`. Verified as of: 2026-12-18; between screens 2026-12-22.

| item | macOS | Windows | GNOME | KDE, Qt |
|---|---|---|---|---|
| target | control 28 × 28 pt default, 20 × 20 pt min ✓ | 40 × 40 epx (7.5 mm) when touch is supported ✓; pointer only: 24 × 24 epx floor, Windows gives none ◌ | 24 × 24 px floor *(secondary)* | 24 × 24 px floor; KDE gives none ◌ |
| text | body 13 pt, 10 pt min ✓ | text scale 100–225%: wraps, never clips ✓; text can be selected and copied ✓ | Large Text: labels stay readable ✓ | system font at 14: nothing cut off ✓ |
| contrast | 4.5:1, 3:1 at 18 pt or 14 pt bold ✓; Increase Contrast ✓ | 4.5:1 text ✓; four contrast themes use `SystemColor*` pairs ✓ | high contrast renders correctly ✓ | an unfamiliar color scheme stays usable ✓ |
| color settings | follows light and dark ✓ | follows light and dark ✓ | portal `color-scheme`, `contrast` ✓ | Qt `colorScheme` (6.5), `contrastPreference` (6.10) ✓ |
| escape | Esc closes sheets and popovers, ⌘W closes the window ✓ | Esc closes transient UI ✓ | Esc closes dialogs and popovers ✓ | Esc closes dialogs and popovers ✓ |
| window | key and inactive states; move, resize, tiling, full screen through the system; nothing behind the camera housing ✓ | caption buttons always visible; empty title space drags; double-click maximizes; right-click opens system menu; Snap Layouts work; min width ≤ 500 epx ✓ | desktop size 1024 × 600 px; phone-capable apps down to 360 × 294 px ✓ | window decoration works; no clipped content at small sizes ◌ |
| menus | menu bar: app menu (About, Settings ⌘,, Hide, Quit), Window menu (Minimize, Zoom), View menu (Enter Full Screen); every toolbar command also in a menu ✓ | — | — | — |
| keyboard | Full Keyboard Access; standard shortcuts keep their meaning (⌘Q, ⌘W, ⌘Z, ⌘C, ⌘F, ⌘,) ✓ | every pointer action has a key path; standard accelerators; F6 between regions in multi-pane apps; access keys unique per scope ✓ | everything reachable by keyboard; Tab, Ctrl+Tab, F10, Shift+F10, Esc; shortcuts use Ctrl, never Alt or Super ✓ | keyboard-only run passes; accelerators unique ✓ |
| screen reader | VoiceOver names every control, parent and child, actions ✓ | Narrator and UI Automation: name, role, state ✓ | Orca reads every element; the app works with the display off ✓ | Orca announces "label, type"; no repeated labels in a window ✓ |
| motion | Reduce Motion and Reduce Transparency honored ✓ | Animation effects off and Transparency effects off honored; blur falls back to solid ✓ | portal `reduced-motion` ✓ | Animation speed at Instant means instant or static *(secondary)*; Qt `motionPreference` (6.12) ✓ |
| DPI | 1x and 2x displays ✓ | per-monitor DPI; crisp after a move between monitors ✓ | fractional scaling ◌ | `QT_SCALE_FACTOR` and fractional scaling ◌ |

Keyboard focus stays visible on every platform (`rules/base.md` → Floors).

## Between screens

| item | macOS | Windows | GNOME | KDE, Qt |
|---|---|---|---|---|
| coming back | windows open in the same state and place, scroll position kept ✓ | work is saved and restored after a restart for updates ✓ | window size and maximized state kept ✓ | window size kept ◌ |
| start | first window at once ◌ | ready within 1–3 s ✓ | first window at once ◌ | first window at once ◌ |
| waiting | something shows at once; the rest stays usable ✓ | over 2 s: a loading sign within 0.2 s, with cancel where possible ✓ | long tasks show progress ◌ | progress shows after 1 s ✓ |
| permissions | asked when the feature is used, with a plain purpose ✓ | same ◌ | same ◌ | same ◌ |
| notifications | urgency is honest; marketing only after a clear opt-in ✓ | a click opens the matching place; old ones are cleared; no ads ✓ | a click opens the matching part; outdated ones are removed; can be turned down ✓ | urgency is honest; never an ad; none while the window is in front ✓ |
| settings | nothing repeats a system setting ✓ | changes apply at once ✓ | — | changes need no restart ✓ |
| offline | loaded content stays readable, unsaved work is kept ◌ | same ◌ | same ◌ | same ◌ |
