# Proofsheet: design brief

Desktop app, macOS 27 and Windows 11 (WinUI 3). Core: `desktop-app.md`; profiles: `macos.md`, `windows-winui.md`, `cross-platform.md`. Decided without interview (decide-everything mode); every pick below is the recommended option.

## Brief stub

```text
Brief stub: Proofsheet
Subject world   Proofing table: contact sheets, grease-pencil (chinagraph) circles on keepers and crosses on rejects, light-table loupes, slide mounts, film-edge rebate with frame numbers and edge codes, a grey card.
Job             After a shoot, get from 400 frames to the selects in one sitting, without the mouse.
Tasks           1. Rate and flag frames from the keyboard (1-5, P, X, arrows). 2. Compare near-duplicates in a burst and keep one (C, [ and ]). 3. Export the selects.
Posture         sovereign · expert (decided; brief)
Conventions     macOS: source-list sidebar + content + inspector, unified toolbar, full menu bar with shortcuts, inspector applies instantly. Windows: NavigationView-style pane, CommandBar, flyout with accelerators, InfoBar + Undo, caption buttons. Skin slots: rebate strips, pencil marks, neutral ramp.
Rejected        Blue-accent photo-app dark UI with a rounded-card thumbnail grid (next: teal/purple selection ring). Neon green/red badges (next: coloured dots). Five-dot star rows (next: hearts). Glass toolbar over photos (next: blurred sidebar). Inter/Geist (next: Space Grotesk). Stock photos or invented people.
Readings        (1) The proofing table: contact sheet with rebate and pencil marks. (2) The loupe station: one big frame under a 100% inspection lens. (3) The grey card: a pure instrument panel, numbers only.
```

## Direction bundles and pick

| bundle | reading | signature | palette | type | risk |
|---|---|---|---|---|---|
| A. The proofing table (picked) | contact sheet | every frame sits on a film-rebate strip with number, rating, flag; pencil circle and cross drawn over the frame | neutral grey ramp, chinagraph yellow (picks, primary action) and red (rejects) | system face; condensed numeric face for frame numbers | pencil marks must stay legible and never decorative |
| B. The loupe station | large single frame | a big circular loupe is the hero | neutral ramp, white accent | system face | reads as a generic viewer; the contact sheet (the job) is demoted |
| C. The grey card | instrument panel | histograms and numeric readouts lead | neutral ramp, one cyan | monospace | wave-1/teal slide; hides the pictures |

Picked A. It is the only bundle whose signature is the subject's own artifact and the sheet is visible in the first viewport. It passes the swap test (a competitor name on "Quay wedding / Export Selects / rebate strips" does not fit a generic viewer).

## Full brief

```text
Brief: Proofsheet · Cull + Compare
Signature       The contact sheet: each frame over a rebate strip (arrow, frame number, star + digit, Pick/Reject word); picks are a yellow pencil circle, rejects a red pencil cross, drawn over the frame and backed by an icon + word in the strip.
Silhouette      menu bar / title bar · shoots list (left) | toolbar over sheet over compare stage (centre) | inspector (right) · keyboard hint bar.
                Sheet 7 columns x 3 rows, one burst expanded on a tonal tray, one collapsed stack with count.
                Compare stage: two big frames A and B each with a 100% loupe, Keep A / Keep B.
Boldness        Spent on the sheet and its pencil marks (rebate strips, marks). Everything else is quiet neutral chrome so the photographs carry all colour.
```

Self-test ("would I produce this for any similar product?"): a generic photo-culling grid would have rounded thumbnails, an overlay badge, a blue ring. This has square prints, rebate data strips, hand-jittered pencil marks and a burst tray; the strip's frame numbers and the compare letters make it specific. Passes.

## Plan check

1. Hard tells: none planned (no one-sided strokes, glass limited to macOS system chrome, no emoji, no invented proof). 2. Origins tagged: platform (chrome, controls, dialog order), brief (signature, palette), catalog default (none kept). 3. Soft tells counted: 0 (cream/terracotta values appear only inside generated photographs, recorded as an exception). 4. Wave test: no wave-1/2/3 traits (no gradients, no cream UI, no hard offset shadows). 5. Silhouette: sheet-over-stage with an inspector, content regions are subject-driven; skeleton is conventional. 6. Distinctiveness: the signature plus the burst tray with A/B badges. 7. UX plan: top three tasks reachable without a disclosure (rate, flag, compare, export are all visible); error/destructive: Undo InfoBar on Windows, Edit > Undo on macOS; states shown: selection, burst, compare, soft/sharp verdict, undo InfoBar, open menu / flyout.

## Palette sources

Derived from the proofing table (`palette.md` §2 built-in): the neutral ramp is the light-table surround and grey card (R = G = B, `#0e0e0e` to `#5a5a5a`), so it never casts on the frames. Yellow `#f2cd4b` is a yellow chinagraph pencil; red `#ff7261` is the red reject cross. Red appears only on rejects, yellow only on picks and the Export Selects action. Contrast on `#151515`: text `#f0f0f0` 16.0:1, `#c2c2c2` 10.3:1, `#a0a0a0` 7.0:1, pick 11.8:1, reject 6.8:1; dark-on-yellow `#1a1500` 11.8:1. Pick vs reject text luminance ratio is only 1.7:1, so state is never carried by colour: a circle icon + "Pick" and a cross icon + "Reject" in the strip, plus the drawn mark shapes.

Type by role: system face (SF on macOS, Selawik standing in for Segoe UI Variable on Windows) for all chrome and body; Barlow Condensed (OFL) only for frame numbers, burst letters and the loupe caption, which reads as edge markings. No reflex free-font set.

## Motion map

- Cull sheet: selection outline and flag change at 83–167 ms; a Pick draws the circle in one 150 ms stroke; no motion at rest.
- Compare: A/B swap crossfades in place (no push); loupe tracks the pointer without easing; reduced motion shows marks instantly.

## Per-OS

macOS 27: menu bar strip with the Photo menu open showing the shortcut cheat, traffic lights, unified toolbar (title and counts left, Filter/Sort/zoom slider, Compare toggle, Export Selects), source-list sidebar with count columns, inspector. Windows 11: title bar with app name left and search, caption buttons, CommandBar with the overflow flyout showing accelerators, NavigationView-style pane, InfoBar with Undo, taskbar strip. Same shoot on both ("Quay wedding", 412 frames, frames 0131 to 0153, burst 0142 to 0144).

## Inline review passes (done inline, no subagent; no one could view the images)

Anti-slop: Hard 0. Stack 0. Wave test clean. Signature visible in the first viewport (sheet is the largest block). Over-correction check: no grain, no hairline stack; dividers are tonal. Swap test passes.
UX lens: five-second reading "photo-culling app, contact sheet with picks and rejects, a compare view below"; trunk: product (title bar/menu), shoot, sections (sidebar), counts present. Clickability: toolbar controls are filled/outlined, kbd chips are static. Primary-path walk (rate/flag by key, compare, export) is self-evident; Export Selects is the one filled yellow action. Failure walk: Reject shows Undo (InfoBar on Windows; Edit > Undo on macOS). Density: compact (28/32 px rows), keyboard-first with hint bar and menu cheat. Not checked: Narrator/VoiceOver.

## Measured verification (substitute for the visual pass)

The visual pass was NOT performed: nobody in this session could view images, so screenshots and derived blurred/grayscale copies were not inspected. Instead `build/measure.mjs` (headless Chrome DOM audit) was run on both pages: no clipped or overflowing text, no sibling overlaps, nothing escaping the window, no text under 4.5:1 against its resolved background, no control under 24 px, no text under 12 px; `build/geom.mjs` confirmed grid placement (7 columns, three rows, stack tray spans three columns), compare images inside their panels and the loupe inside its frame. The five-second, swap, silhouette-on-blur and grayscale tests were reasoned from the DOM and tokens, not from captures. Someone should look at the PNGs before shipping.

## Build Notes

- Fonts: Selawik (OFL, github.com/microsoft/Selawik) in place of Segoe UI Variable; Barlow Condensed 400/500/600 (OFL, fontsource); macOS uses `-apple-system`. Files in `assets/fonts/`.
- Icons: Lucide (ISC) on macOS as the SF-like stroke stand-in; Fluent UI System Icons (MIT) on Windows. Stars and grease-pencil marks are hand-drawn SVG paths.
- Photographs: all 33 frames (22 original, 11 added in Revision 2: 0154-0164) are procedural SVG generated by `build/frames.mjs` (harbour at blue hour, golden hour and dusk, lantern bokeh, window light, still life, arch, stairs, sea fog, jetty, place setting, rain window, bollard, mast), with grain, soft/sharp burst variants, 3:2, 4:5 and 16:9 crops. No faces, no stock images. `build/lib.mjs`, `build-macos.mjs`, `build-windows.mjs` write the HTML.
- Imitation: Mica and the macOS window material are flat tonal approximations; window shadows and corner radii are CSS. Traffic lights are the real colours drawn in the sidebar's top strip. Taskbar is a neutral strip, no OS logo.
- Sample data: the shoot name, camera ("Varda X2") and lens ("Linden 35 mm f/1.4") are invented; counts (412 frames, 38 picks, 71 rejects, 219 culled) are consistent across both renders. No ratings, reviews or user counts are claims.
- Unverified: visual pass (see above), VoiceOver/Narrator, high contrast and 200% text scale, Reduce Transparency, real Liquid Glass slider behaviour.
- Recorded exception: `cream-terracotta` appears only inside the generated photographs.

Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded; 1 waived) · stack ok · signature visible ✓ (by DOM, not capture) · five-second: "photo-culling contact sheet with pencil-marked picks and rejects" (reasoned) · trunk ✓ · clickability ✓ · scan: slop-scan ✓ · visual ✗ (not performed, no viewer) · agents: slop inline ux inline align —


## Revision 2: density and spacing (compact)

Scope: density and spacing only. Product, brand layer (neutral ramp, chinagraph yellow and red, rebate strips, grease-pencil marks), platform chrome and idioms are unchanged. Level recorded as `Density: compact` on DESIGN.md's Overview line; the scanner now reads compact floors (body 13, min 11, controls 4 / 8, cards 12, chips 2 / 6, leading 1.35, group ratio 1.25).

What changed and why
- Sheet: 7 columns x 3 rows of 128 px cells (21 frames) became 8 x 4 of 112 px (mac) / 116 px (Windows) cells on a 20 px rebate strip (32 frames visible, 52 percent more). 11 cheap frames were added with the existing generators (new seeds, same crops: jetty, place setting, arch, sea fog, window light, mast, bollard, stairs, still life), nothing else regenerated. The burst tray is now a 4 px mat outlined with a box-shadow so its prints stay on the column grid. The page images are CSS-sized (`aspect-ratio: 3 / 2`) instead of fixed attributes. HTML grew from 252 / 258 KB to 326 / 329 KB.
- Rows and controls: mac sidebar rows 28 to 24 px (small size), toolbar 52 to 44, status / filter / hint bars 30 to 28, inspector segmented, burst, Keep controls 28 to 24, field 24. Windows nav rows 32 to 28, CommandBar 48 to 40 (32 px buttons kept), inspector controls 32 to 28, hint 30 to 28. Nothing under 24 px; text 12 px minimum, 13 / 14 px for labels (mac 13, Windows 14).
- Information: sidebar rows 11 to 25 (mac: 8 shoots, 7 filters, collections, keywords) and 11 to 20 (Windows); session pace and percent in the progress card; inspector gained a caption field, histogram readouts (mac), a burst summary, a 6th keyword, file size and merged exposure triple (f/2.8, 1/60 s, ISO 3200 in one row); the compare meta row and stage bar are unchanged. Windows dropped the Focal length row and histogram readout to fit (focal length is in the Lens value), mac inspector facts 9 to 8 rows.
- Spacing: one explicit 4 / 8 scale in shared.css (`--sp-1` 4 ... `--sp-8` 32) used for every padding, margin and gap in shared.css, macos.css and windows.css (174 token uses, 0 raw px). Before: 12 different values (2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20) in 177 raw uses. Only 1 px hairline gaps between regions stay raw. `.sheet` padding was `12px 16px 0` (flagged); now 12 / 16 on all four sides. Badges and chips got real padding (4 / 8) with no zero sides; every kbd chip has 4 / 8.
- Group gaps (measured in the rendered page, computed styles): inspector sections 16 vs 8 under a heading (ratio 2.0); sheet rows 12 vs columns 8 (1.5); compare panels 16 vs 8 (2.0); sidebar group heads 16 vs 8 icon-to-label (2.0); toolbar groups 12 vs 1 (mac) and 25 vs 4 (Windows); hint pairs 16 vs 4. All above the compact ratio 1.25.
- Trade-off: the compare images are smaller because the sheet grew: mac shot 468 x 300 to 468 x 275, Windows 482 x 276 to 482 x 230 (3:2 image, centred on a black ground, loupe unchanged in function and now 96 px).

Scanner (compact, with `build/measures.json` from `build/audit.mjs`, a CDP script because Playwright is not installed): before this round `tight-padding` 6 tight (first: `.sheet` top 12 px at regular). Now 0 findings: floor 0 / hard 0 / soft 0 / calibrating 0, waived 1 (cream-terracotta, unchanged) plus 2 rendered waivers for one recorded exception: `tight-padding` `.stack` 4 px (burst tray mat; reason in DESIGN.md ledger). Rendered items fixed during the round: badge, stack badge, keyword chip and kbd paddings, toggle and segmented control side padding, a wrapping progress key, a wrapping Windows InfoBar, a 2 px segmented overflow, a 12 px taskbar clock (now 13 / 18). The menu and flyout are OS-drawn popups and are not measured as cards.

Measured before to after, by `build/audit.mjs` and `build/measure.mjs` on both pages: no clipped or overflowing text, no sibling overlap, no text under 4.5:1, no control under 24 px, no text under 12 px; sheet cell 128 x 107 to 112 x 95 (mac) and 116 x 97 (Windows); sheet 984 x 414 to 984 x 463 (mac), 1012 x 414 to 1012 x 472 (Windows); controls on screen 41 to 56 (mac), 42 to 52 (Windows); inspector bottom slack 65 to 14 px (mac) and 36 to 16 px (Windows), nothing scrolls or clips. Verified by DOM measurement only: no one could view the renders in this session, so layout, pencil-mark overlap and the new frames' look were not seen (frames are the same generators, `href` checks pass: every used symbol exists). Not verified: VoiceOver, Narrator, 200 percent text scale.

Renders re-made at the same names and sizes: `assets/demo/desktop-03-proofsheet-macos.png`, `-windows.png` (3200 x 2000) and thumbs `assets/demo/thumbs/desktop-03-proofsheet-macos.jpg`, `-windows.jpg` (960 x 600).

Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded; 1 waived) · calibrating 0 · stack ok · signature visible ✓ (by DOM, not capture) · density compact · spacing one 4/8 scale ✓ · trunk ✓ · clickability ✓ · scan: slop-scan ✓ (--density compact --measures) · visual ✗ (not performed, no viewer) · agents: slop inline ux inline align —
