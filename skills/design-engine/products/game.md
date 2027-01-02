# Game

Menus, settings, store, subtitles and the display during play, on phone, PC, console or handheld. The world, characters and art are the game's own; this file never picks them. Verified as of: 2026-12-31.

Contents: Loads · Two layers · Required context · Text · Shell · In play · Subtitles · Input · Required states · Duties · Preview

## Loads

Stage 1: this file, plus `products/focus-app.md` when it takes a controller or keyboard. Then where it runs: the browser `platforms/web/basics.md`; iPhone and Android the look files of their row in `SKILL.md → App type and targets`; PC, console and handheld no OS look: the game draws everything. The check: `platforms/duties/all.md`, → Duties here, and on phones `platforms/duties/mobile.md`. A page that sells the game is marketing.

Starting range (`direction/brief.md`): Safe shell; Bold in play, as far as the art allows.

## Two layers

- **Shell** (title, pause, settings, store, save slots, lobby): rules below hold.
- **In play** (health, map, prompts): open questions, plus the floors for text and contrast. What leads depends on the game's own decisions, never on a genre template.

## Required context

Genre and pace · platforms and stores · input (touch, controller, keys, several) · how far the eye is · session length and whether it can pause · one player or several on one screen · languages · how it earns money · engine.

## Text

Smallest size at the default setting:

| where | floor | source |
|---|---|---|
| console | 26 px high at 1080p, 52 px at 4K | [Xbox 101](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display) ✓ |
| PC | 18 px high at 1080p, 36 px at 4K | same ✓ |
| phone, streaming | 18 px high at 100 DPI, growing in step with DPI | same ✓ |
| Steam Deck | 9 px high at 1280 × 800, 12 px advised | [Steamworks](https://partner.steamgames.com/doc/steamhardware/compat) ✓ |

High means from the lowest descender to the highest ascender, not the font size. Players can grow text and button glyphs to 200% with nothing lost ✓. Longest language at the largest text is the case to draw.

## Shell

- A player reaches play in as few presses as the save allows: **Continue** leads when a save exists.
- Pause opens at once and names what goes on without you: online play, a timer.
- Settings change live behind the panel, can be undone, and are there before the first scene.
- Text size, subtitles, contrast, motion and controls sit in one place, on the title screen and in pause.
- Quit says what was saved and when. Overwriting a save asks first and shows both dates.
- A one-way menu loops from last to first; a grid does not ([Xbox 112](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/112)) ✓.
- **Store:** real prices, in money, before the last press; what a random box holds, where the law or store asks for it; no countdown that resets, no shame for leaving (`UX-F3`, `UX-H9`).

## In play

- Name what the player must know this second. That stays near the action; the rest shows when it changes, or on a press.
- Contrast is measured on the worst frame behind it, not on a flat color: give text a plate, an outline or a shade.
- Danger, team and rarity have a shape or a word beside the color (`UX-F2`).
- Nothing important under a thumb, a notch or the edge. On ultra-wide screens it can be pulled to the middle.
- A tip shows once, at the moment it helps, and can be read again.

## Subtitles

On by default, or offered before the first scene. Two lines at most, about 40 characters each. The speaker's name when the speaker changes. A plate behind the text that the player can set from clear to solid. Size up to 200% ([Xbox 104](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/104)) ✓. Sounds that matter are written too.

## Input

- Glyphs show the device in use now and change with it. No keyboard glyph while a controller is active ✓ Steamworks. Never write "Press A" in a text file: insert the action, let the glyph follow.
- Every action can be moved to another button, and prompts follow. A hold or a chord has another way.
- Everything, launcher and settings included, works on the default controller setup ✓ Steamworks.
- Touch: move left, look right, the stick appears where the thumb lands. A control shows its action, not a letter.

## Required states

First start with no save · Continue with an old save · loading over 3 seconds, with something to read · controller unplugged · connection lost in play · save failed · store unreachable, purchase pending · too many players or none · update needed · paused by the system.

## Duties

- the text floors above, at the default setting, and 200% without loss
- the whole shell by digital input alone, focus always visible
- the contrast floor (`rules/base.md` → Floors), also for signs that carry meaning
- reduce motion: camera shake, flashes and parallax can be turned off; flashes stay under the floor (`rules/base.md` → Floors)
- progress is never lost by leaving, a call or an empty battery
- an unskippable scene can be paused

## Preview

HTML at the true stage (1280 × 800, 1920 × 1080 or the phone) over a real frame of the game, or a flat stand-in marked `[game frame]`. Arrow keys run the menus. Not shown: feel, timing, contrast on moving art. Say so.
