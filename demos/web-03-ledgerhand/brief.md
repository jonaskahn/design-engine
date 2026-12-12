# Ledgerhand · web AI chat · brief

Mode: build-new · core: AI chat (`ai-chat.md`, layout archetype 4 "search-answer page" adapted: cited answer plus sources list, inside a history-rail shell) · platform: web (`web.md`). Interview skipped (decide-everything mode); every decision below is `[brief]` or `[default]`.

## Brief stub
- Subject world: reconciliation worksheets, green-bar ledger paper, tick marks and pencilled check-marks, ringed queries, folio references, Dr/Cr journal columns, the red and blue pencil, the "RECONCILED" stamp.
- Job: tell a bookkeeper why a bank reconciliation is off, and let them verify each claim against the exact source rows before acting.
- Tasks (ranked by frequency): 1) ask why a balance or reconciliation differs, 2) check a cited figure against its ledger or bank line, 3) follow up or act on the proposed next steps (switch client, attach a statement, refine scope).
- Posture: sovereign, expert (core settles it). Compact to comfortable, keyboard paths.
- Conventions kept: persistent history rail with client switcher, conversation centre with composer docked at the bottom, Enter sends and Shift+Enter newline (hint shown), Cmd/Ctrl+K jump (shown on the rail control), stop and regenerate beside the answer, sources panel beside it, links underlined, buttons look like buttons.
- Rejected, with next default each slides to: sparkle or gradient avatar (-> a monogram circle) · neon-on-black or purple/teal/emerald accent (-> acid green or vermilion on near-black) · generic suggestion chips (-> "Summarise / Explain" pill row) · markdown table in a bubble (-> zebra "data table" card) · numbered superscript footnotes with favicon cards (-> pill citations) · Inter and the free-font reflex set (-> Geist / Space Grotesk) · left-stripe highlight for cited rows (-> top stripe).
- Readings (one per bundle):
  1. The reconciliation worksheet: the answer is a ruled worksheet, tick column, Dr/Cr, folio refs.
  2. The ledger book: green-bar paper, cream page, red margin rule, serif figures.
  3. The audit trail: a dense evidence-log layout, timeline of source lines as the main object.

## Direction bundles and pick
1. **The reconciliation worksheet** (picked). Lesson: Linear/Notion-level restraint for density, but the content object is a worksheet. Palette: graphite ramp hue 70, blue-pencil accent hue 245, red-pencil status hue 22, dark default. Type: Atkinson Hyperlegible Next + Mono (figures that cannot be misread; large x-height; no reflex face). Shape: 4/6/8 radius, tonal steps, 32 px rows. Signature: tick-mark column and folio tags inside the message.
2. The ledger book. Green-bar cream paper, red margin line, serif. Rejected: slides into wave 2 (cream paper, terracotta/red accent, serif) and breaks the owner's dark-default request; the margin rule is a one-sided border.
3. The audit trail. Evidence log as the main pane, chat secondary. Rejected: violates the AI-chat core (conversation must be primary) and the owner's layout (centre conversation, right sources).

Why 1: the only reading that puts the subject's own artifact (the reconciliation worksheet) inside the message, visible in the first viewport, while keeping the skeleton conventional. Distinctive choices: the folio reference system (sentence, row and source panel share `f.N`) and the pencilled tick column.

Palette sources (`palette.md`, built-in, from the subject world): graphite = pencil lead; blue = the checking pencil used for ticks and cross-references; red = the query pencil, kept for unresolved items only. Dark theme has its own ramp (lighter step = more elevated). Contrast computed from rendered colours: all text at least 5.6:1, UI borders at least 3:1 (`border-strong` 4.6:1 on canvas).

Type roles: UI and prose Atkinson Hyperlegible Next 14 to 17 px; answer prose 15/23; figures, folios, ids, dates, shortcuts in Atkinson Hyperlegible Mono with `tnum` and slashed zero. Assistant is a wordmark glyph (folio corner plus tick) next to the name, not an avatar.

## Full brief
- Signature: the answer is a worksheet. A pencilled tick column (one ringed query), Dr/Cr tabular figures and a running difference to zero, with boxed folio references that tie sentence, row and source panel together.
- Silhouette: left rail (brand, client switcher, new/jump, history grouped by client) · centre: title bar with scope line and two actions, user question, answer (lead sentence with folios, worksheet card, red-tinted "not matched" note, next actions list, icon toolbar) · composer (file chip, scope control, half-typed follow-up, key hint, Send) · right Sources panel grouped by folio with ref id, date, amount, Open in ledger.
- Boldness: the tick column and the folio references; everything else is quiet graphite.
- Self-test: swapping in a different product name breaks it; no other assistant has a tick column, Dr/Cr and f.N folios.

## Plan check
Hard tells: none. Soft tells: none counted (dark theme is the owner's default and chosen for long days; zebra rows are ledger bands). Wave test: no wave traits (no cream/serif, no neo-brutal). Silhouette: three-column app skeleton is conventional; the message content is not. UX plan check: top tasks reachable without disclosure; states present: answer finished, hover tooltip, focused footnote, disabled stop (nothing running), unmatched item with reason, attached file chip. Passed.

## Motion map
Single screen: state changes only (120 ms colour on hover/selection); folio hover or focus highlights its sources instantly; nothing animates at rest; reduced motion removes the transitions. Streaming would use token-by-token text with Stop enabled (not shown, Stop is rendered disabled).

## Build Notes
- Fonts: Atkinson Hyperlegible Next and Mono variable woff2 (fontsource via jsdelivr, OFL) in `assets/`. Icons: Lucide (ISC) inlined as an SVG sprite; ticks, ring and the wordmark glyph are hand-drawn paths.
- Imitation: none of the screen is a real product; all clients, people and amounts are fictional (Fenwick Bakehouse, Hale Dental Practice, Tern Row Cycles, Halloran Flour Mills, Pellam & Quay Bookkeeping). The arithmetic checks: 24,731.45 - 24,318.65 = 412.80; 1,284.40 - 640.00 - 269.80 + 38.20 = 412.80; running difference column reaches 0.00.
- Folio focus state is rendered via `data-focus="3"` in CSS and the hover/focus script is optional enhancement; the render needs no JS.
- Not verified here: I could not view the PNG in this session (the image viewer returned no content). Layout was verified by DOM measurement in headless Chrome at 1440x900 (no overflow or truncation, first message clear of the header, sources fit, all text at least 14 px and at least 4.5:1 computed, targets at least 24 px except inline footnotes inside running sentences). The blurred, grayscale, five-second, swap and silhouette tests were reasoned from structure, not run on images; a human visual pass is still owed. No screen reader or keyboard run.
- Review passes (anti-slop, UX lens) done inline, not by subagents. Responsive: below 1100 px the Sources panel hides (not rendered).
- Recommend a three-user think-aloud on the primary task before shipping to real people.

## Slop gate
Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded) · stack ok · signature visible ✓ · five-second: "an assistant for bookkeepers answering with a reconciliation worksheet and cited source rows" (reasoned, not viewed) · trunk ✓ · clickability ✓ (by structure) · scan: slop-scan ✓ · visual ✗ (not viewed) · agents: slop inline ux inline align —
