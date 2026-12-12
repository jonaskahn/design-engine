# Toolshed — brief (mobile-03-toolshed)

Core: mobile app · variant: booking · platforms: iOS 27 / iPadOS 27 and Android (M3 Expressive) · motion per `motion.md`. Decide-everything run: no questions were asked; each decision is recorded here.

**Visual pass was not performed.** This run had no way to view images. Every render was checked by measurement only (see Build Notes → Verification by measurement). The PNGs have never been looked at; treat them as unreviewed until someone opens them.

## Brief stub

```text
Brief stub — Toolshed
Subject world   Neighbourhood tool library run by volunteers. The shed wall: pegboard with a painted silhouette behind every hook, so a missing tool is a visible gap; painted-on-wood shed signs; yellow luggage tags and key tags on hooks; the shed rota on a clipboard; the stamped loan card in a library-book pocket.
Job             Let a neighbour see whether a tool is free this weekend, reserve a pickup slot knowing every term, and show a code at the shed.
Tasks           (1) check whether a tool is free this weekend, (2) reserve it, (3) show the code at pickup. [request]
Posture         occasional · novice · community/volunteer tone. [request]
Conventions     iOS: floating tab bar (Browse, My loans, Shed, Account), large title, back button, sheet with grabber and detents, role-ordered buttons, immediate apply. iPad: sidebar + split view. Android: top app bar with back, navigation bar on phone / rail on tablet, filled button, list-detail with supporting pane, trailing-edge actions. Skin slots: silhouettes, key tags, stencil code, palette. [platform]
Rejected        centered hero + pill + buttons (next: split hero with tilted screenshot) → none, the wall is the first viewport
                cream paper + terracotta (next: sand and olive) → pegboard ash, shed green, tag yellow
                teal/emerald action colour (next: forest green + gold) → one shed-door green for actions only, yellow strictly as a marker
                photo-card grid with stars and "popular" badges (next: masonry) → cards-free rows on the wall
                rainbow category pills (next: tinted pills per category) → one tonal chip state; categories as plain text in the sidebar
                coloured-dot calendar (next: heat map) → hatched, labelled strip
                urgency copy ("only 1 left", "3 viewing") (next: countdown) → none; dated facts only
                Inter / reflex free-font set (next: Space Grotesk, Fraunces) → each platform's own face, one stencil face for sign lettering
Readings        A "the sign painter's wall" (stencil lettering, painted boards) · B "the pegboard wall" (silhouettes, hooks, tags) · C "the loan card" (library pocket, date stamps, ruled card)
```

## Direction bundles (paper) and pick

- **A, sign painter's wall.** Painted-on-wood signage: large stencil headings, hand-lettered feel, tan board. Palette from shed sign paint. Risk: lettering becomes costume and shouts over small data; wood-grain textures drift to wave-2 "paper editorial". Not picked.
- **B, pegboard wall (picked).** The Browse list is a wall: a silhouette per tool, filled when on its hook, outline only when out. Palette from painted hardboard, a safety-yellow tag, shed-door paint. Signature fits in the first viewport on every variant (hero on phones, list on tablets).
- **C, loan card.** Ruled card stock, date stamps, typewriter faces. Strong for My loans and the pickup ticket, weak for Browse and the availability strip; leans cream/ink = wave-2. Folded into B as the pickup-code ticket (stamped card with stencil code).

Why B: it is the only one whose signature is also the information (availability), it is drawable as clean geometry, and it survives grayscale because fill state is shape, not colour. Plan check: Hard tells 0; soft tells 0 after the replacements above; wave test 0 traits from waves 1 to 3 (no cream/terracotta, no hard offset shadows, no gradients); silhouette test below is not generic (the wall, not a card grid); "would I produce this for any similar product?" no, a generic tool-rental app would be a photo grid with stars and a date picker.

## Full brief

```text
Brief — Toolshed · tool detail with reserve step (phones) / split view with reservation and pickup ticket (tablets)
Signature   The pegboard silhouette: each tool has a painted flat outline; filled ink = on its hook, outline only = out on loan; always with text beside it (Available today / Back Thursday / On loan until 14 Dec). Hung yellow key tags carry hook numbers.
Silhouette  Phones: wall strip with three hooks (hammer, drill outline, level) and tags · tool name and one-line kit · status line with icon · condition note · 14-day strip, 2 weeks of 7, hatched days labelled · pickup slot chips · terms (sheet on iOS, in-page box on Android) · single primary action.
            Tablets: nav (sidebar / rail) · pegboard list of nine tools · detail column (wall hero, strip, terms or included, slots) · reservation pane (iPad: stencil pickup-code ticket; Android: terms and Reserve).
Boldness    The stencil pickup code (72 to 76 px) on the ticket, and the wall itself; everything else stays calm, tonal and full-bordered.
```

## Palette (traced, `palette.md`)

Source: a painted pegboard wall and shed paint chips; built in OKLCH-minded steps, neutrals tinted toward the board's grey-green.

| role | hex | origin | contrast |
|---|---|---|---|
| wall | #D4D6CC | painted hardboard, ash grey-green | ink on wall 11.1:1 |
| wall-deep | #B7BAAD | peg holes, shadow of hooks | decorative only |
| paper | #F4F4EF | loan-card stock, sheets | ink on paper 14.7:1 |
| paper-2 | #E8E9E1 | tonal step | muted on paper-2 6.9:1 |
| ink | #1E211D | silhouette paint, sign lettering | |
| muted | #4A4F46 | secondary text | 7.6:1 on paper, 5.7:1 on wall |
| tag | #F5C400 | safety-yellow luggage / key tag | ink on tag 9.9:1 |
| tag-soft | #FBEBA6 | tint of the tag | |
| green (action) | #1F5A47 | shed-door paint chip | white on green 8.0:1 |
| error | #8A1F17 | cancel text | 7.5:1 on paper-2 |

Yellow only marks (selected slot, picked day, key tags); it is never an action fill, so no yellow-on-white label problem. Light theme only (requested). Android: fixed scheme from the green seed, dynamic color off (cost: it will not follow the wallpaper).

## Type roles

- iOS / iPadOS: system face (`-apple-system`), text styles at the Large size (Large Title 34, Title 1 28, Title 3 20, Headline 17/600, Body 17, Subheadline 15, Footnote 13, Caption 12/11).
- Android: Roboto Flex, M3 scale (Headline S 24, Title L 22, Title M 16, Body L 16 / M 14, Label L 14, Label M 12, Label S 11).
- Brand moments only: Big Shoulders Stencil 800 (SIL OFL), as the sign painter's stencil: pickup code, key-tag numbers, "PICKUP CODE" ticket header, wordmark. Not a reflex-set face; chosen because the subject is stencilled signage and tags.

## Motion map (native first, `motion.md`)

Phone and tablet detail screens: operating/booking, occasional, touch; level 1 feedback, one level-3 moment at confirmation.

| screen | profile | map |
|---|---|---|
| iOS detail + reserve sheet | operating, level 1 | sheet rises with the system detent spring (`.smooth`); slot and day select instantly with `sensoryFeedback` selection; confirmation morphs the sheet to the ticket once (the one moment); Reduce Motion: cross-fade |
| Android detail | operating, level 1 | `MotionScheme.standard()`; state layers on chips, slots, buttons; bottom bar stays; Reserve opens a full-screen confirm with shared-axis forward, predictive back returns; Remove animations: instant |
| iPad split view | browsing, level 2 | selecting a row swaps the detail in place (cross-fade, no push); reservation pane updates in place; ticket appears as the pane's content with a fade |
| Android tablet | browsing, level 2 | list-detail pane swaps with fade through; supporting pane is persistent; no transform on rows |

## Screens as rendered

- iOS: Tool detail (cordless drill, on loan until 14 Dec) with the reserve sheet at the medium detent: terms (loan 3 days, deposit £20, late £2 a day, free cancel until Fri 18 Dec 18:00) visible before Reserve. Selected slot 11:00, taken slot 10:30 struck through and disabled. The floating tab bar is covered by the sheet, as iOS does; Browse and the other tabs are shown in the iPad render.
- Android: same detail with terms in-page and a bottom bar (date summary + Reserve drill). The full-screen confirm is the next step and is not rendered.
- iPad landscape: sidebar (tabs + categories), Browse list as a pegboard (nine tools, four availability states with text and icon), tool detail with strip and agreed terms, reservation panel with the pickup-code ticket (closure state), Add to Calendar, Cancel reservation, shed address.
- Android tablet: rail, list-detail, supporting pane with terms and Reserve.
- States shown: selected (row, slot, day), unavailable (hatched Out/Shut/Loan days, taken slot, outline silhouette), reserved/closure (ticket, "Yours, pick up Sat 19 Dec"). Not rendered (planned in code, not drawn): empty search, offline, slot taken mid-booking, time-zone mismatch (single-venue, so N/A), past cutoff. Recorded as a gap.
- Browse list copy: Available today / Back Thursday / On loan until 14 Dec / Yours, pick up Sat 19 Dec; deposit and "borrow Sat to Mon" shown plainly on every row. Names, hours, address and amounts are fictional sample data.

## Review passes (inline, from the screenshots' measurements and DOM, not viewed)

**Anti-slop (inline).** Hard tells 0 by scan and by construction (full borders only, no stripes, no emoji, no invented proof; the "Back Thursday" etc. are product facts of fictional data). Soft: 0 unrecorded; one recorded (Apple glass on nav controls). No wave traits. Over-correction check: hatch is the single texture; no grain. Silhouette outline matches the brief (wall → name → status → strip → slots → terms), not hero/cards/stats. Five-second answer (from structure, unverified visually): "a tool library where tools hang on a pegboard; the drill is out until the 14th". Swap test: with another name the wall of silhouettes, hook tags and shed hours still anchor it to a shed.
**UX lens (inline).** Trunk: iOS has back button and title; Android has back; tablets keep nav and selected row. Tasks reachable without disclosure: free-this-weekend is the strip + status line, reserve is one action, code is the pane. Terms are visible before commitment (UX-F3, UX-H9 clean); no scarcity, no pre-checked boxes; cancellation is as easy as booking. Closure: ticket plus "Add to Calendar". Targets measured at 44 pt / 48 dp, 0 under floor; text contrast measured, 0 under 4.5. Soft note (open, P2): the Android phone terms box sits close to the bottom bar (9 px clear); the full-screen confirm would carry the same terms again. Context alignment: N/A (new design).

## Build Notes

- Fonts: Big Shoulders Stencil 800 and Roboto Flex (variable, full axes) from fontsource via jsdelivr, saved in `assets/fonts/` with licenses (SIL OFL 1.1). iOS renders use the Mac's system face (SF Pro) via `-apple-system`. Roboto Flex stands in for the Android system face (it is the M3 Expressive face).
- Icons: Lucide (ISC) for iOS/iPadOS, approximating SF Symbols; Material Symbols Outlined (Apache 2.0) for Android; inline SVG, copied under `assets/icons-lucide/` and `assets/icons-material/` (only some are used).
- Silhouettes: nine hand-built SVG shape groups in `src/sprite.mjs` (drill, ladder, hammer, level, tile cutter, wallpaper steamer, pressure washer, sewing machine, hand saw), drawn from flat geometric primitives; outline = the same shape stroked 4 units in ink and fill layered above (ink = on hook, wall colour = on loan). Shapes were checked by rasterising and reading them as ASCII bitmaps; the sewing machine, steamer and washer are the least refined and are the first candidates for a redraw once someone can look at them. Tool tags are on every hook as fallback labels.
- Imitation: device bezels are generic; Liquid Glass is imitated by a translucent blur on the two nav buttons only (real glass would come from system bars); the iPhone floating tab bar and the Android full-screen confirm were not drawn; M3 Expressive shape morphing and springs are not representable in stills.
- Interaction: plain HTML/CSS, no JS, nothing hidden at rest, no animation.
- Pages are generated by `node demos/mobile-03-toolshed/src/build.mjs` (content in `src/lib.mjs`); `src/measure.mjs` is the layout audit.
- Verification by measurement: for each variant, in headless Chrome at render size, I read computed layout: no text outside the screen, no text-over-text overlap, no clipped scroll content (one false positive: a screen-reader-only span), every interactive element at least 44 (Apple) or 48 (Android) in both dimensions, every text node 4.5:1 (3:1 large) against its computed background including translucent layers, no text under 11 px, hero silhouettes clear of the Dynamic Island, camera and nav buttons, sheet and bottom bar clear of the content above them. The silhouettes' bounding boxes sit inside their 64 unit viewBox. Colour independence is by construction: every state has text or a hatch pattern plus a label ("Out", "Shut", "Loan", "Back", "Pick up"), taken slots are struck through, selected slots carry a check and a 2 px ink border.
- Not verified here: any visual quality (alignment by eye, silhouette legibility, hatch legibility on a blurred copy, grayscale test, five-second test on a real image), VoiceOver and TalkBack, Dynamic Type and font scale, dark theme (not shipped), the iOS 27 glass slider states, a real device. Agent review is not user testing: run a three-user think-aloud on "is the drill free this weekend, and book it" before shipping.
- Deliberate exception: `backdrop-blur` on the iOS nav controls (platform glass), in DESIGN.md.

Slop gate: floor 0 · hard 0 · soft 1 (0 unrecorded) · stack ok · signature visible ✓ (by structure; not viewed) · five-second: "tool library, tools on pegboard hooks, the drill is out until the 14th" (inferred, not viewed) · trunk ✓ · clickability ✓ (by DOM, not viewed) · scan: slop-scan ✓ · visual ✗ (not performed) · agents: slop inline ux inline align —
