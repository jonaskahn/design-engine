# Ledgerhand · web AI chat · brief (revision 2: full redesign)

Mode: build-new (redesign, owner asked for a genuinely different design, not a restyle) · core: AI chat (`ai-chat.md`; archetype 1 "chat + artifact pane", worksheet as the artifact) · platform: web (`web.md`). Decide-everything mode; every decision is `[brief]` or `[default]`. Density: regular.

## Brief stub
- Subject world: the columnar analysis pad (pale green ruled sheets), tick marks in the checking pencil, the red ringed query, folio references, foot and cross-foot marks, the highlighter, the rubber "RECONCILED" stamp, the ledger and the bank statement as bound pages.
- Job: tell a bookkeeper why a bank reconciliation is off, and let them verify each claim on the actual ledger and statement rows before acting.
- Tasks (by frequency): 1) ask why a balance or reconciliation differs, 2) check a cited figure against its ledger or bank line, 3) follow up, queue a next question or act on the result.
- Posture: sovereign, expert. Density regular (inside the posture's range).
- Conventions kept: persistent client switcher and question list (as sheet tabs), composer at the bottom of the conversation with Enter to send/queue and a visible Stop while an answer streams, Cmd/Ctrl+K jump (shown on the control), inline citations that are real links, underlined link actions, buttons that look like buttons.
- Rejected, with the next default each slides to: dark graphite plus light-blue accent (-> navy/blue-on-dark) · left history rail plus single chat column (-> ChatGPT clone) · Atkinson Hyperlegible and the reflex free-font set (-> Geist/Space Grotesk) · cream paper with terracotta (-> wave 2) · sources side panel of cards (-> favicon cards) · sparkle or gradient avatar (-> monogram circle) · suggestion chips (-> pill row) · invented user avatars (none drawn at all).
- Readings (one per bundle), run fresh this round:
  1. **Light worksheet-first**: worksheet is the canvas, conversation a narrow side thread.
  2. **Question and open ledger**: two columns, cited ledger pages open beside the answer.
  3. **Audit trail**: tick marks, cross-references, trial-balance columns, foot and cross-foot.

## Direction bundles and pick
1. Light worksheet-first. Lesson: Notion/Linear-calm with the artifact primary. Palette: analysis-pad green neutrals. Type: Public Sans + Red Hat Mono. Shape 4/8, full boxes. Icons: Lucide. Plan check: skeleton conventional (top bar, tabs, thread, canvas), no hard tells; weak alone, because a bare worksheet has no distinguishing object.
2. Question and open ledger. Lesson: Perplexity search-answer with sources opened inline. Rejected as a standalone: the answer-beside-sources layout is the stock "answer + sources" silhouette; the thing opened beside it is only distinctive if it looks like the real ledger page.
3. Audit trail worksheet language. Strongest signature (two tick columns, ringed query, F/CF marks, running difference walking to 0.00) but alone it is a document, not an assistant surface.

**Pick: a merge led by 3, with 1's layout and 2's open pages**, recorded as "Audit trail on the analysis pad". The plan check passes because each bundle supplies what the others lack: 1 the primary-surface hierarchy (the worksheet is the largest, brightest object), 3 the signature, 2 the verifiability (the actual ledger and bank page rows open, with the cited folio's rows highlighted). Rejected only as pure forms, not as ideas; a pure 1 or 2 fails the swap test.

Why this is not the previous design: light paper instead of dark graphite; green instead of blue; Public Sans and Red Hat Mono instead of Atkinson; top bar plus sheet tabs instead of a left rail; the worksheet fills the right two thirds and the conversation is a 368 px thread; sources are the real pages, not a card panel.

## Palette sources (`palette.md`, built-in, from the subject world)
Pale green analysis-pad paper (`#f7faf4` sheet, `#e8efe4` pad, `#d3dfcf` desk, `#dde8d9` column heads, rules `#b4c6b0`), ink `#15251b`, checking-pencil green `#1d5c39` (the one action colour: ticks, folios, links, primary button), query-pencil red `#a3271b` (unresolved only: ring, "Unmatched", "Cannot answer", stamp), highlighter `#f4e68a` (the open folio's rows only). Neutrals tinted toward the paper's green, not warm cream; no terracotta, no blue-on-dark, no pure black or white. Computed contrast: ink/paper 15.2, muted/paper 6.8, muted/desk 5.2, green/paper 7.6, red/paper 7.0, red/red-tint 5.8, ink/highlight 12.6; control borders 3.6.

## Type roles
- UI and prose: Public Sans (variable). It carries `tnum` and lining numerals (verified in the font file: `tnum`, `pnum`, `zero.tf` glyphs), so every money cell sets `font-variant-numeric: tabular-nums lining-nums` and columns align to the digit; money is right-aligned with negatives in parentheses.
- Folios, ledger refs (J-2297, 0314-11), tick counts, counters, key hints: Red Hat Mono, so identifiers read as references, never as money.
- Sizes: 14/22 table and UI, 15/26 answer prose, 20/28 titles. Body at least 14, leading at least 1.45.

## Full brief
- Signature: the audit-trail worksheet, visible in the first viewport. Ledger and Bank tick columns, a red ring where nothing was found, folio chips `f.1..f.4`, `F` and `CF` marks on the totals, a running difference that walks from 412.80 to 0.00, and the ledger page and bank page the answer cites open beside it with f.3's rows highlighted.
- Silhouette: top bar (brand, client, jump, firm, settings) · sheet tabs (one per question, stamped Reconciled / Not reconciled) · left 368 px thread (finished answer with folio chips, "Cannot answer from these books" note, a second question streaming with a caret, composer with Stop, Queue and its limits) · right canvas (worksheet, then two ledger pages with a cross-reference line).
- Boldness: spent on the worksheet's pencil marks and the open ledger pages; chrome is quiet paper tones.
- Self-test: swap in another product name and the tick columns, F/CF marks and folio-linked ledger pages do not fit; no generic assistant has them.

## Arithmetic (all internally consistent)
- Ledger 24,731.45 less statement 24,318.65 = 412.80.
- Dr 1,284.40 + 38.20 = 1,322.60 (footed F); Cr 640.00 + 269.80 = 909.80 (footed F); 1,322.60 less 909.80 = 412.80 (cross-footed CF), so the running difference reaches 0.00 after 412.80 - 1,284.40 = -871.60 (shown in parentheses), + 640.00 = -231.60, + 269.80 = 38.20, - 38.20 = 0.00.
- The answer's "$374.60 explained" is 412.80 less the unverified 38.20.
- Ledger page: 20,459.85 + 38.20 = 20,498.05; - 269.80 = 20,228.25; + 3,412.60 = 23,640.85; - 269.80 = 23,371.05. Bank page: 20,459.85 - 269.80 = 20,190.05; + 3,412.60 = 23,602.65. Cross-reference: 23,371.05 less 23,602.65 = (231.60) = 38.20 less 269.80.
- Shown sources are real to the sample data: J-2263 (till float 38.20, 12 Mar), J-2291 and J-2297 (Halloran invoice 20318, 14 and 19 Mar), bank line 0314-11 (EFT Halloran 269.80), cheque 4417, card batch banked 1 Apr, all of which exist in the sample ledger.

## Plan check
Hard tells: none. Soft: none (light paper is the subject, not a wave trait; green is the checking pencil, not a reflex accent). Wave test: no cream/serif, no neo-brutal, no dark neon. Silhouette: skeleton conventional, content is not. UX plan check: top tasks reachable without disclosure, trunk present (brand, client, tabs), states present: finished answer with citations, cannot-answer, streaming with Stop, composer with limits, selected folio. Missing from the render and noted: network error, unsupported attachment, context limit. Passed.

## Motion map
Single screen. 120 ms colour change on hover; folio click moves the selection (instant). Streaming is text appended at a caret, rendered statically; nothing animates at rest; reduced motion removes transitions.

## Revision 2 (what changed and why, measured)
Owner asked for a different design, not a restyle. Dark warm charcoal to light green analysis pad; accent #8cc4f4 to checking-pencil #1d5c39; Atkinson to Public Sans + Red Hat Mono; left rail + chat column to tabs + side thread + worksheet canvas; Sources panel to the real ledger and bank pages; stop control moved next to the composer; no avatar. Obsolete Atkinson fonts and 16 unused Lucide icon files deleted; rewrote brief and DESIGN.md.

Measured (CDP script `measure-cdp.mjs`, run at 1440×900, 1024×900, 390×844):
- Before: body 14/20 (1.43), leading below 1.45, group gaps not measured, targets 24-36 px, Sources panel hidden below 1100.
- After at 1440: 0 text under 14 px, 0 running-text lines under 1.45 leading (body 22/14 = 1.57, answer 26/15 = 1.73), 0 contrast fails (all text at least 4.5:1 against computed backgrounds), 0 clipped text, 0 page overflow, thread 368 / canvas 1072, in-group gap 16 vs between-group 32 (2.0x, scanner floor 1.5), sheet to pages 24, composer 320×208 with 44 px Send/Queue and Stop, 56 px textarea, 44 px table rows (36 on ledger pages), chips 44×28 visible with a 44 wide hit area, links and buttons at least 44 high. Both scroll regions fit without scrolling at 900.
- 1024: no page overflow; thread 344 / canvas 680; ledger pages stack under the worksheet and the canvas scrolls (1898 tall); worksheet fits without horizontal scroll (646/646). Thread scrolls internally (590 in 546), nothing cut.
- 390: single column, page scrollW 390 (no horizontal overflow); the worksheet (760 wide) and the ledger pages (480) scroll horizontally inside their own focusable regions; jump collapses to an icon, client sub-label hidden. Thread, composer at 358 wide, all targets as above.
- Scanner (with DESIGN.md): floor 0 · hard 0 · soft 0 · calibrating 0.

## Build Notes
- Fonts: Public Sans variable and Red Hat Mono variable woff2 (fontsource via jsdelivr, OFL) in `assets/`. Icons: Lucide (ISC), 8 files in `assets/icons/`, inlined as an SVG sprite; ticks, ring and the wordmark glyph are hand-drawn paths.
- Imitation: everything is fictional (Fenwick Bakehouse, Halloran Flour Mills, Pellam & Quay Bookkeeping). No avatars of any kind.
- Money formatting: negatives in parentheses via pseudo-elements so digits stay aligned; footing marks sit in a reserved gutter in the same cell.
- Checked by measurement only: this environment's image viewer returned no pixels for the PNG, so layout, overflow, clipping, overlap (marker gutters 7-16 px clear of numerals), contrast, targets, padding and leading were verified by DOM measurement and the scanner. The five-second, swap, silhouette (blurred), grayscale and clickability tests were reasoned from structure, not run on images (grayscale: every state has a mark or word, so it should hold). A human visual pass is still owed. No screen reader or keyboard run. Not shown: network error, unsupported attachment, context-limit and rate-limit states.
- Review passes (anti-slop, UX lens) done inline, not by subagents.
- Trend check: not refreshed (no web research this round); trend snapshot 2026-12-12 from `trends.md` used as is.

## Slop gate
Slop gate: floor 0 · hard 0 · soft 0 (0 unrecorded) · stack ok · signature visible ✓ · five-second: "an assistant for bookkeepers that answers with a ticked reconciliation worksheet beside the ledger pages it cites" (reasoned, not viewed) · trunk ✓ · clickability ✓ (by structure) · scan: slop-scan ✓ · visual ✗ (not viewed) · agents: slop inline ux inline align —
