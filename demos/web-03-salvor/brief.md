# Salvor · web-03-salvor · brief

## Stub
Subject world   Demolition and strip-out yards: chalked or tagged lot numbers on slate and board, a steel tape measure run from the floor, demolition-date provenance slips, grades set by eye (A, B, C), heavy pieces moved by van or two people, patina and missing hardware.
Job             Let an occasional buyer with a measured opening see which salvaged pieces fit it, judge one honestly, and arrange collection.
Tasks           1 Find a piece that fits an opening (filter by measured size, era, material, condition) · 2 Judge it honestly (provenance, condition notes, true size, what is missing or repaired) · 3 Arrange collection or delivery of a heavy item.
Posture         Occasional, intermediate; regular density [brief]. People measure with a tape, once or twice a year.
Conventions     Marketplace-results skeleton: top bar with home, search, nav; filter rail with counts and removable applied chips; result rows with aligned comparison fields and a sort; the selected row opens its detail beside the list; labelled fields with inline errors; primary action trailing. Skin slots: the stage drawing, lot tiles, the demolition tag, palette and type.
Market          UK · en-GB · mm and miles · GBP · no sign-in shown [brief].
Rejected        Photo-card grid with heart icons (next: bento or masonry) · cream and terracotta reclaimed look (wave 2) · wood textures and heritage serif (next: artisan editorial) · stars, "only 1 left", countdowns (floor) · sparkle "AI match" · marketing hero with a search pill.
Readings        (1) the yard's slate and chalked lot number, (2) the tape measure beside the piece, (3) the demolition slip.

## Full brief
Signature       The stage in the open lot: the piece is drawn to scale inside the buyer's own dashed opening beside a real tape from the floor (mm numbers, 50 mm ticks), with a chalked stencil lot number on a slate tile on every result row (each door drawn on one shared 0.03 px/mm scale) and a typed demolition tag. Visible in the first viewport.
Silhouette      Slate top bar. Left: a narrow rail whose first object is the yellow "Your opening" card, then facets. Centre: result rows continuing under the pane edge. Right: a wide detail pane with the drawing on the left, fit table, tag and condition on the right, and a price and action footer.
Boldness        Spent only on the stage drawing plus the tape yellow, which marks measurements and nothing else. Everything else is quiet limewash and slate.
Self-test       "Would I produce this for any similar product?" A generic marketplace gives a photo grid; this one gives a per-piece scale drawing against the user's own opening with subtraction shown. No.

## Direction choice (decided, no interview)
Bundle 1 "the slate and chalk lot" (chosen): limewash neutrals, slate chrome, tape yellow for measurements, stencil lot numbers. Bundle 2 "the tape measure": all-yellow chrome with black ticks; rejected, the yellow loses its meaning as the buyer's-measurement mark and reads as hazard signage. Bundle 3 "the demolition slip": typed-paper cream with red stamp; rejected, cream with a warm accent is the wave-2 default. Chosen because it passed the plan check: 0 Hard, 0 unrecorded Soft, no wave traits, silhouette not the stock sequence.

## Palette sources
Slate `#2b3332` / `#384240` / `#1f2625`: Welsh roofing slate (yard lot slates). Limewash `#e6e9e7` / `#f5f6f4`: limewashed yard wall, tinted toward slate. Chalk `#f1f2ec`, `#b9c1bc`: chalk on slate. Tape `#f2c316` with soft `#faefbd` and edge `#bf9a00`: steel tape measure case. Status: ok `#1f6b45`, plane `#7a4300`, no `#9b2c1f` on pale tints, each with an icon and a word. Contrast minimum measured 5.19:1 on all HTML text; status pairs 5.2:1 or higher. Light theme only.

## Type roles
Barlow Semi Condensed 400/500/600: interface and numerals (railway-signage proportions, narrow for dimension strings; tabular figures). Big Shoulders Stencil Display 800: wordmark and lot numbers only. Courier Prime 400/700: the demolition tag only. None is on the spent list.

## Motion map
Browse and compare: feedback only (hover and focus fills). Selecting a row changes the detail pane as a content swap; no entrance animation, nothing at opacity 0; reduced motion changes nothing.

## Plan check
Hard tells: none. One-sided borders: none (full borders only; row dividers between list and table rows are structural). Soft: icon set recorded (Tabler); fonts by role. Wave test: no trait from waves 1 to 3. UX: all three tasks reachable without disclosure (opening card and facets, fit and condition in the open lot, collection options in the open lot). States shown: selected row (fill plus 2 px outline), fit OK / plane / too wide / short (icon, word and colour), attention (the missing-hardware callout), error (postcode field, icon plus message plus aria-invalid), applied chips with remove, the continuing list. Not shown: zero results, loading, offline.

## Fit rule (the arithmetic on screen)
Opening 790 × 2018 mm. Gaps left: 3 mm each side, 3 mm at the head, 10 mm over the floor. Largest door: 790 − 6 = 784 wide, 2018 − 13 = 2005 tall. Fits when the door is no larger than that and no more than 12 mm smaller; "Plane N mm" when it is 1 to 12 mm too large on an axis; "Too wide / Too tall by N mm" beyond 12 mm; "Narrow / Short by N mm" when more than 12 mm smaller (a gap would show). Lot 0418 (778 × 2000): spare 6 and 5 mm, fits. All eight listed fits are computed in `build.mjs` from this one rule: 0418, 0377, 0452 fit; 0429 plane 8, 0406 plane 5; 0391 too wide 29; 0438 short 75; 0360 too wide 54. "5 of 37" counts these five, on the assumption (sample data) that none of the other 29 fits; facet counts each sum to 37 (checked in the build).

## Build Notes
- Fonts: Barlow Semi Condensed, Big Shoulders Stencil Display, Courier Prime from @fontsource via jsdelivr, OFL, saved in `assets/fonts/` with `LICENSES.txt`. Icons: Tabler outline (MIT, licence saved) inlined; one set.
- `build.mjs` generates `index.html` (static, no script needed) from one data table; `styles.css` is hand-written; `measure.mjs` is the CDP check (`--w 1440,1024,390`) and writes `measures.json` for the scanner.
- Render: `node demos/tools/shot.mjs demos/web-03-salvor/index.html assets/demo/web-03-salvor.png --w 1440 --h 900 --scale 2 --thumb assets/demo/thumbs/web-03-salvor.jpg` gives 2880×1800 and 960×600, viewport only, not `--full`.
- Sample data is fictional: yards, the Cobb Lane terrace, dates and prices are invented; no photographs and no people. The door drawings are schematic, to scale from the listed width and height, not photographs of a real piece. The postcode "SE15 4Q" is deliberately malformed to show the error state.
- Not shown: zero results, loading, the "Hide" checkbox checked, dark theme.

## Visual pass: NOT performed
Image viewing is unreliable here: Read on the PNG and on the thumb returned no image content, so no one looked at the render. Verified by DOM measurement over CDP instead (`measure.mjs`) at 1440×900, 1024 and 390 px:
- Fonts: all three families loaded.
- No horizontal overflow at any width (document and body 0).
- 1440: no text overlaps, no SVG text outside its SVG, no text clipped except the deliberate continuation (rows 0438 and 0360 and some facet text under the list edge in the scroll regions: 0438 70 px of 96 visible, 0360 hidden); facet column and both detail columns end inside their panes (detail columns end 5 to 7 px above the footer, facets 0 px hidden).
- 1024 and 390: no clipping, no overlaps, no overflow; panes stack (rail strip at ≤1240, one column at ≤1100, rows reflow at ≤720); nav scrolls inside its own strip on 390.
- Minimum text contrast 5.19:1 (nothing under 4.5:1); minimum text size 14 px; body leading 1.5; targets: nothing under 24 px (checkbox and radio measured by their label).
- Spacing: computed padding, margin and gap are steps of 4/8/12/16/24/32 except visually hidden helper elements and one auto-style margin.
- Not measurable: aesthetics, hierarchy by eye, the blurred silhouette test, the grayscale test (state is carried by icon and word as well as colour by construction), the clickability map, the five-second test. A person should look at both images before this is shown.

## Inline review passes (code and measurements only)
- Anti-slop: no Hard tell; no emoji, stripes, proof, gradients, glass; fonts by role and not on the spent list; no reflex palette. Open P2: slate-plus-yellow is close to hazard-tape signage in the opening card, kept because yellow means "your measurement" throughout.
- UX lens: the primary action is "Reserve for collection" (trailing, filled); selection shown by fill, outline and detail title; the error is next to the field with a fix; fit never relies on colour alone. Open P2: "Fits first, then nearest" sort leaves the 32 non-fitting pieces in the count with no zero-state shown. Open P3: reserving does not show a confirmation step.
- Context alignment: N/A (new design).

Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded; 4 recorded exceptions) · stack ok · signature visible by construction (not eyeballed) · five-second: not performed · trunk ✓ by structure · clickability not performed · scan: slop-scan ✓ (1 calibrating CAL: li.miss right padding 12 vs 16) · visual ✗ (not performed) · agents: slop inline ✓ ux inline ✓ align —
