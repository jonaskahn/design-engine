# Birdsong: design brief (mobile-01-birdsong)

Core: mobile app (`mobile-app.md`) · profiles: iOS/iPadOS 27, Android Material 3 Expressive, cross-platform · `motion.md`. Decide-everything mode; no questions asked.

## Brief stub
```
Brief stub: Birdsong
Subject world   field sonograms and spectrograms, dawn-chorus recordings, tape labels, birders' life-list ticks, field-guide plates
Job             tell a walker, in one tap and one hand, which bird is singing right now, and let them keep it
Tasks           1 identify what is singing now (one tap from launch) · 2 save it with place and time · 3 browse the life list
Posture         transient, novice to intermediate, outdoors, glare, one hand, often offline [stub]
Conventions     iOS: floating tab bar (4 tabs), large title, sheet with detents for species detail, no FAB; iPad: sidebar-adaptable split view.
                Android: top app bar, navigation bar to rail, extended FAB, snackbar Undo, list-detail with 24 dp pane spacing.
Rejected        purple/indigo audio gradients (next: teal "nature" accent) · pulsing mic circle with ripples (next: bar visualiser)
                · bird mascot / feather icons (next: leaf icons) · viridis/inferno heat ramp (next: neon on black)
                · cream paper + terracotta field guide (next: serif on cream) · colour-only tab or candidate selection
Readings        "the tape label" (recordist's labelled sonogram) · "the life-list notebook" (ticks and dates) · "the dawn chorus" (layered time-of-day field)
```

## Directions (three bundles, built on paper)
1. **The tape label.** Sonogram as a recorder's labelled print: kHz/seconds axes, phrase outlined and named on the trace. Dark slate neutrals, one rufous accent, Latin binomials in italic serif. Signature visible in the first viewport on all four.
2. **The life-list notebook.** Ruled ticks, dates, first-record stamps lead; sonogram demoted to a thumbnail. Slides to cream paper and terracotta (wave 2) and breaks the job (identify now).
3. **The dawn chorus.** Time-of-day gradient sky behind the trace. Gradient field = wave-1 smell, and glare risk outdoors.

**Picked: 1.** Only bundle where the artifact the user came for is the interface; passes the plan check; 2 and 3 fail the rejected-defaults list. Elements of 2 survive as small details: first-record badge, dated tape thumbnails.

## Full brief
```
Signature   the sonogram is the interface: real harmonic phrases on kHz / seconds axes; the identified phrase outlined and tagged "Eurasian Blackcap 86%" directly on the trace
Silhouette  phone: title / offline status / sonogram card / listen control + place + time / best-match card (name, %, bar, Save) / other candidates / tab bar.
            tablet: nav (sidebar or rail) | candidate list | large sonogram hero + controls + context cards
Boldness    spent only on the sonogram: the ramp, the rufous outline and the tag. Everything else is quiet tonal surface.
```
Self-test "would I produce this for any similar product?": no. A bird-ID app with a purple waveform, a bird illustration and a round mic button would be the generic answer; swapping in another name breaks the sonogram labels, kHz axes and plumage swatch.

## Palette sources
- Accent: the rufous-brown cap of the female and juvenile Eurasian Blackcap (the male has the black cap; its swatches `plumage-black/ash/pale` appear beside the name). OKLCH hue 52, L .76, C .115 = `#eb9c6a`.
- Neutrals: pre-dawn sky, hue 235, chroma ≤ .016, five tonal steps (`#090f13` to `#313b40`). Dark only (decided: field use, glare, dawn).
- Sonogram ramp: dusk slate to ash-blue to bone/pale straw in OKLab, lightness strictly increasing .15 to .96 (verified in `tools/palette.mjs`), so intensity order holds in grayscale, and the rufous outline stays distinct (8.9:1 on the floor, ≥ 2:1 vs the hottest trace).
- Measured text contrast: text 15.8:1 · muted 9.6:1 · faint 6.8:1 on surface; on-primary 8.3:1; on-primary-container 9.8:1; borders/UI ≥ 3:1 (outline 4.9:1).

## Type by role
- iOS/iPadOS: system face (SF Pro via `-apple-system`, mandated by the profile), text-style sizes (34/28/22/17/15/13/12).
- Android: Roboto Flex (M3E role), baseline scale 22/16/14/12 sp, tabular numerals for %.
- Brand voice, all platforms: Literata Italic for Latin binomials only (field-guide register). Numerals tabular everywhere a value updates.

## Motion map (one line per screen; rendered stills do not depend on it)
- iPhone Listen: sonogram scrolls right to left at 1 s steps; the phrase outline grows with the trace; candidate bars ease with `.smooth`; tab selection morphs the glass pill; Save gives a haptic tick and the button becomes "Saved". Reduce Motion: sonogram updates per second without scroll, bars snap.
- Android phone: `MotionScheme.standard()` (operating screen); FAB morphs mic to stop; predictive back; Save shows a Snackbar with Undo.
- iPad: selection in the list swaps the detail in place (crossfade, no push); sonogram shared by all selections of this clip.
- Android tablet: list-detail pane swap uses the standard spring; snackbar enters from the bottom of the detail pane.

## Plan check
Hard tells: none (no one-sided borders, no emoji, no invented proof, nothing hidden at rest, no idiom leakage, glass only on Apple functional layer). Soft: 0 unrecorded (backdrop-blur recorded as platform). Wave test: no wave-1/2/3 traits. Silhouette: sonogram-first, not stock. UX plan: top task in first viewport (Listen state is the launch screen); Save is the single dominant action; states shown: live listening (iOS, iPad), still running phrase (Android), selection (iPad list), saved + Undo snackbar (Android tablet), offline status on all four. Not rendered but planned: permission denied, no match (below 50%: show "No match yet. Keep listening" and keep recording), empty life list.

## Conventions kept and where each platform differs
- iOS: floating tab bar, large title, glass toolbar button; species detail is a sheet with detents (medium/large) in the build, not drawn here. No FAB, the Listen control is an in-content stop/start button.
- iPadOS: sidebar-adaptable (sidebar shown), three columns (sidebar, candidate list, detail with the large sonogram).
- Android phone: top app bar title, extended FAB "Stop", navigation bar with pill indicators.
- Android tablet: navigation rail with FAB, list-detail, 24 dp pane spacing and window margins, Snackbar Undo.

## Inline review passes (no subagent; screenshot-free, measured)
**Anti-slop.** Hard 0. Soft catalog sweep: gradients none beyond the sonogram floor; no glass on content; no icon tiles; no stock icons (audio-lines is the product's object, not Sparkles). Stack 0. Swap test: fails for any other product (axes, species, kHz). Over-correction: none seen in structure (no hairline everywhere; one inset-list separator on iOS candidates is the system list pattern).
**UX lens.** Five-second (by structure): "bird-sound identifier; top match with a number; Save". Trunk: tab bar/rail/sidebar names section, title names screen, place+time shown. Clickability: all tappables are `<button>`/`<a>`; targets audited ≥ 44 pt / 48 dp. Primary-path: launch lands on Listen already running; Save one tap; life list one tab. Gulf: bar + number + text label "High confidence"; Save becomes "Saved" with Undo (Android tablet shows it). Failure walk: mic denied / no match / empty list are planned, not rendered. Ethics: no streaks, badges for engagement, notifications or ads. P2/P3: "Offline" status text is 13 to 15 sp; faint text 6.8:1 minimum.
**Color independence (by construction, not by grayscale capture).** Candidate selection = fill + border + First-record badge; confidence = number + bar + word; tab selection = fill + weight; sonogram heat is monotonic in lightness; phrase = outline + tag text.

## Build notes
- Sources: `ios.html`, `android.html`, `ipad.html`, `android-tablet.html` (built from `tools/tpl/` with `tools/build.mjs`, which inlines an SVG icon sprite), shared `common.css`, `tokens.css` (from `tools/palette.mjs`), `ios.css`, `android.css`. Sonogram SVGs are generated deterministically by `tools/gen-sono.mjs` (harmonic phrases with blur layers and fractal noise as background); axes, outlines, tags are HTML over them.
- Fonts (saved in `assets/fonts/`, OFL): Roboto Flex variable (Fontsource), Literata Italic variable. iOS/iPadOS use the Mac's system face (`-apple-system`).
- Icons: Lucide (ISC) for iOS/iPadOS as the SF-like stand-in (SF Symbols are not redistributable); Material Symbols Rounded (Apache-2.0) for Android.
- Imitation: Liquid Glass is a CSS blur imitation on tab bar, toolbar button and iPad sidebar; native build uses `TabView` / system glass. Android dynamic colour is simulated by tonal surfaces from one seed; M3E shape morphing, expressive springs and predictive back are described in the motion map, not drawn. Device frames are generic bezels with no marks; the dynamic island and camera hole are plain black shapes.
- Sample data is fictional: 86% / 9% / 3%, "Riverside meadow, 06:12", clip times, "87 species". Species names are real; the sonogram traces are synthetic, not recordings. "First record" is a sample-state badge.
- **The visual pass was not performed.** No one in this session could view images. Verification was by DOM measurement (`tools/audit.mjs`: clipped or off-screen text, text overlaps, tag-vs-phrase collisions, tags and phrase boxes inside the plot, computed text contrast, target sizes, loaded fonts), coarse ASCII renders of the PNGs for gross structure, the slop scanner, and arithmetic palette checks. The blurred/grayscale/silhouette/five-second screenshot tests (`slop-gate.md` §2) were therefore reasoned from structure, not looked at. Spacing, optical balance, sonogram beauty and tag placement against the trace need a human look.
- Known open points for that look: iPad sidebar lower half is sparse; sonogram trace density and the Blackcap fluting end-phrase read; iPhone tab bar floats 9 px below the last candidate row.
- Not verified: current iOS 27 glass appearance versus the imitation; Compose Material3 1.5.0 component dimensions (used profile values); Roboto Flex optical sizing in real Android.

## Slop gate
Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded; 1 waived: backdrop-blur, platform) · stack ok · signature visible ✓ (by structure) · five-second: "bird-song identifier with a labelled sonogram and a 86% match" (reasoned, not viewed) · trunk ✓ · clickability ✓ (measured) · scan: slop-scan ✓ · visual ✗ (not performed) · agents: slop inline ux inline align —

## Revision 2 (density and spacing)
Density: regular (phones), tablets use the width for panes. Platform metrics unchanged (44 pt / 48 dp targets, 56 dp buttons, M3 and iOS text styles).
**What changed.**
- One spacing scale in `tokens.css` (`--space-1..8` = 2 4 8 12 16 24 32 48), used for every padding, margin and gap in `common.css`, `ios.css`, `android.css` (also listed in DESIGN.md front matter). Group gaps 16, in-group gaps 2 to 8, card padding 16.
- Zero and lopsided padding fixed: global `button,a` now 8/12 (icon-only `.tbtn`/`.ibtn` stay padding 0 at their native 44/48 target), `.achip`/`.status` 4/12, `.card` 16 all sides, sonocards 16 all sides (were 10/12/8/4 and 14/12/10/6; measured lopsided clearance 3.5 top vs 22 right on iPhone, now 8 vs 16 inside the plot axis labels).
- Text: all 11 px text raised to 12 (tab labels, sonogram axes); Android `.dconf2 p` 40px on 36px gone (`.m-num-l`, display numerals keep tight leading); 13/18 `.side-foot` replaced by 15/22 copy; wrapped paragraphs now 1.46 (iPad 15/22) and 1.5 (Android note 14/21). Tag line height 1.25.
- Density, iPhone: offline status moved into the nav row, Listen control 72 to 56 pt, candidate rows 52 to 54 pt with a 16 gap between groups; sonogram card 194 to 196 incl. 16 padding, all content still above the tab bar (4 px gap to rows bottom 770, tab bar top 786 = 16).
- Density, Android phone: offline chip into the top app bar row; main column now starts at y 92 and ends at 740 with 16 between groups.
- iPad: sidebar gained Recent sessions (6 rows) and an offline pack card; list column grew from 3+3 rows to 4 candidates, 3 other birds and a Microphone level group; detail column adds a phrase stats grid next to the description, and the sonogram is 488x290 in a 566 pt column with no empty margins.
- Android tablet: list pane 4 candidates + 3 other birds + sync note; detail pane puts the reference recording beside phrase stats; sonogram redrawn at 654x280 to fit the 16 dp pane padding (sonogram SVGs regenerated, phrase boxes unchanged).
**Measured (headless Chrome DOM, `tools/measure.mjs`, `tools/audit.mjs`; no images viewed in this session beyond a single iPad render).**
| | before | after |
|---|---|---|
| text under 12 px | iOS 14, Android 10, tablets 0 | 0 on all four |
| lopsided or tight content clearance in boxes | iOS 3, iPad 1, Android 1, tablet 1 | iOS 1 (tab bar capsule, native), others 0 |
| gap between groups (iPhone main) | 6/8/10/10/8 | 8 under title, then 16/16/16 |
| iPad list column rows visible | 6 | 10 plus mic group |
| targets under 44/48 | none | none |
| audit (clipping, overlap, contrast, tags in plot) | clean | clean |
Scanner: before Soft 1 (backdrop-blur, waived) and 7 CAL; after Soft 0 unrecorded, 0 source CAL. A rendered-measures scan (`--measures`, my CDP script) reports 23 container CAL lines, all recorded as platform exceptions in DESIGN.md (list containers, tab bar capsule, M3 indicator, snackbar, 12/16 ramp floors).
**Leading record.** Body ≥ 1.45 only where text wraps; single-line styles keep the platform ramp (iOS Body 17/22 = 1.29, Footnote 13/18 = 1.38; M3 body-m 14/20 = 1.43, label-m 12/16 = 1.33) as the ramp defines them.
**Not verified.** Visual pass: images are unreliable here, the PNGs were checked by measurement; sidebar spacing, optical balance of the denser lists and the regenerated sonograms need a human look.
Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded; 1 waived: backdrop-blur, platform) · stack ok · signature visible ✓ (by structure) · scan: slop-scan ✓ (CAL 0) · density: regular · clickability ✓ (measured) · visual ✗ (measurement only) · agents: slop inline ux inline align —
