# Desktop tells

Added to the generic catalog (`_shared/craft/anti-slop.md`). Each OS file adds its own `Tells`. Idiom leakage and wrong glass are Hard (generic catalog).

- hand-painted glass on macOS where system chrome supplies the real material
- hard-coded colors that ignore the system accent or the user's color scheme
- custom title bars or window chrome that break caption buttons, Snap Layouts, tiling or full screen
- web fonts (Inter, Roboto) replacing the system face; a name that is only a fallback in the platform's own stack (Inter after Adwaita Sans on GNOME) is not this tell (`design/<platform>.md`)
- one radius for every platform instead of each platform's shape scale
- **a web template in a native shell:** gradient hero headers on a settings screen, `rounded-2xl` shadow cards in a list, Lucide icons instead of the platform set, marketing layouts inside a tool
- custom transitions replacing the platform's own; one transition style on every OS
- iOS-style springy pushes on Windows or GNOME; bounce on macOS window content
