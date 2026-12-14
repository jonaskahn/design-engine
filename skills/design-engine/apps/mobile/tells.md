# Mobile tells

Added to the generic catalog (`_shared/craft/anti-slop.md`). Each OS file adds its own `Tells`. Idiom leakage and wrong glass are Hard (generic catalog).

- hand-painted glass where system bars would supply the real material
- hard-coded colors that ignore the system accent, dynamic color or the user's color scheme
- web fonts (Inter, Roboto) replacing the system face in a native app; Roboto on Android is the system face, not this tell (`design/android.md`)
- one radius for every platform instead of each platform's shape scale
- **a web template in a native shell:** gradient hero headers on a settings screen, `rounded-2xl` shadow cards in a list, Lucide icons instead of the platform set, marketing layouts inside a tool
- custom push or slide transitions replacing the platform's navigation motion and breaking its back gesture; one transition style on every OS
- Android-style fade-through on iOS tabs; iOS-style springy pushes on Android
- **a frame from memory:** device frames with guessed corner radius, island, status bar or safe areas, or one OS's system parts on the other (`apps/mobile/devices.md`); the system-parts swap is idiom leakage, Hard
- **one control set for both OSes:** Material chips, text fields or icons on iOS screens; iOS segmented controls and checkmark lists copied onto Android. Idiom leakage, so Hard; the scanner's ◐ `platform-icon-leak` only helps find the icon case
- controls drawn smaller than the platform's metric, icons too large for their button, labels clipped or spilling out (`design/<platform>.md` → Control metrics)
