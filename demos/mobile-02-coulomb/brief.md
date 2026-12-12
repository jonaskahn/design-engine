# Coulomb · brief (mobile-02-coulomb)

Core: mobile app (`references/mobile-app.md`) with `platforms/ios-ipados.md`, `platforms/android-m3e.md`, `platforms/cross-platform.md`, `motion.md`. Mode: build-new, decide-everything (owner delegated every decision). Light theme in all four, by decision (daylight car-park readability).

## Brief stub
```
Brief stub — Coulomb
Subject world   charge curves and the taper above 80%, kWh meters, connector standards (CCS, Type 2, CHAdeMO), bay numbers stencilled on tarmac, orange HV cable sheath, receipts, dashboard state-of-charge gauges
Job             tell a driver standing at a DC charger, in one glance, whether this session is on track, and let them stop, extend or find the next charger
Tasks           1 see whether the session is on track · 2 stop or extend (limit, leave-by) · 3 find the next charger  [request]
Posture         transient, novice to intermediate, one hand, glare  [request]
Conventions     iOS: floating tab bar (4), large title, confirmation dialog with role-ordered buttons, immediate settings · Android: navigation bar (rail on tablet), top app bar, M3 dialog with confirming action last, extended FAB for one forward action · skin slots: curve, numerals, bay chip, idle-fee zone, tint
Rejected        battery-with-bolt hero (-> ring gauge) · electric blue/teal/neon green (-> emerald eco) · gradient card + donut (-> glass card) · fee revealed at stop (-> footnote) · Inter/Roboto as brand voice (-> Space Grotesk/Geist) · KPI cards with green arrows (-> sparklines)
Readings        "the session trace" (a meter chart recorder), "the bay" (tarmac paint and stencilled numbers), "the receipt" (a till-roll of line items)
```

## Full brief (primary screen: Charging now)
- **Signature:** the live charge curve is the first viewport. Power (kW) against clock time on real axes, solid trace to a "now" cursor with a chip (14:27 · 72% · 106 kW), the 80% knee annotated ("80% · 14:31, power tapers"), a dashed projection to the 90% limit (14:38), and the idle-fee zone painted on the axis from 14:48 before it applies. One simulation (`chart.mjs`, 77 kWh vehicle, 150 kW unit) produces every number on screen: 72% now, 41.7 kWh, £25.45 at £0.61/kWh, times to 80% and 90%.
- **Silhouette (phone):** title and place line + status chips (On track, BAY 14, CCS, 150 kW) / big 72% beside two times-to-reach / chart card / two number tiles (energy, cost + tariff) / leave-by row with toggle + plain idle-fee rule / Stop (destructive tonal) + one forward action / tab or navigation bar. Tablet: nav, map with chargers list, session as the pane.
- **Boldness:** spent once, on the curve and the condensed tabular numerals beside it. Everything else is quiet tonal surface.
- **Self-test ("would I produce this for any similar product?"):** a generic EV app leads with a battery graphic and a ring. This one leads with a to-scale power-over-time trace carrying its own fee zone; it needs the taper and the idle-fee rule to make sense. Passes.

## Directions considered (on paper) and pick
1. **The session trace** (chart recorder): chart is the hero, condensed numerals, HV orange trace. Palette from cable sheath and tarmac. 
2. **The bay**: tarmac-grey field, painted yellow stencil as the main graphic, big bay number as hero. Strong, but the number is not the user's task; the yellow competes with status.
3. **The receipt**: till-roll line items, mono type, cost-first. Reads as fintech, hides the taper, and keeps "on track" secondary.

Pick: **1, with the bay paint borrowed as the idle-fee zone and the stencil used only on the bay chip.** It makes task 1 (on track?) answerable from the first viewport and puts the fee rule on the chart rather than in a footnote. Plan check: no Hard tell; rejected defaults avoided; soft tells 0 in the viewport (blur is a platform-profile material on the Apple bars); wave test, none (no cream/terracotta, no neo-brutal); silhouette is not the stock sequence; distinctiveness = the curve + the fee zone.

## Palette sources (`palette.md` §2, built-in from the subject)
- **Accent, HV cable orange**: the orange sheath of DC high-voltage cable (the standard cable colour for HV in EVs). Deepened for text/fills `#A53E00` (6.11:1 on surface, 5.05:1 on its container); the brighter `#DE6200` only for the chart trace and now-dot (non-text, 3.4:1 on surface). Not electric blue, teal or neon green: those are the category's crowd and the next default after purple.
- **Bay paint** `#FDDB72` / `#3C2B02` (10.1:1): the yellow that outlines a bay. Used for the idle-fee zone and the bay chip.
- **Available** `#13684B` on `#CFEDDC` (5.4:1) and **Stop** `#B7191C` on `#FEDBD7` (5.15:1): signal green and red, semantic only, always with an icon and text.
- **Neutrals** tinted cool (hue 250, OKLCH): wet tarmac and concrete: canvas `#EDEFF2`, surface `#F9FAFC`, container `#E5E8EC`, ink `#13161C` (17.4:1), muted `#494D55` (7.4:1 on canvas). Built in OKLCH with `pal2.mjs` and contrast-checked numerically.

## Type roles
Numerals: **Barlow Semi Condensed** 600 with `tnum` (condensed, so 106 kW / £25.45 stay large in a narrow column). Bay label: **Saira Stencil One**, bay chip only. UI: **SF Pro** via `-apple-system` on iOS and iPadOS; **Roboto Flex** on Android and the Android tablet (font file saved beside the sources). Platform ramps: iOS 34/17/15/13/12; M3 22/16/14/12.

## Motion map (`motion.md`)
Chosen level 1 (operating, high repetition, touch), standard springs, no overshoot.
- **Charging now (both phones):** tick values in place with a numeric content transition (`.numericText()` / `AnimatedContent`), never a count-up; now-cursor advances; projection recomputes with a crossfade; reduced motion: instant swap.
- **Stop:** iOS action sheet from the bottom (system), Android M3 dialog fade-and-scale (system); after confirm, the screen crossfades to the closed-session receipt.
- **Tabs / rail:** peers, no content animation on iOS, fade through on Android.
- **iPad:** sidebar and split view are system; selecting a charger swaps the detail in place and moves the pin selection. **Android tablet:** selecting a list item morphs the item (shape morph) and updates the map pin; container transform on opening the full detail.
- **Reminder toggle, charge limit group:** instant state change with haptic; button group morphs shape on press (Android).

## UX lens notes
- Tasks reachable without a disclosure: on-track chip, SoC, times, energy, cost and tariff, leave-by, idle-fee rule, Stop and limit are all on the first screen; next-charger is the extended FAB (Android) / the Stops tab, and the map + list pane on tablets.
- No hidden fee: tariff per kWh on the cost tile, "no session fee", idle-fee rate, start time and cap in plain words, and the zone drawn on the chart. It states the avoidance time ("Leaving by 14:45 avoids it") which is a real computation from the model, not urgency.
- Stop is destructive-confirm on both phones, naming the object and the cost (41.7 kWh, £25.45), saying no idle fee starts and where the receipt goes. iOS: sheet with `Stop charging` (destructive) and separate `Keep charging` (cancel), never default-focused. Android: M3 dialog, dismissive first, confirming `Stop charging` last, verb on the button.
- Status is icon + text everywhere (On track, 4 of 6 free, 1 of 4 free, 0 of 2 free).
- Extra state shown in the set: Stop confirmation on both phones (`ios-stop.html`, `android-stop.html`; renders in `assets/demo/mobile-02-coulomb-ios-stop.png` and `-android-stop.png`). Empty, offline and error states are not drawn in this set.

## Plan-check result
Hard tells 0 · rejected defaults avoided · soft tells in first viewport 0 · wave test pass · silhouette distinct · UX plan check pass (skeleton conventional, three tasks reachable, closure shown via receipt line).

## Build Notes
- **Fonts:** Barlow Semi Condensed 500/600/700 and Saira Stencil One (fontsource via jsdelivr, OFL) and Roboto Flex variable (fontsource, OFL) saved in `assets/fonts/`. SF Pro is the macOS system face, rendered through `-apple-system` (not redistributed). Roboto Flex stands for Google's system face on the Android renders.
- **Icons:** Lucide (ISC) on Apple targets, Material Symbols Rounded (Apache-2.0) on Android, as inline `<symbol>` sprites generated by `chart.mjs` from `assets/icons/`. SF Symbols are not used.
- **Imitation:** Liquid Glass (tab bar, sidebar, nav buttons, action sheet) is CSS imitation on Apple targets only, the functional layer, never on content; a real build uses system bars and gets the iOS 27 transparency slider and Reduce Transparency for free. The M3 Expressive shapes (connected button group, extended FAB, pill indicators) are drawn in CSS; a real build uses Compose Material3 1.5.0.
- **Imitated vs real data:** all sample data is fictional (Halden Road Hub, Millbrook Services, "Kestrel 77" vehicle, £ tariffs), derived from the single simulation in `chart.mjs`.
- **Tooling:** screens regenerate with `node demos/mobile-02-coulomb/chart.mjs` (curve, map and icon sprites are written into the HTML between marker comments).
- **The visual pass was NOT performed.** No one in this session could view images. Verification was by measurement in headless Chrome (CDP): no text overflow or clipping outside the screen, no text overlap inside the chart, every chart element inside its SVG box, every touch target at or above 44 pt (iOS) / 48 dp (Android) on the interactive controls checked, numerals do not overflow their boxes, plus a numeric contrast table for every colour pair in use. The numerals use deliberately tight fixed line boxes (reported as scrollHeight > clientHeight; the glyphs are not clipped because overflow is visible). The blurred-silhouette, grayscale and five-second tests were not run on images; they were reasoned from the DOM structure only. A human should look at the four PNGs before use.
- **Not verified:** Dynamic Type / font scale 200%, Reduce Transparency and Increase Contrast states, dark theme (not shipped), VoiceOver / TalkBack, real device glare. Recommend a three-user think-aloud at a real charger on "is this on track" and "stop".
- **Review passes were inline**, one rubric at a time, without subagents.

## Review passes (inline)
- **Anti-slop:** no Hard tell (scanner and read-through); no gradient anywhere; no emoji; no invented proof; no stock icons (plug, ev-charger, route, receipt used as objects); blur only on Apple functional layer and recorded in the ledger. Stack count in first viewport: 0. One thing to watch: the orange tint plus the cool grey could read "tool app"; the curve and bay chip carry the character. P3.
- **UX lens:** five-second answer (from structure): "a live EV charge on track at 72%, ready by 14:38, £25.45 so far". Primary path self-evident; Stop destructive-styled but not the biggest element; one primary forward action per phone (iOS: "Raise limit to 100%" is secondary tonal and Stop is tonal destructive, so no filled primary; Android: extended FAB). Toggle row and its rule share a card; the toggle's label states the reminder time. Open P2: Android phone shows both a charge-limit button group and an extended FAB, which is a dense bottom area; accepted for posture because the limit is the "extend" task.
- **Context alignment:** not applicable (new design).

Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded; 8 backdrop-blur and one off-scale-spacing exception recorded in the ledger with reasons) · stack ok · signature visible ✓ (by DOM and measurement; not by eye) · five-second: "live EV charge on track, 72%, ready at 14:38, £25.45 so far" (reasoned, not viewed) · trunk ✓ · clickability ✓ (by DOM: targets are buttons/links) · scan: slop-scan ✓ · visual ✗ not performed · agents: slop inline ux inline align —
