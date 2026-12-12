# Loam: brief

## Stub
**Subject world:** soil profile cores and horizon charts (O, A, B, C), Munsell soil colour pages (10YR, 2.5Y), vial racks, pH colour-chart cards, scoops and trowels, numbered plot stakes, allotment notice boards.
**Job:** get a garden coordinator to order the 12-plot kit.
**Tasks:** (1) understand what the kit tells you in one look; (2) see what a report looks like; (3) order, with price and shipping stated plainly.
**Posture:** transient · novice [request].
**Conventions kept:** solid top bar with home link and in-page links; one primary action, named by outcome, at the hero and in the order panel; native radio group for quantity; a plain price summary with total before tax; no modal, no carousel.
**Rejected (next default):** cream/terracotta paper editorial (sage green); generic green accent (teal); centred pill hero (tilted-screenshot split hero); three icon cards (bento); testimonials, logo strip, FAQ, tier pricing (a single "popular" ring); Inter/free-font reflex set (Geist, Fraunces).
**Readings:** (a) the soil core, (b) the Munsell page, (c) the plot stake / notice board.

## Direction choice (three bundles on paper)
1. **The soil core.** Hero is a vertical core with labelled horizons and Munsell notation; the top 15 cm boxed as what the kit reads; five reading chips fan out with amounts to add. Munsell gley greys, phenol-red accent. Archivo condensed-ish + Public Sans.
2. **The Munsell page.** A grid of soil chips with hue/value/chroma labels, the kit as a "match this chip" tool. Warm 10YR tones. Pretty, but the chip grid says "colour matching" and not "what to add"; also drifts to brown/cream.
3. **The plot stake.** Hero is a stake with a handwritten-style notice and a plot number. Closest to a notice-board look; leans on fake handwriting (a catalog tell) and says little about the report.

**Picked 1.** It is the only reading whose first viewport already shows the product's output (readings and amounts), is unlike any other soil or garden site, and survives the swap test: a competitor's name would not fit a core with its own horizons. Plot stake survives as a supporting detail (plan drawing, kit list).

## Palette sources
- Neutrals: Munsell gley (cool blue-grey) page, `#edf0f1` canvas, `#fafbfb` surface, `#e1e6e8` sunken, ink `#1c2328`, muted `#4f5b63`.
- Soil chips: Munsell approximations, O 10YR 2/1 `#2a2623`, A 10YR 3/2 `#4a3b30`, B 10YR 5/6 `#8d6e43`, C 2.5Y 7/2 `#c4bca8`.
- Reading chips: printed indicator-card ramps (pH orange `#f3a81f` at 5.5; N pink; P blue; K amber).
- Accent `#a01650`: phenol-red / phenolphthalein end of the indicator card, deepened for text. Not green, not terracotta.
- Contrast: ink on canvas 13.9, muted on canvas 6.1, white on accent 7.7, accent on canvas 6.7, control border on white 4.95.

## Type roles
Archivo variable (wdth 88–100, wght 600–700): display, readings, numerals, titles. Public Sans variable: body and UI. Both OFL, saved in `assets/fonts/`. Body 17 px, UI text no smaller than 14 px.

## Full brief
**Signature:** the hero is a soil core with its horizons, depth ruler and Munsell notes; the boxed top 15 cm fans out into five readings and doses.
**Silhouette:** top bar · hero (copy column left, core and readings right) · sample report on a sunken band (colour-card table plus shopping list) · sampling steps beside a plot plan · kit contents list beside a vial rack · order panel beside a limits box · footer.
**Boldness:** spent once, on the hero core. Everything else is flat, tonal and quiet.
**Sections kept** only where the product has content: what it tests (hero), a sample report, how to take a sample, kit contents, order. None of: testimonials, logos, FAQ, tiers, stats band.

## Motion map
Home (browsing + one moment): level 1. 120 ms colour change on buttons; smooth anchor scroll; both behind `prefers-reduced-motion: no-preference`. No scroll reveals; the core is static. Selecting a quantity updates the summary instantly.

## Plan check
Hard tells 0. Soft tells: none unrecorded (the repeated order button is the same action by design). Wave test: no wave-2 traits (no cream, serif italic, kicker eyebrows, hairline broadsheet), no wave-1 or wave-3. Silhouette differs from the stock sequence. Self-test: would I produce this for any similar product? No, the core and horizon notation are specific to soil. UX plan: every top task reachable without a disclosure; closure is the order panel stating shipping and returns.

## Copy notes
Price `$96`, shipping `$8`, tax at checkout, 30-day return on an unopened kit: all sample facts of a fictional product, stated up front, no discounts, no urgency. The footer says plainly that the product is fictional. The "limits" box states that the kit reads 15 cm only and does not test contaminants.

## Build Notes
- Fonts: Archivo variable and Public Sans variable from Fontsource via jsdelivr (OFL). Icons: one Lucide check mark (ISC), inline SVG; everything else is hand-drawn SVG.
- Imitations: Munsell values are approximate sRGB; the sample report is invented data; the app and photographing flow is described, not shown.
- Table is not responsive below 960 px: it scrolls horizontally inside the sheet. Only the 1440 render was produced.
- **Not verified here:** I could not view the PNG renders in this session (the image viewer returned nothing), so the visual passes (five-second, swap, blurred silhouette, grayscale colour-independence, clickability map) were done from DOM geometry and computed styles instead of by eye. A DOM probe at 1440 found: no text below 14 px, no text under 4.5:1 (3:1 large), no clipped boxes in the report, hero, steps or order panel, no overlapping blocks in the hero, targets 24 px or more except the inline mailto link (19 px tall, inline text link in a sentence). The hero fits in one 900 px viewport (808 px tall). Colour independence is built in by text: zone labels under every colour card, an outlined and arrowed matched chip, and a check mark on the selected quantity. Please look at `assets/demo/web-01-loam.png` once before publishing.
- Review passes (anti-slop, UX lens) done inline from the code and the probe, not by subagents. Context alignment N/A. Think-aloud with three coordinators is recommended before this ships to real users.

Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded) · stack ok · signature visible ✓ (by layout probe) · five-second: "a soil-test kit that gives plot-by-plot doses, shown as a soil core with readings" (not seen by eye) · trunk ✓ · clickability ✓ (by code) · scan: slop-scan ✓ · visual: partial · agents: slop inline · ux inline · align —
