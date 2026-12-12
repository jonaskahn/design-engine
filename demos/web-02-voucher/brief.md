# web-02-voucher · Voucher

## Brief stub — Voucher
- **Subject world:** herbarium sheets on archival rag paper, determination slips, accession stamps, cabinet and pigeonhole numbering, Linnaean binomials, cyanotype botanical prints, light tables used for examining sheets and negatives.
- **Job:** let a curator find a specimen, settle its name, and send it out on loan without leaving the table.
- **Tasks (ranked):** 1 find a specimen (search `/`, filter, browse plates), 2 settle a determination (queue, history, Add determination), 3 record a loan (Mark for loan). Source: request.
- **Posture:** sovereign, expert, compact. Origin: request + application-ui core.
- **Conventions kept:** top navigation with `aria-current`, search with `/`, removable filter chips, selection with a persistent inspector, primary action trailing the title row, native inputs and buttons, keyboard hints.
- **Rejected (next default):** left sidebar + dense table (→ top workspace tabs + plate gallery); light theme with green primary (→ dark light-table housing with cyanotype blue); Newsreader + Atkinson (→ Libre Caslon Text, Archivo, IBM Plex Mono); Lucide (→ Phosphor regular); KPI row (→ counts in tabs); left-stripe markers (→ tonal fill + outline).
- **Readings (round 2):** (A) the light table: dark housing, sheets as the only lit objects, gallery of plates; (B) the cabinet: drawers and pigeonholes as the navigation tree; (C) the taxonomic tree explorer: family > genus > species outline as the primary pane.

## Direction choice (round 2)
- **A. The light table** — near-black cool housing; the herbarium sheet is the unit of browsing, so the main surface is a grid of plates with a caption (italic binomial, accession, status). Distinct from any table. Task 1 gets faster for visual identification (sheets are what curators recognise), task 2 gets a tray, task 3 stays in the inspector foot.
- **B. The cabinet** — navigation as drawers C01..C16 and pigeonholes. Faithful, but it is a navigation skin over the same list; cabinet identity survives as the pigeonhole locator in the inspector.
- **C. The tree explorer** — a left tree with a list on the right is a sidebar + table again, and the tree is awkward for task 1 (search across families).
- **Picked A.** It passes the plan check: no sidebar+table skeleton, signature in the first viewport, no wave-2 or reflex tell.

## Full brief
- **Signature:** fifteen hand-built herbarium sheet plates glowing on a dark table, with the pressed *Gaultheria shallon* sheet repeated large in the inspector.
- **Archetype (layouts/application.md):** #4 dense console panes bent toward #1 list + detail: a tiled stage (gallery over a determinations tray) plus a fixed inspector. Bent for this subject: the "list" is a plate gallery, the tray surfaces the queue as three work cards instead of a nav badge only, navigation sits on a top bar.
- **Silhouette:** 48 px top bar (wordmark + five workspace tabs + user) / title row with primary action / search + filters + plate-size segment / chip row / plate grid (6 columns at 1440) / determinations tray with two queue cards / 400 px inspector (sheet + identity, history slips, collection data, pigeonhole locator, pinned action foot).
- **Boldness spent:** the dark housing against lit sheets. Everything else is quiet.
- **Self-test:** swap "Voucher" for a generic asset manager and the plates, binomials, determination slips and pigeonhole locator stop making sense: passes.
- **Density: compact.** Sovereign tool used for hours. Controls 28 to 32 px, 4/8 padding, text 13 to 14 px, hints 12 px mono keycaps only. Group gaps measured: between inspector sections 24 px vs 8 px within slips and key-value lists (ratio 3), plate rows 16 px vs 8 px caption gap.

## Palette sources (palette.md §2)
- Housing `#0E1215 / #151A1F / #1A2127 / #222A32 / #2A343D`: powder-coated steel of a light table, cool, tone steps instead of shadows.
- Cyanotype `#8DB4E2` (ink `#0C1B2E`, deep `#16314D`, line `#3E6694`): Prussian blue of the cyanotype process used for early botanical sheets, lifted for dark. The single accent: primary action, selection, current tab, current determination.
- Madder lake `#F2A0AB` on `#2E1A1F`: the rose-red of a curator's annotation; only for "needs determination" and the queue count.
- Sheet paper `#ECE4CE`, sheet greens, strap cream, carmine stamp `#A8203A`: only inside the sheet illustrations.
- Text `#E7EAED`, muted `#A3AEB9`. Contrast measured: text/table 15.6, muted/panel 7.2, accent ink on accent 8.1, attention on attention bg 8.1, control borders 4.1 (UI 3:1).
- Rejected: moss green (round 1), cream + terracotta, teal, purple, neon glow on dark.

## Type roles
- Taxa and display: Libre Caslon Text 400 roman and italic (OFL). Binomials always italic, authorities roman in UI face.
- UI and data: Archivo variable (OFL), tabular numerals, 14 px body, 13 px captions.
- Identifiers and key hints: IBM Plex Mono 400/500 (OFL), 13 px accession numbers, 12 px keycaps.

## Motion map
- Light table: 90 ms background-colour change on hover for buttons, tabs, plates; no entrance motion; reduced-motion removes it. Selection swap is an instant content swap (not shown).

## Plan check
Hard tells 0. Soft tells: none after replacing the first-pass terracotta-adjacent red with a rose-red. Wave test 0. Silhouette is not the stock KPI/cards sequence or sidebar+table. UX plan: top 3 tasks reachable without disclosure; states rendered: selection (blue plate with check and outline), needs-determination (rose outline plate plus attention queue card, icon and word), provisional (dashed-circle icon and word), error (scan of ARU 0047766 did not load, with Retry), active filter chips. Filtered-empty is specified, not rendered: "No sheets match these filters. Clear all filters or widen the collection dates."

## Build Notes
- Fonts (OFL, fontsource via jsDelivr, saved in `assets/fonts/`): Libre Caslon Text 400 + 400 italic, Archivo variable, IBM Plex Mono 400/500.
- Icons: Phosphor Icons regular (MIT), saved in `assets/icons/`, inlined as an SVG sprite. Recorded on DESIGN.md's `Icon set:` line.
- Sheets are hand-built SVG generated by `tools/plates.mjs` (symbols reused in tiles, queue cards and the inspector): imitation, not scans. Taxa and authorities are real names; collectors, accession numbers, localities and dates are fictional sample data. Page is generated by `tools/build.mjs`; `tools/measure.mjs` is a Playwright-free CDP measurer that also writes comfort measures for `slop-scan --measures`.
- Only `/` shortcut works (small inline JS); render does not depend on it.
- Removed the previous round's files: Newsreader, Atkinson, Courier Prime, the Lucide set and the old single-file sheet.
- **Visual limitation:** the image viewer did not return pixels I could read in this session, so every check was by DOM measurement and the scanner, not by eye.

## Verification by measurement
| Width | Result |
|---|---|
| 1440 x 900 | doc scroll width 1440, nothing off-screen, no sibling overlaps, no contrast failure, all targets >= 24 px, 6 plate columns, inspector body fits (764 px, no scroll), gallery scrolls inside its own region. |
| 1024 x 768 | doc scroll width 1024 (no horizontal overflow). Inspector narrows to 360 px, plate grid 4 columns, queue tray drops to one column header with two cards, tabs lose their icons and may scroll inside their own strip, search-sheet labels hidden. Inspector body scrolls internally (803 in 632), action foot stays pinned. |
| 390 x 844 | doc scroll width 390. Single column: top bar wraps (wordmark + user, tabs in a scrolling strip), 2 plate columns, tray cards stacked, inspector follows the gallery at full width. Targets >= 24 px, no clipped text. |
- Checks run: horizontal overflow, off-screen elements, sibling overlaps, text clipping (only the visually hidden search label reports), computed contrast on every text node, font sizes (nothing below 12 px; 12 px is mono keycaps and locator numbers only), target sizes, group gaps.
- Compact comfort floors checked with `slop-scan --measures`: padding/leading calibrations remaining are measurement artefacts or recorded exceptions in DESIGN.md.

## Slop gate
Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded) · stack ok · signature visible ✓ · five-second: "a herbarium catalogue on a dark light table; the lit sheets are the thing" (by structure; not eyeballed) · trunk ✓ · clickability ✓ · scan: slop-scan ✓ · visual ✗ not performed by eye (measurement only) · agents: slop inline ux inline align —
