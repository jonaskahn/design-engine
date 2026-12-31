# Terminal app

Text on a grid of cells: a full-screen app (a TUI such as a file browser or a log viewer) or a plain command. A terminal *program* with its own window is desktop. Verified as of: 2026-12-31.

Contents: Loads · Which half · Required context · Shared rules · Full screen · Plain command · Color · Required states · Duties · Preview

## Loads

Stage 1: this file only as profile and surface. Pixels, fonts, radius, shadow, hover and the duties files of other platforms do not apply; the words, errors, undo and data rules do. Skip `platforms/web/look.md`, `elements/icons.md` and the web motion file. The check: `platforms/duties/all.md` → Rule and Judging, then → Duties here.

Starting range (`direction/range.md`): Safe. Character sits in the layout, one accent of the 16 and the words.

## Which half

People stay and look around: full screen. They ask once, or a script does: a plain command. Both: the command is complete by itself, and the full-screen view is one of its options.

## Required context

Who runs it, how often, on which systems · by hand, in scripts, in CI, over SSH · what it reads and changes · what cannot be undone · language and library · other commands it sits beside.

## Shared rules

- **Cells, not pixels.** Widths are counted in cells; wide characters (Chinese, Japanese, emoji) take two. Measure, never count letters.
- **The font is the user's.** Special glyphs may show as an empty box: every symbol has a plain letter to fall back on.
- **Order by need:** the answer or the next step comes last, just above the prompt.
- **An error says** what failed, why, and the command that fixes it (`UX-H5`). A stack trace only on request.
- **Destroying things** needs a yes, or a flag that says so. For the worst ones the user types the name. `--dry-run` shows it first (`UX-H7`).
- No secret as an argument: it stays in the shell history. Read it from a prompt, a file or standard input.

## Full screen

- Design at 80 × 24 first (a convention, no standard ◌), then 120 columns and a large window. Below your minimum, say the size you need.
- Give space back in a fixed order as it gets narrow: the preview pane goes, then extra columns, never the item name.
- One frame at most around a part that needs one. Blank cells and one heading separate as well as boxes do.
- Focus is seen without color: a marker, reversed video, a bold title.
- Keys: arrows and Enter work, Esc or `q` leaves, `?` shows the keys, `/` searches where there is a list. The keys in use now are at the bottom.
- The mouse is a bonus. Turned on, text can still be selected.
- Leaving, a crash or Ctrl+C puts the screen, the cursor and the colors back.

## Plain command

After [clig.dev](https://clig.dev/) ✓:

- results to standard output, everything else (progress, warnings, errors) to standard error
- something on the screen within 100 ms, and before any network call
- no animation, no color when the output is not a terminal
- `--json` for programs, `--plain` for one record a line, `--no-input` never asks: it fails and names the missing flag
- `--help` starts with two real examples; a typing error gets the nearest command as a suggestion, never run by itself
- exit code 0 only on success

## Color

- Meaning comes from the 16 colors of the terminal, because the user can change those ([GitHub CLI](https://blog.github.com/engineering/user-experience/building-a-more-accessible-github-cli/)) ✓. Fixed colors only for data, with a fallback to 16.
- Never assume a dark background. Test the default colors of a light and a dark terminal.
- Off when `NO_COLOR` is set and not empty, `TERM=dumb`, `--no-color`, or no terminal ✓. A flag from the user beats `NO_COLOR` ([no-color.org](https://no-color.org/)) ✓. Bold and underline may stay.
- Every state has a word or a sign beside the color (`UX-F2`).

## Required states

Nothing found · thousands of lines · a very long name · no network · no permission · stopped halfway with Ctrl+C, and what was done until then · window resized while open · not a terminal · no color · first run without a config file.

## Duties

- the whole task by keyboard, and by flags alone for a plain command
- a screen reader gets lines of text: a mode with no redraw and no box drawing, a static "Loading…" and not a spinner. No terminal standard like WCAG exists ✓ GitHub, so say what was tried
- meaning without color in all four modes: true color, 16, none, not a terminal
- the terminal is left as it was found
- output for scripts keeps its form between versions, or says that it changed

## Preview

A grid of cells in HTML, one monospace face, at 80 × 24 and 120 columns, dark, light, 16 colors and none. Show plain commands as a transcript: what was typed, what came back, standard error marked. Not shown: the user's font and colors. Say so.
