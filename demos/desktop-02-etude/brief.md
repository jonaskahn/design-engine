# Etude: design brief

Decide-everything run (no interview). Core: desktop app, menu-bar / tray utility with a small popover plus one secondary window. Profiles: macOS 27, Windows 11 (WinUI 3), cross-platform. Outputs: `assets/demo/desktop-02-etude-macos.png`, `assets/demo/desktop-02-etude-windows.png`, 1600 × 1000 CSS px at 2x, plus thumbs.

## Brief stub

```text
Brief stub — Etude
Subject world   The Maelzel metronome: pyramid case, pendulum rod with a sliding brass weight, the printed scale of
                marks (60 63 66 69 72 76 80 84 88 92 96 100 104 108 112 116 120 126 132 138 144) spaced by pendulum
                length, not evenly. Scores: bar numbers (bb. 17-24), rehearsal marks, metronome marks (quarter = 96),
                pencilled targets. A practice diary. Cello: ebony fingerboard, rosin, varnish, bone nut, brass.
Job             Start and stop a practice session in one click, move the tempo one rung at a time while playing, and
                put a note against the session before you put the bow down. Then, once a week, see whether the
                tempo ladder is actually going up.
Tasks           1 start / stop practice (from launch, one click or the global shortcut) [request]
                2 set / nudge tempo while playing (+4 BPM rung, tap tempo, time signature, accents) [request]
                3 log a note after (quick log in the popover; review in Practice Log) [request]
Posture         Popover: transient · novice-to-intermediate · comfortable density [request].
                Practice Log window: occasional review · compact density [request].
Conventions     macOS: menu-bar status item with popover (arrow attached to the item), Practice Log as a standard
                titled window with traffic lights and a toolbar, no sidebar, Settings on Cmd+, , full menu bar, the
                global shortcut shown beside Start/Stop. Windows: tray icon, WinUI flyout above the taskbar (no
                arrow), Log window with Mica title bar and caption buttons, command bar, Fluent controls, Ctrl+Alt+P
                in tooltips and menu text. Dialog order per platform (none shown in the render).
Rejected        1 teal/neon accent on near-black (next default: acid green / vermilion on black) -> brass, lacquer, bone
                2 metronome as a clip-art pendulum swinging in a circle (next: a pulsing ring) -> printed scale + weight
                3 giant gradient ring timer (next: segmented donut) -> numerals, one linear goal bar
                4 KPI-card row with green arrows -> labelled step chart with real axes
                5 streaks / badges / confetti (UX-S12) -> none; the week has a goal and a plain remaining figure
                6 decorative sparkline / mini donut -> every chart carries axes, units and direct labels
Readings        A "the metronome" (picked): the Maelzel scale and weight is the interface.
                B "the practice diary": ruled paper, dated entries, pencil marks (slides to cream + terracotta: wave 2).
                C "the score margin": bar numbers and rehearsal boxes as navigation (engraved hairlines: broadsheet).
```

## Direction choice

Three bundles on paper, each carrying a palette, a type pairing, a shape character and a signature idea.

| | A "the metronome" | B "the practice diary" | C "the score margin" |
|---|---|---|---|
| Signature | tempo is a Maelzel scale with a brass weight, reached mark and target mark | the week as a dated diary page | tempo as a rehearsal-box navigator, bar numbers as controls |
| Palette | ebony + rosin neutrals, brass, varnish red, bone | cream paper, graphite, red pencil | white, black, one blue pencil |
| Plan check | passes: 0 soft tells recorded, signature fits a 400 px popover | wave 2 (cream + serif + hairlines), light-only reflex | hairline broadsheet look, weak in a popover |
| Silhouette | one tall vertical scale beside big numerals | a page | a list of boxes |

Picked A, borrowing from C only the `bb. 17-24` bar-range notation and the metronome-mark glyph (Bravura). Reasons: a menu-bar popover has one thing to say, the tempo; the scale is native to the subject (the real instrument prints its marks at pendulum-length spacing, so 96 to 100 is a short step and 120 to 132 a longer one, which is exactly the "bring it up 4 BPM" rhythm of a tempo ladder); and it answers the three tasks without extra chrome. Self-test "would I produce this for any similar product?": a generic practice timer would lead with a ring and a Start button; this leads with the instrument's own scale. Swap test: replace Etude with another product name and the weight on a printed 60-144 scale with reached/target marks stops making sense.

## Full brief

```text
Brief — Etude · popover + Practice Log (macOS, Windows)
Signature       The tempo display is a metronome-weight scale: a vertical rod, ticks at the printed Maelzel marks,
                a brass weight sitting at the current tempo, a bone diamond at the tempo reached, a varnish-red
                flag at the target. Visible in the first viewport, 184 x 252 px, the largest object in the popover.
                The Practice Log reuses it as vocabulary only: the weekly step chart's y-axis uses the same marks.
Silhouette      Desktop: neutral ebony, menu bar / taskbar. Left: Practice Log window (toolbar; week goal band with
                daily bars; sessions table beside tempo progress chart and per-piece list; selected-session note).
                Right: popover / flyout (piece + timer + Stop; scale beside BPM and nudge controls; accent cells and
                click toggle; quick log; footer actions) hanging from the status item / tray.
Boldness        Spent once: the scale and its brass weight. Everything else is quiet tonal surfaces, system type.
Rejected        see stub
Distinctiveness (beyond signature) Metronome-mark glyphs (Bravura) and "bb." bar ranges in the session data, and
                the nudge reads "+4 BPM" with the next rung named ("next rung 104"), matching how tempo ladders work.
```

## Decisions (tagged)

- Sample musician: a cellist (fictional student). Sample works are public domain: J. S. Bach Cello Suite No. 1 in G major BWV 1007 (Courante, target 108), Suite No. 3 in C major BWV 1009 (Allemande, target 84), David Popper, High School of Cello Playing Op. 73 No. 2 (target 112). Dates: week of Mon 7 Dec 2026, today Sat 12 Dec. [brief]
- Popover is open during a running session: elapsed 18:42 of a 25:00 goal; metronome running at 100 (weight), reached 96, target 108; beat 2 of 3/4 highlighted; quick-log text typed and two focus chips selected. The menu-bar status item shows the live time and is highlighted. [brief]
- Selected state: first sessions-table row on Fri 11 Dec is selected, its full note shown in a detail strip. Empty state: Wednesday shows "rest" in the daily bars (no session, no error). Error / offline / permission states are not part of this utility's primary render; noted as not shown. [brief]
- Accent: brass (app tint). The user's system accent is honoured everywhere the OS draws a control (selection, focus on Mac, Windows accent in Settings); the brass is Etude's own tint set on its controls. [platform]
- No streaks, badges or celebration. The goal is a number the user sets with a stepper; progress is "3 h 52 min of 5 h 00 min". [UX-S12]

## Palette (traced to the subject, built in OKLCH, `palette.md` §2)

| role | OKLCH | hex | source in the subject's world |
|---|---|---|---|
| desktop | 0.205 0.008 62 | #1a1613 | ebony fingerboard (neutral, tinted toward rosin brown) |
| window | 0.235 0.009 62 | #211d1a | ebony, one step up |
| raised / raised-2 / sunk | 0.275 / 0.31 / 0.19 | #2b2723 / #352f2b / #161310 | ebony elevation by lighter tone |
| popover | 0.255 0.010 62 | #26221e | ebony, translucent in the render over the desktop |
| text / text-2 / text-3 | 0.94 / 0.79 / 0.69 | #eeebe5 / #bfbab2 / #9f9b93 | bone nut, aged paper margin |
| brass (primary, weight) | 0.80 0.115 86 | #dfb861 | the sliding brass weight |
| on-brass | 0.20 0.025 80 | #1c1508 | the same brass in shadow |
| varnish (target) | 0.70 0.15 27 | #ed756a | cello varnish, oxblood-orange |
| bone (reached) | 0.91 0.025 92 | #e7e1cf | bone / ivory nut |

Contrast measured (WCAG, script in the session): text on window 14.1, text-2 8.7, text-3 6.0 (on raised-2 4.8), brass on window 8.9, varnish on window 5.9 (on raised 5.2), on-brass on brass 9.6. Non-text borders that carry control edges use `--edge-strong` (3:1 or better). Never colour alone: reached is a diamond, target a flag, weight a trapezoid, each with a printed number and word; chips and cells carry a check or a level word; the daily bars carry values.

Rejected next defaults: teal, acid-green on black, cream + terracotta paper. Warm cream is not used at all; the only warm light is the bone text colour.

## Type by role

- UI: macOS = system face (`-apple-system`, SF Pro renders on this Mac); Windows = Selawik (stand-in for Segoe UI Variable), per the platform profile ramp.
- Piece titles (content, both platforms): EB Garamond 500, the face of printed program notes and critical editions; used only for names of works.
- Metronome marks: Bravura Text (SMuFL, SIL OFL) for the quarter-note glyph in "quarter = 100".
- Numerals: system tabular figures; the BPM numeral is the platform face at semibold, not decorative.

## Motion map (static renders; what the product would do)

- Popover open / close: system popover transition (macOS: scale and fade from the status item; Windows: flyout slide up from the taskbar, 167-250 ms). Nothing animates in the render.
- Metronome beat: a 120 ms fill change on the active beat cell, locked to the click, honouring Reduce Motion (the cell then changes without easing). The weight slides along the rod to a new mark in 167 ms ease-out after +4 / -4.
- Timer tick: numerals update in place, no easing. Practice Log: selection changes in place; tab/segment changes crossfade in 150 ms. No parallax, no stagger.

## Plan check

1. Hard tells: none (no one-sided borders: the table uses tonal zebra rows, the goal bar a full 1px border; no emoji; no invented proof or avatars; nothing at opacity 0; wrong glass avoided: backdrop blur only on the macOS menu bar, popover, and Windows flyout/Mica surfaces, which are system chrome).
2. Origins: platform (window chrome, controls, type, shape), brief (scale, palette, serif titles, Bravura), catalog default (none kept).
3. Soft tells: 0 recorded as catalog defaults. Recorded deliberate exceptions: `backdrop-filter` on system surfaces (platform), a serif face for piece titles (brief: the names of musical works are set in a text serif in printed music).
4. Waves: no gradients, no cream/terracotta, no brutal borders. 5. Silhouette: scale-beside-numerals popover plus table/chart window is not the stock card grid. 6. Distinctiveness: the Maelzel scale plus metronome-mark glyphs and "bb." ranges.
7. UX plan: tasks 1-3 reachable without disclosure (Stop at the top, nudge beside the scale, log at the bottom); states: running, selected, rest day, focus ring; closure: "Note added to Courante, bb. 17-24" with Undo; density: popover comfortable, log compact.

## Build Notes

- **Visual pass not performed.** No reviewer in this run could view images. Layout was verified by measurement in headless Chrome: no element overflowing its box, no text-run overlaps, no text under 11 px, nothing off the 1600 x 1000 canvas (`clean` on both HTML files), all fonts loaded, and popover caret centred on the status item (1289 px). The five-second, swap, silhouette (blurred), clickability and grayscale tests were therefore done from the DOM and the brief, not from the PNGs. Someone should look at both PNGs once.
- Contrast measured from the final tokens: text 14.1:1 on window, text-2 8.7, text-3 6.0 (5.3 on cards), brass 7.8 on cards, varnish 5.2 on raised, bone 11.2, on-brass on brass 9.6, brass-hi on brass-tint 8.2, control edge 3.6-3.7 on raised, daily bar fill 3.5 (UI part, values printed). Reached, target and weight carry a shape plus a printed number; accents carry a "Strong" word, chips a check, selected rows a fill plus outline.
- Fonts (all open, saved in `assets/fonts/`): Selawik (SIL OFL, stand-in for Segoe UI Variable on the Windows render), EB Garamond (SIL OFL, piece titles only), Bravura Text (SIL OFL, SMuFL quarter-note glyph). macOS uses `-apple-system`, which is SF Pro on the render machine.
- Icons: Lucide stroke set (ISC) on macOS as the SF Symbols stand-in; Fluent UI System Icons (MIT) on Windows. Licences are in `assets/icons/`.
- Imitation: macOS popover, menu bar and Liquid Glass are CSS approximations (`backdrop-filter` on the system chrome only; content sits on solid surfaces). The Windows flyout is drawn as a solid Mica-family surface, not Acrylic, so no fake glass appears on a non-Apple target. Window shadows, traffic lights, caption buttons and the taskbar are generic and mark-free. The window corner radius is 22 px as an approximation; a real app must not hard-code it.
- Figures (Maelzel scale, step chart, daily bars) are static SVG generated by `build-svg.mjs` and spliced into both HTML files; the render has no script dependence and nothing at opacity 0.
- Not shown (core lists them; this utility's render holds the primary state): first run, offline, permission prompt, unsaved changes, narrow window. Selected row, rest day (Wednesday, 0 min), focus ring, a running metronome beat and a completed log with Undo are shown.
- Same sample data on both platforms; per-OS differences are chrome, controls, type, shape (SF / 22 px window / capsule buttons vs Selawik / 4 px controls / 8 px overlays), icon set, shortcut text (Ctrl+Option P is written Ctrl+Alt+P on Windows; the macOS popover prints the glyphs), and the menu-bar item with time versus the tray icon.
- A real Mac app would also put every command in the menu bar; the render shows only the menu titles and the global shortcut in the popover. Recommend a three-user think-aloud on start, nudge and log before shipping.

## Inline review passes

- Anti-slop: no hard tells (tonal zebra rows, full-border bars, no stripes, no emoji, no invented people or proof). Soft: `backdrop-blur` and its `glow-blob` false positive recorded for macOS system chrome; EB Garamond recorded as a deliberate exception. Waves: no gradients, no cream/terracotta (scanner flagged the first varnish value as cream-terracotta and it was moved to a redder hue, #ed756a), no brutal borders.
- UX lens: primary path self-evident (Stop sits top right of the popover with its shortcut; the nudge is beside the scale; the log is at the bottom). Clickability: every control has a fill or full border; static readouts (BPM, elapsed) have none. Destructive: delete is an icon button (undo through the Edit menu on macOS, InfoBar on Windows; not shown). Log confirmation names the object and offers Undo. Feedback: the active beat cell has a ring, not just colour. Density fits posture.
- Context alignment: not applicable (new design).

## Revision 2 (density and spacing)

Goal: compact density per `desktop-app.md` and the platform profiles, one explicit 4/8 spacing scale, no CAL findings. Product, brand layer and platform idioms unchanged. `Density: compact` is now on DESIGN.md's second Overview line.

What changed and why
- Spacing scale: `--s0..--s6` (0, 4, 8, 12, 16, 24, 32 px) defined once in `etude.css`; every padding, margin and gap in `macos.css` and `windows.css` is one of them (measured: the only off-scale computed values left are `auto` margins and the 1 px track inset / glyph em margin recorded in DESIGN.md). Before: 3, 5, 6, 7, 9, 10, 11, 14, 20 px values were scattered through both sheets.
- Padding repairs: `.btn.sq` had 0 padding (now 4 / 8 px, 34 px wide on macOS, 32 on Windows, native sizes); `.tgroup button` 10 px sides now 12 px text / 8 px icon segments; icon-only and popup buttons carry 4 / 8 px; popover and flyout insets 12 px, no zero or lopsided padding on any box.
- Group gaps: in-group 4-8 px, between groups 12-16 px, regions 12-24 px (metronome block internals 8, metronome to quick-log 16; was 10-12 everywhere).
- Density, macOS (compact control metrics): toolbar 60 to 52 px; table rows 40 to 28 px on one line (piece, section and note side by side), table now 12 rows (adds the Wednesday rest row and a Total row) in 376 px instead of 10 rows in 442 px; chips 28 to 24 px, text fields and nudge controls 28-32 px, Stop button 40 to 36 px; popover 784 to 749 px tall while gaining a "Today / Week" line.
- Density, Windows: command bar 52 to 48 px; table rows 41 to 32 px on one line, 12 rows in 418 px (was 10 in 450); chips 28 px, controls stay 32 px (WinUI native), flyout 811 to 796 px.
- Panels now carry data instead of air: the week band gains four figures (days practised, average a day, longest day, sessions) and the daily chart is slimmer; the lower left row now splits into a note panel (note, same-passage history on both platforms where it fits, edit / delete in the header row) and a "worked on this week, minutes" bar list (five themes, values printed); the tempo panel gains a four-step ladder (96 reached, 100 now, 104 next, 108 target; labelled words plus a dashed varnish border so it is not colour alone) and per-piece session / minute counts. Chart height tuned (272 / 288) so the leftover gap above the piece list is 18-22 px, a group gap.
- Text: nothing under the compact floor (11 px minimum on macOS, 12 px on Windows, measured). Row notes are one line with ellipsis and none truncated at this width (measured). Windows notes use 14/20 (Body), macOS 13/1.4.
- Scanner: source scan before: 4 CAL (small-text, 2 tight-padding, tight-leading); after: 0 CAL, 0 floor, 0 hard, 0 soft, density compact. Rendered measures (`measure-etude.mjs` here, Playwright is not installed): tight-padding and small-text clean at compact on both pages; 3 group-gap lines remain and are recorded as deliberate exceptions in DESIGN.md (window toolbar and content are adjacent chrome regions; macOS detail header row is a horizontal header, a measure artefact).
- Checks by measurement only (images could not be viewed): overflow and clipping (none), children outside parents (none), targets under 24 px (none), popover vs window overlap (none), text floors, free space per panel (0 px except detail 18-24 px and ladder gap 18-22 px), SVG figures fit their columns. Contrast is unchanged (same tokens; new text uses text, text-2, varnish on raised, all above 4.5:1 as measured in the first round).
- Files: `measure-etude.mjs` (new, CDP measures: `node demos/desktop-02-etude/measure-etude.mjs macos|windows [--json out.json]`), `build-svg.mjs` unchanged and rerun (chart and days resized through the markers in the HTML). Renders re-made at the same names, 3200 x 2000 each, thumbs 960 px wide: `assets/demo/desktop-02-etude-macos.png`, `assets/demo/desktop-02-etude-windows.png` and `assets/demo/thumbs/desktop-02-etude-{macos,windows}.jpg`.

Slop gate: floor 0 · hard 0 · soft 0 · cal 0 in source (3 rendered group-gap exceptions recorded) · stack ok · signature visible ✓ (scale 184 x 232 px, largest object in the popover) · density compact ✓ · clickability ✓ · scan: slop-scan ✓ · visual: not performed (no image access; measurement audit clean) · agents: slop inline ux inline align —
