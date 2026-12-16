# Palette change

Lazy: load for `tune · color`, any color request on an existing design ("change the colors", "I don't like the blue", "make it warmer", "new accent", "darker dark mode"). Options and Show: `direction/palette.md`.

1. **Scope.** From the request, or options: whole palette · accent only · one role · one theme only. **Recommended:** the narrowest scope that covers the complaint. Name what stays.
2. **Context.** Re-read DESIGN.md, `color-palette.md`, the subject, audience, platform, and what the user dislikes. A precise instruction ("primary to #0F766E") needs no options: apply it, move a failing pair to the nearest passing value, say so, go to step 5.
3. **Options** per `direction/palette.md` → Build, limited to the scope, **keep current** last.
4. **Show and pick** per `direction/palette.md` → Show, on the app's current screens and content.
5. **Re-lock and propagate.**
   - Replace the tokens in DESIGN.md; library files reference tokens, so they follow. Update `Source:`.
   - `color-palette.md`: update the role table, add a History row (date, scope, previous values, reason).
   - Native: update the platform mapping (asset catalog, `colors.xml` or M3 seed, XAML resources, GTK CSS, Kirigami theme).
   - Components and screens marked `verified` go back to `built` until contrast and verification run again.
