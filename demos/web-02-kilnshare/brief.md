# Kilnshare: brief (web round 3, new product)

## Brief stub
- Subject world: a community pottery studio with one shared electric kiln. Silicon-carbide shelves on posts, insulating brick, element coils, witness cones on a plaque, kiln wash on shelves, batch tags and glaze-batch labels, a loading checklist taped to the lid, a firing log. Cone 06 for bisque, cone 6 for glaze; ramps in degrees per hour; cooling takes a day and a half.
- Job: a member puts pieces into the next firing without double-booking space, knows the cost before confirming, and later finds out where the pieces are.
- Tasks (ranked): 1 reserve space for my pieces in the next firing; 2 see how full each shelf and firing is and what it costs; 3 check where my pieces are (loaded, firing, cooling, ready).
- Posture: occasional-to-weekly, intermediate, laptop and pointer; the studio manager is a second user. Density: regular. [brief]
- Conventions kept: top navigation with product name and `aria-current`, tabs for the firing choice, one form with one primary action, fit check next to the field, free cancellation instead of a confirm dialog, skip link, real buttons and inputs.
- Market: global default (US English, USD, inches, degrees Fahrenheit as US studios fire). [default]
- Rejected defaults (next default): calendar plus table plus KPI tiles (bento stats); cream and terracotta craft palette (wave 2); Inter, Space Grotesk, Fraunces (Geist, DM Sans); teal or purple accent; sparkle icons; left-stripe callouts (top stripe); a decorative grid canvas.
- Readings: (A) the loading checklist, a numbered paper form; (B) the firing log and curve, a chart-led screen; (C) the kiln plan, a kiln in section with shelves and tags as the canvas.

## Direction choice
Three bundles on paper:
- A, checklist: warm paper, typewriter figures, tick boxes. Plan check: lands in wave 2 (paper, terracotta, mono labels). Rejected.
- B, firing log: curve as hero, dark chart room, amber trace. Plan check: reads as a generic ops dashboard and the booking task has no drawing. Rejected.
- C, kiln plan: kiln cross-section, four levels, tags sized by volume, top-view shelf plan, curve and cones as the second row. Passes: the signature is the booking itself drawn on the object being booked. Silhouette is not a stock layout. Picked, with the checklist kept as a button and the curve kept as the schedule.

Plan check: hard tells 0; soft tells 0 after substitution; wave test 0 traits; silhouette passes (tabs, kiln and plan, curve and tracker, inspector); UX check: task 1 form always visible, task 2 meters on every tab and level, task 3 tracker in the first viewport (cut-off list scrolls inside its panel); states: selected (tab, level), attention (teapot does not fit, amber block with icon and text), empty-ish (G-50 not open yet, dashed tab), draft (hatched ember tag). Self-test "would I produce this for any similar product": no, the arithmetic and drawing are specific to a kiln.

## Palette sources
Every colour traces to the studio: kiln-wash white (batch tag, `#FBFBF9`), silicon-carbide shelf (`#3A3F43`, also progress ink), insulating brick (`#D9D5CA`) and kiln jacket (`#A9A79F`), pale canvas as cool ceramic grey (`#E6E7E3`), element coil ember (`#B02E17`, action and the member's draft), pyrometric cone tan (`#D8A58A`, drawings only), amber `#F8E6B8` warning and moss `#2C6A44` ready. Contrast is measured, not assumed (below). None of the banned palettes (magenta, blueprint and orange, steel and cyanotype, pale green pad, cream and terracotta, near-black and blue) is used.

## Type roles
Hanken Grotesk, variable, OFL: UI, figures (tabular). Big Shoulders Display, variable, OFL: kiln-tag marks only (firing codes, L1 to L4, wordmark). Not on the spent list. Self-hosted in `assets/fonts` with licences.

## Motion map
Single screen. Hover and press 120 ms background change; no entrance animation; nothing at rest depends on script. Level selection in the kiln section switches the shelf plan with a script, no animation.

## Arithmetic (asserted in `build.mjs`, build fails if it does not add up)
- Shelf: 22 in round = pi x 11^2 = 380 sq in. Clearance per level 8, 6, 6, 5 in gives gross 3,040 / 2,280 / 2,280 / 1,900 cu in. Bookable 75% for glaze: 2,280 / 1,710 / 1,710 / 1,425 = 7,125 cu in (bisque 90%: 8,550).
- Rate: glaze $0.04, bisque $0.03 per cu in. Each booking is l x w x h x qty; G-48 booked 2,096 + 1,488 + 1,344 + 1,144 = 6,072 cu in = $242.88 of $285.00 (85%). Free 1,053 cu in (184 + 222 + 366 + 281).
- Level 3 table: 1,344 booked + 320 draft (4 mugs of 5 x 4 x 4 = 80 each) + 46 free = 1,710; draft price $12.80.
- Teapot 7 x 6 x 6 = 252 cu in: fits no level (222 free on L2, 46 on L3 after the mugs, L4 has 281 but only 5 in tall); G-49 has room. Moving it is offered.
- B-31 3,420 of 8,550 (40%); G-49 1,425 of 7,125 (20%); tracker tiles 6 x 6 x 1 x 4 = 144 cu in = $4.32.
- Curve: ramps 2 h 70 to 250, 5 h to 1,200, 4 h to 2,000, 2 h to 2,200, 1 h to 2,232 (90, 190, 200, 100, 32 deg F per hour), hold 10 min: 14 h 10. Cooling modelled as exponential to 150 deg F in 32 h; G-47 at 2 h 10 after peak is about 1,800 deg F, opens Sun 17:10. Cone temperatures are nominal Orton-style values and labelled as witness cones, not measured data.

## Build Notes
- Sources: `build.mjs` generates `index.html` from one data block (run `node demos/web-02-kilnshare/build.mjs`). Fonts via fontsource on jsdelivr (OFL), Lucide icons (ISC) inlined, only five: flame, snowflake, package, check, calendar-clock, plus triangle-alert and clipboard-check.
- Names are first name and initial, tags are initials, no avatars, no ratings, no proof. The studio name is fictional. Prices, rules (75% packing, cancel cut-off, $3.00 minimum) are sample studio settings.
- Imitation: none of the cone temperatures, ramps or cooling times are from a real kiln log.
- Verified by measurement only (image viewing returned no image in this environment; the PNG was written at 2880 x 1800 and is untested by eye): 1440 x 900 has no page scroll, no overflow, no clipped text, no SVG text outside its viewBox, no overlapping SVG text, no text on the curve or the dashed target line, all text at or above 4.5:1, no target under 24 px, smallest text 13 px. At 1024 and 390 px: no horizontal overflow; stacks to one column; the firing curve scrolls inside its own region at 390 (SVG text 12.1 px minimum).
- Not run: the blurred and grayscale screenshot tests, five-second test by eye, a keyboard walk in a real browser, `group-gap` measures file. The three review agents were done inline from the DOM data, not by a subagent.

## Slop gate
Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded) · stack ok · signature visible (by DOM, not by eye) · five-second: "a kiln shelf plan for booking space in a pottery studio, G-48 level 3 with my mugs drafted" (inferred, not seen) · trunk ✓ · clickability ✓ (by DOM) · scan: slop-scan ✓ · visual ✗ not run by eye · agents: slop inline ux inline align —
