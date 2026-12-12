# Offcut · desktop-01-offcut · brief

## Stub
Subject world   Panel saw, kerf, pencilled cut marks, grain arrows on Baltic birch ply, shop-drawing dimension chains, sheet-stock stickers.
Job             Show one sheet's nested cutting layout so a cabinet maker can trust it, cut it in order, and keep the offcut.
Tasks           1 Enter parts and stock, run Optimise · 2 Read each sheet's layout and saw-cut order · 3 Resolve an unplaceable part and save the offcut.
Posture         Sovereign, intermediate-to-expert, compact [user].
Conventions     macOS: menu bar with every command and shortcut, source-list sidebar, unified toolbar, inspector, Cmd+Z. Windows: NavigationView-style pane, command bar, Mica title, InfoBar, Ctrl+Z, primary button first. Skin slots: the sheet drawing and the palette.
Rejected        Dark neon CAD workspace (next: near-black + acid accent) · Inter/Roboto in native windows (next: Geist/Space Grotesk) · cream and terracotta craft look (wave 2) · graph-paper canvas · KPI card row for waste · sparkle icon on Optimise.
Readings        (1) the shop drawing, (2) the sticker on the stock sheet, (3) the saw-cut run sheet.

## Full brief
Signature       The sheet itself drawn as a shop drawing: birch ply tone with grain lines, kerf drawn to scale (3.2 mm), pencil-circled cut numbers, drafting-face dimension chains outside the sheet, and the offcut to keep as a dashed green region with a stock-sticker tag. Visible in the first viewport on both OSes.
Silhouette      Top: OS chrome/toolbar. Left: narrow source list. Centre: wide drawing with an amber notice above and the cut order and marks key below. Right: stacked inspector cards. The drawing is ~60% of the window.
Boldness        Spent only on the plywood: the one warm object on cool chrome.

## Direction choice (decided, no interview)
Bundle 1 "the shop drawing" (chosen): cool grey-blue chrome, chalk-line blue action, birch ply warmth only on the sheet, Osifont for dimensions only. Bundle 2 "the stock sticker": paper-label cream chrome, red-pencil accent; rejected, sits in wave 2. Bundle 3 "the run sheet": mono-heavy dark table view; rejected, dark-neon next default and hides the drawing. Chosen because it keeps the drawing the only warm, high-detail object and passes the plan check (0 hard tells; 0 unrecorded soft).

## Palette sources
Ply `#ecdab6` / `#dfbd86` / grain `#9a7236`: Baltic birch face veneer, 18 mm sheet. Ink `#232830`: carpenter's graphite. Action `#2a5ba8`: builder's chalk-line blue. Keep green `#2a6a4b`: the "keep" ticket on stock. Warning amber: shop hazard tag. Neutrals: steel-table greys tinted toward the chalk hue. Light theme in both (shop drawings).

## Type roles
macOS: system stack (`-apple-system`, SF on this Mac), 13 pt body. Windows: Selawik stand-in for Segoe UI Variable, Fluent ramp (12/14/20 px). Canvas dimension and size text only: Osifont (ISO 3098 CAD face, LGPL-3 with font exception), chosen as a real drafting face outside the free-font reflex set.

## Motion map
One line per screen, both OS: feedback-level only (hover/press fills, selection, pager change as a content swap); no entrance animation, nothing at opacity 0; reduced motion changes nothing.

## Plan check
Hard tells: none. Soft: backdrop-filter on macOS menu bar and toolbar groups only, recorded as platform exception. Wave test: no trait from waves 1 to 3. Silhouette is not the stock one. UX: top tasks reachable without disclosure; states shown: selection (A2), warning (Part J), saved-undo hint; menu bar carries commands (macOS); Undo in toolbar and status line. Self-test "would I produce this for any similar product?": no, the drawing and offcut tag are particular to cut-list work.

## Build Notes
- Fonts: Osifont (`assets/fonts/osifont.woff`), Selawik 400/600/700 woff2 (OFL, licence file saved). Selawik is an imitation of Segoe UI Variable; SF is the platform face on this Mac.
- Icons: Lucide strokes (ISC) as an SF Symbols stand-in on macOS; Fluent UI System Icons (MIT) on Windows. Inlined.
- `build.mjs` expands icon and sheet placeholders into static HTML; no script needed to render. `audit.mjs` is the measurement check.
- Rendered by DOM measurement (`measure.mjs`, `audit.mjs`) only; image viewing was unreliable here, so Revision 2 layout checks are numeric, not by eye.
- Imitations: macOS glass is CSS `backdrop-filter`, not the system material; window radius 22 px is a visual guess, not a spec value; traffic lights and the menu bar are drawn approximations. Windows Mica is a flat tint. Windows caption glyphs and taskbar are generic; no OS logos.
- Sample data is fictional. Since Revision 2 every figure on screen is computed by `build.mjs` from one geometry table (see Revision 2); the sheet 2 drawing is the same geometry the numbers come from.
- Kerf is drawn to scale but clamped to at least 1.35 px, so it reads about 1.15 mm wide at 0.36 px/mm.
- Unrendered states: empty first-run, optimise progress, offline, unsaved-close, narrow window, grayscale and blurred derived images.

## Visual pass: NOT performed
No one in this session can view images, and the Read tool returned no image content for the PNGs. The PNGs and thumbs were rendered by headless Chrome but were never looked at. In place of the visual pass, `audit.mjs` measured both pages at 1600x1000 over CDP: no text clipped or overflowing any ancestor or its own box, no text outside the viewport, no overlapping text boxes or overlapping toolbar/command-bar children, columns do not scroll, minimum text contrast 5.06:1 (macOS) and 5.33:1 (Windows) against 4.5, icon contrast at least 3:1, and in the sheet SVG every part sits inside the sheet, no two parts overlap, every label and glyph sits inside its part, the offcut tag sits inside the offcut, dimension text sits outside the sheet, and no SVG text or cut-number overlaps another. Not measurable here: aesthetics, hierarchy by eye, glass legibility, blurred silhouette, grayscale colour-independence (state is carried by text, icon and pattern as well as colour by construction, unchecked on a render), clickability map. A person should look at both PNGs before this is shown.

## Inline review passes (from the code and measurements only, not from the renders)
- Anti-slop: no Hard tell found in code; no emoji, stripes, invented proof, gradient or purple; glass only on macOS system bars; fonts by role. Open P2: macOS sidebar and toolbar are standard-looking by design (skeleton), so distinctiveness rests on the drawing.
- UX lens: Optimise is the single primary action on each OS; the warning carries icon + text + two actions; selection shown by fill, outline and handles plus inspector title (not colour alone); pager shows "Sheet 2 of 3"; undo named in status line. Open P2: the warning's primary action "Unlock grain on J" is a destructive-ish layout change with no confirmation shown; it is undoable via the named undo. Open P3: unit toggle `in` does not show converted values in this render.
- Context alignment: N/A (new design).

Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded, 2 waived platform glass) · stack ok · signature visible not eyeballed (by construction) · five-second: not performed · trunk by structure ✓ · clickability not performed · scan: slop-scan ✓ · visual ✗ (not performed) · agents: slop inline ✓ ux inline ✓ align —


## Revision 2 (density and spacing)
Scope: density, spacing scale, comfort findings, computed figures. Product, brand layer and platform idioms unchanged. `Density: compact` is now on DESIGN.md's second Overview line.

**Density.** Compact metrics per platform: macOS controls and list rows 24 px (small control size, was 22 to 28 mixed), WinUI controls and list rows 28 px with 24 px dense table rows (was 32 to 36), command bar 48 to 40 px, inspector cards 36 px headers to 24 px, panels on a 12 px inner padding. Native control sizes kept; targets are at least 24 px except checkbox, radio and switch glyphs, which sit in 24 to 28 px labelled rows. Text: nothing in HTML below 12 px; running text (notes, captions, status, meta, notice) is 13/18 on both OSes; UI labels keep the platform ramp (macOS 13/16, Windows 14/20). Dead zones removed: the sidebar gap (552 px macOS, 356 px Windows) now holds the part-type list, stock, offcut library (3 to 5 saved offcuts) and a run-total panel; inspector bottom slack 144 / 114 px now holds copies of part A, banded length and position; the cut-order strip and a parts-on-sheet table fill the band under the drawing; the key to marks became one row; the Windows status line moved into the command bar.
Measured at 1600x1000 (before then after): HTML text rows 125 to 211 (macOS), 124 to 197 (Windows); sidebar dead gap 552 to 16 px and 356 to 12 px; inspector bottom slack 144 to 12 px and 114 to 16 px; the drawing share of the window 38.7% to 37.8% and 34.5% to 36.3% (sheet scale 0.36 to 0.357 and 0.34 to 0.354).

**Spacing.** `--s-h 2` (hairline inset only), `--s-1 4`, `--s-2 8`, `--s-3 12`, `--s-4 16`, `--s-5 24`, `--s-6 32` in shared.css; macos.css and windows.css use only these for padding, margin and gap (inline styles removed). Measured off-scale computed spacing: 86 to 0 (macOS), 83 to 0 (Windows; the one left is an auto margin that pushes the shortcut key right). Group gaps: sidebar sections 16 (macOS) / 12 (Windows) against 2 inside a section; inspector groups 16 / 8 against 4 inside; canvas blocks 12. No box with zero or one-sided padding: the Run total panel replaced a one-sided top rule (a Hard scan finding); the 24 px toggle and stepper hit areas are padded boxes around the drawn 20 px glyph.

**Comfort scan (compact).** CAL before: small-text x3, tight-padding x1, tight-leading x1 (rules' own count 4 at compact once Density was set). After, source rules and the `--measures` pass of `measure.mjs` (rendered padding, size, leading): Floor 0 Hard 0 Soft 0 CAL 0, Waived 2 (platform glass). No comfort exception was needed. The 11 px numerals inside the drawn cut-order circles are SVG drawing annotation at the compact floor.

**Computed figures.** The old Sheet 1 4.9%, Sheet 3 18.2% and run 9.6% were illustrative. `build.mjs` now holds part types and placements for all three sheets, throws on overlap or a part outside the sheet, and derives every figure from them: waste per sheet (sheet area minus part area minus the kept offcut: 6.8%, 5.7%, 9.4%), run waste 0.65 m2 / 7.3% of 3 sheets, parts placed 30 of 31, edge-band length 8.5 m and cut length 8.9 m for sheet 2, part A copies and positions, the Run total panel, and the legend counts. Part J was 1260 x 610, a size no free area holds; it is now 540 x 410 and the build proves it fits no free area on any sheet as drawn but fits the 434 x 596 offcut space on sheet 2 turned 90 degrees (the notice says so). Sheets 1 and 3 are not drawn in these renders; their placements exist only as build data. Stock count "3 + 2", the offcut library rows and the 0.4 s optimise time are sample inputs, not derived.

**Not verified by eye.** All Revision 2 checks are DOM measurement only: audit.mjs clean on both pages (no clip, overlap, viewport spill, contrast at least 5.06:1 macOS / 4.83:1 Windows), measure.mjs numbers above. A person should look at both PNGs.

Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded, 2 waived platform glass) · CAL 0 · density compact · scan: slop-scan ✓ · visual ✗ (measured, not viewed) · agents: slop inline ✓ ux inline ✓ align —
