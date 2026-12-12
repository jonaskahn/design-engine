# Loam: brief (redesign)

This is a full redesign, not a restyle. The previous design (magenta `#a01650`, Archivo, a vertical labelled soil core as the hero) is gone: palette, type family, signature and layout archetype are all replaced. Product, facts and copy intent are unchanged.

## Stub
**Subject world:** the allotment society's site plan pinned in the shed (numbered plots, a main path, a standpipe), survey stakes with flagging tape, universal-indicator colour cards, vial racks, Munsell soil chips, a lab sample tag.
**Job:** get a garden coordinator to order the 12-plot kit.
**Tasks:** (1) understand in one look what the kit tells you, for a whole site; (2) see what a single plot's report says and what to buy; (3) order, with price and shipping stated plainly.
**Posture:** transient · novice [request].
**Density:** regular [default; inside the posture's range]. Body 18 px, lede 20 px, leading 1.6.
**Market:** global default, US English, USD, metric units (g, m², L, cm) because the product is sold by the gram and square metre [default].
**Conventions kept:** solid top bar with home link and in-page links; one primary action named by outcome ("Order the 12-plot kit") in the hero and the order panel; native radio group for quantity; plain price summary with total before tax; no modal, no carousel.
**Rejected (next default):**
- the soil-core hero (a vertical column of labelled horizons) → a diagrammatic hero from a different artifact; also not a "pretty cutaway illustration"
- magenta/phenol-red accent, Archivo + Public Sans → no pink, no reflex free-font set
- cream/terracotta paper editorial (sage green) and any green "garden" accent (teal) → cool blueprint paper with one survey orange
- centred pill hero, and the left split hero with a tilted screenshot → a left copy column beside a flat, untilted, real-data site sheet
- three icon cards (bento), numbered 01/02/03 steps → verb-named stages with real durations
- testimonials, logo strip, FAQ, tiered pricing with a "popular" ring → one price, one shipping line, a "what the kit does not do" box
- trend check (Tier C, rejected as default look, not followed): grain overlays, neo-brutal borders and stickers, glass, soft 3D blobs. trend: whatever lists push becomes Rejected · https://trends.daisyui.com/ui-design-trends-2026/ · 2026-12-12 · rejected (snapshot from skills/design-engine/references/trends.md, not refreshed online)
**Readings:** (a) the Munsell colour chart page, (b) the lab chain-of-custody tag, (c) the allotment site plan, (d) the field sampling grid.

## Direction choice (bundles on paper)
1. **Munsell chart page.** Hero is a grid of soil chips with hue/value/chroma notation and a "match your soil" flow. Palette from 10YR browns. Pretty and true to the subject, but the notation is for soil scientists, a novice coordinator learns nothing from "10YR 4/3", and it drifts to brown-on-cream (wave 2). The kit does not match soil to chips alone; it reads reagent colour. Rejected; the chips survive as the colour-card scales in the report.
2. **Chain-of-custody tag.** Hero is a sample tag with a barcode, a plot number and a signature line, the kit as a "lab at home". Strong object, but a lab-tag look needs fake barcodes and stamp motifs (wave 3 stickers), and it speaks of one sample, not twelve plots. Parts survive as the plot-number labels.
3. **The site plan (picked).** The hero *is* the allotment society's survey sheet: all 12 plots drawn as a plan in two rows on either side of the main path, each plot cell shaded by the pH band of its universal-indicator card and carrying its own result and action ("Lime", "Compost", "No change"), one plot outlined as the one reported below. It states the product's whole promise (whole site, plot by plot, with doses) in the first viewport, using colours that are the real card colours. It fits only this product: swap the name and the plan stops making sense. Tonal blueprint paper with survey-tape orange is nothing like soil-and-garden sites.
4. **Field sampling grid** (merged into 3 as the supporting artifact): the zigzag with five scoop points drawn on a plot plan, kept as the sticky figure beside the steps.

**Reason for 3:** it is the only reading where the first viewport already shows the product's output for every plot, it differs from the old hero in form (flat plan, not a vertical section), and it passes the swap and silhouette tests.

## Layout archetype
Previous page: a stock-ish product-as-document sequence (hero beside figure, report table, steps beside plan, kit list, order panel), with the hero as a tall illustrated figure.
**New primary archetype: 5. Split-screen sticky narrative**, bent for this subject. The sampling section pins one drawn plot (the zigzag plan with scoop points A to E, stake, and vials) while five verb-named stages scroll beside it; the stage in view is outlined and, at stage 2, the scoop points light up in orange. The report is a second pinned pair (the report slip scrolls while the shopping list stays beside it). Section order is also changed: hero → sampling (the physical act) → report (the result) → kit → order, instead of report first. Narrow screens collapse to figure-above-text and the plan stops sticking.
**Bend (second distinctive choice):** the pinned figure is a drawn plot with its own state (stage 2 lights the scoop points), not a screenshot; stages carry real durations and one "waiting" stage drawn dashed.
**Slop guard answered:** steps are labelled with verbs, not numbers; the pinned view only adds an outline and an orange fill, nothing animates; everything works with scripts off (the plan simply shows all points dark).

## Palette sources
Source: a surveyor's blueprint print on bond paper, a stake with flagging tape, and the universal-indicator card.
- Neutrals tinted toward blueprint blue: paper `#f5f7f4`, raised `#fcfdfb`, sunken `#e5ecf2` (cyanotype-print wash), ink `#17202b`, muted `#4a5663`, line `#c8d0d6`, control border `#6a7784`.
- Link / drawn-line blue `#2c5f93` (blueline pen on the plan).
- Action `#ff6a13` ("survey orange", flagging tape and pH-card orange family); hover `#f05a00`. Ink text on it is used, so the pair is dark-on-orange: 5.73:1 (4.83:1 hover). Orange alone is never used as text.
- Reading bands from the pH card: acidic `#f6cdb2`, about right `#dfe8b4`, alkaline `#c3d4ea`. Colour chips in the report are the printed card ramps (unchanged data: pH orange `#f3a81f` at 5.5, N pink, P blue, K amber, soil browns).
- Contrast measured: ink on paper 15.25, muted on paper 6.96, muted on sunken 6.28, blue on paper 6.16, ink on bands 10.9 to 12.8, muted on bands 4.97 to 5.83, control border on raised 4.49 (borders are structure, the selected and focused states carry a 2 to 3 px ink outline at ≥ 3:1).
- Not used: green accent, teal, cream with terracotta, purple, pure black or white text.

## Type roles
- **Sofia Sans Semi Condensed** (variable wght, OFL, `assets/fonts/`): display, headings, plot labels and numerals. A humanist semi-condensed, close to the lettering on survey plans and seed packets, and not on the reflex free-font list.
- **Atkinson Hyperlegible Next** (variable wght, OFL): body and UI. Chosen for legibility, with distinct letterforms for a novice, outdoor, phone-in-the-sun audience.
- Scale: 60 / 42 / 28 / 26 display and headings; body 18, lede 20, small 15 to 16, nothing under 14. Leading 1.6 body, 1.04 to 1.2 headings. `text-wrap: balance` on headings, `pretty` on body.

## Full brief
**Signature:** the hero is an allotment site plan: 12 plots, each shaded by its real pH band and labelled with its result and dose, one plot outlined as "the one reported below".
**Silhouette:** top bar · hero (copy column left, site-plan sheet right) · sampling on a sunken band (pinned plot drawing left, five stages right) · sample report (slip with five reading bands left, pinned shopping list right) · kit packing list beside its heading on a sunken band · order (limits box beside the order form) · footer.
**Boldness:** spent once, on the hero site plan. Elsewhere flat tonal surfaces and one orange action.
**Sections kept** only where the product has content. None of: testimonials, logos, FAQ, tiers, stats band.

## Motion map
Home (browsing, one moment): level 1. 120 ms background change on buttons and smooth anchor scroll, both behind `prefers-reduced-motion: no-preference`. The sampling stage in view is outlined by a small IntersectionObserver (no animation, no reveal; it is optional, nothing is hidden at rest). Selecting a quantity updates the summary at once.

## Plan check
1. Hard tells: 0. 2. Origins tagged (brief / default / platform). 3. Soft tells: 0 unrecorded. 4. Wave test: no wave-2 traits (no cream paper, serif italic, kicker eyebrows, hairline broadsheet), no wave-3 (borders are 1 to 2 px, no hard offset shadows, no stickers), no wave-1. 5. Silhouette differs from the stock sequence and from the previous version (plan hero, sticky narrative, sampling before report). 6. Signature plus a second distinct choice (a pinned plot figure that responds to the stage in view). 7. UX plan: every top task is reachable without a disclosure; states planned: selected quantity, selected plot, "waiting" stage, nothing-to-add bands; closure is the order panel with shipping and returns. 8. One icon only (a check mark in the radio, inline SVG; the brand mark is a drawn stake). Self-test, "would I produce this for any similar product?": no, the plan, the bands and the scoop zigzag are specific to soil testing by plot.

## Copy notes
Facts unchanged: $96 per kit, $8 flat shipping, tax at checkout, ships within 2 working days and arrives in 3 to 5, 30-day return of an unopened kit, 48 vials, 12 colour cards, 12 stakes, scoop at 15 cm, 8-vial rack, quick guide. The sample site (Hollin Lane Allotments) and its pH figures for the other 11 plots are invented sample data, marked "Sample site" and "Sample report". No testimonials, ratings, counts of users or urgency. The hero's per-plot doses beyond Plot 7 name only a product (lime, compost, manure), not amounts.

## Build Notes
- Fonts: Sofia Sans Semi Condensed variable and Atkinson Hyperlegible Next variable, from Fontsource via jsdelivr (OFL), saved in `assets/fonts/`. Old Archivo and Public Sans files, the old `index.html` and its assets that no longer apply were deleted. Icons: one Lucide check path (ISC) inline in the radio; the brand mark and the plan are hand-drawn SVG/CSS.
- Imitations: Munsell values are approximate sRGB; the report and the site are invented; the app and photo flow are described, not shown.
- Renders: `assets/demo/web-01-loam.png` (2880 px wide, scale 2, full page, 6446 css px tall) and `assets/demo/thumbs/web-01-loam.jpg` (960 px wide).
- **Measured, not looked at:** the image viewer returned no pixels in this environment, so visual passes (five-second, swap, blurred silhouette, grayscale colour-independence) were done from DOM geometry and computed styles. `measure.mjs` (this folder, raw CDP, no Playwright) was run at 1440, 1024 and 390 px.
  - 1440: no horizontal overflow (scrollWidth 1440), no clipped or offscreen text, no overlapping siblings in hero, plan rows, readout, walk, report, kit, order; no text under 14 px; no text below contrast (4.5, or 3 for large); targets all ≥ 24 px (nav 44, buttons 48 to 56, radio cards 72); hero sheet bottom at 877 px so the sheet and the order button both fit in a 900 px viewport; body 18/28.8, lede 20/32; every box padding on the 4/8 scale; no zero-padding boxes.
  - Group gaps (in-group → between-group): plot cells 8 → plan rows to path 8 (the path is a single labelled strip, same rhythm by design) and hero columns 64; h1 to lede 24 → hero columns 64; report bands 24 inside 16 head to scale → bands 24, sections 96; stages 48 between against 24 padding inside; kit rows 16 inside → section 96. `slop-scan --measures` reports no `group-gap` and the three remaining `tight-padding` lines are the visually-hidden radio inputs (a measurement false positive: the real control is the 72 px-tall label card).
  - 390 px: scrollWidth 390, no overflow, nothing clipped or offscreen, no overlaps, no small text, no low contrast, no small targets, no tight padding; page height 11,845 px. Also checked at 1024 px (single-column tablet): no overflow. At 390 the plan is 3 plots per row, readout and stage blocks stack, quantity radios stack, the order button is full width.
  - Colour independence is carried in the text: every plot cell says its band word ("Acidic", "About right", "Alkaline") and its action; the reported plot has a 3 px outline and its report; matched chips are outlined and filled zone labels are inverted (ink on paper).
- **Not verified here:** a real eye on the 2x PNG; Safari rendering of `:has()` styling for the checked radio (a baseline feature, but the default radio is hidden, so the label card plus ink outline is the only checked cue); VoiceOver pass.
- Review passes (anti-slop, UX lens) done inline. Context alignment N/A for a redesign. Think-aloud with three coordinators is recommended before this ships to real users.

Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded) · stack ok · signature visible ✓ (by layout probe) · five-second: "a soil-test kit that tells you what each of a site's plots needs, shown as a site plan" (not seen by eye) · trunk ✓ · clickability ✓ (by code) · scan: slop-scan ✓ · visual: partial (measured) · agents: slop inline · ux inline · align —
