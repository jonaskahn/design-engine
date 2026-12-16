# UX rules

Contents: Layers · Principles · Rulings · Rules · Platform conventions

Anti-slop makes design specific; these rules make it usable: obvious at a glance, easy to scan, forgiving.

Order of needs: functional, reliable, usable, then pleasurable. A screen with personality that fails P1–P11 has failed.

Tiers and ◐ calibrating rules: `core/rules.md` → Tiers.

## Layers

| layer | covers | rule |
|---|---|---|
| **Skeleton** | navigation model, back and up, standard flows (search, auth, checkout, settings, forms, delete), control behavior, dialogs, state handling, platform idioms | **Conventional.** Follow profile and product's existing patterns. |
| **Composition** | section order, hero composition, grid rhythm, block arrangement on content and marketing surfaces | **Subject-driven.** Silhouette test and Next defaults apply. |
| **Skin** | type, color, imagery, illustration, voice, real content, motion character | **Specific.** Direction pick, signature and ledger live here. |

Convention vs cliché: `craft/anti-slop.md` → Convention or cliché.

## Principles

A rule ID after principle is its test.

- **P1 Self-evidence:** first-time user says what screen is and what to do next (UX-H1, UX-H2).
- **P2 Conventional skeleton:** standard tasks work standard way for this platform and product (UX-H12).
- **P3 Hierarchy and grouping:** blurred or squinted, importance still reads; one action dominates (UX-S1, UX-S2).
- **P4 Scannability:** headings, emphasized keywords and first words alone make sense (UX-S3).
- **P5 Obvious clickability:** UX-H3.
- **P6 Mindless choices:** each primary-path step is unambiguous; effort per click beats click count (UX-H2).
- **P7 Recognition over recall:** what user needs to act is visible where they act.
- **P8 Feedback and status:** visible response under 0.1 s, pending state by 1 s, progress and cancel past 10 s (UX-H6).
- **P9 Closure:** every flow ends in designed completion state (UX-S10).
- **P10 Error prevention:** constraints, tolerant input, defaults make slips hard; costly mistakes are confirmed (UX-S9, UX-H7).
- **P11 Forgiveness:** undo or cancel, work never lost, every error says what happened and how to fix it (UX-H5, UX-H7, UX-H8).
- **P12 Bounded disclosure:** frequent options visible, advanced ones one named step away, never over two levels (UX-S8).
- **P13 Plain, front-loaded words:** UX-S4, UX-S5.
- **P14 Motor efficiency:** platform target floor (UX-F1), frequent actions close, keyboard paths on desktop.
- **P15 Density fits posture:** UX-S11.
- **P16 Readable type and grid:** comfortable measure, one type and spacing scale, aligned to grid (UX-S6, UX-S7).
- **P17 Emotion after usability:** personality only once P1–P11 pass, never at their cost.
- **P18 Honest persuasion:** users would still act this way if they knew all designer knows (UX-F3, UX-H9).

## Rulings

- **Consistency vs clarity.** Keep platform and internal consistency. Break it only when review finding or user test shows convention confuses; record break as exception with evidence.
- **Menu length.** Never cap menus or sidebars at 7 items. Exception: tab bar or bottom bar holds platform's destination count (`craft/components.md` → Per component). Visible menus are recognition: check grouping and labels instead. Limit only what user must remember.
- **Choice count** matters for unfamiliar choices, not known navigation. It never justifies hiding frequent options.
- **Disclosure.** Primary comes from task frequency (the brief's Tasks line). Two levels at most. The control's label has scent: "Advanced shipping options", not "More".
- **Polish hides flaws.** The UX lens also reviews grayscale and blurred render.
- **Labels.** Displayed data may drop labels. Form inputs always keep persistent visible labels (`craft/forms.md`).
- **Disabled-until-valid submit** is Soft: allowed only when missing requirement is stated next to button.
- **Habit loops** are not deceptive in themselves: Soft, with Manipulation Matrix note (`UX-S12`). Deceptions are Floor or Hard (`UX-F3`, `UX-H9`).
- **Response times.** 0.1 s / 1 s / 10 s are thresholds. "Under 400 ms" is goal, never pass line.
- **Rule vs task.** When rule and top tasks disagree, report finding with options, one **Recommended**. Never pick silently.

## Rules

Detect: S = `scripts/slop-scan.mjs` · V = screenshot test (`quality/gate.md` → Look) · A = review agent (`quality/review/page.md`). An agent's Hard finding counts only with evidence.

### Floor

| ID | rule | detect | scanner id |
|---|---|---|---|
| UX-F1 | **Target size.** Web: 24 × 24 CSS px under fine pointer, 44 × 44 CSS px under coarse pointer, on every OS (`TARGET.coarse`). iOS, iPadOS, visionOS touch: 44 × 44 pt. Android: 48 × 48 dp. Pointer platforms (macOS, Windows, Linux desktops, Qt): minimum in `platforms/<os>.md` (macOS: `platforms/macos.md` → Default rules, rule 20). Spacing meeting WCAG 2.5.8's offset rule counts for 24 px web size. Exempt: link inside running text (WCAG 2.5.8 Inline). | S (partial) + V | `small-target`, ◐ `rendered-target` |
| UX-F2 | **Color is never only carrier** of state or meaning: errors, required fields, status, chart series, links in text. Every state survives grayscale capture. | S (partial) + V | `color-only-state` |
| UX-F3 | **No false persuasion.** No fake or reset-on-reload countdowns. No scarcity, stock or activity claims without real data source. No costs revealed only at last step. No pre-checked marketing or consent boxes. No ads disguised as content. A real deadline or live stock count is fine with its source recorded. | S (partial) + A | `fake-urgency`, `preticked-consent` |
| UX-F4 | **Every control has accessible name.** Icon-only buttons, links and toggles carry programmatic name. Tooltips: `craft/icons.md` → Icon-only. | S (partial) + V | `icon-no-name` |

### Hard

| ID | rule | detect |
|---|---|---|
| UX-H1 | **Trunk test.** On non-home screen stranger can name: product, this screen, major sections, local options, place in hierarchy, and search when in scope. Mobile: title, back or up path, primary navigation. Single landing page: product, sections, current place, primary action. | V + A |
| UX-H2 | **Self-evident primary path.** Rate each step: self-evident, needs moment, needs explanation. Any "needs explanation" fails. Over two "needs a moment" is P2 finding. | A |
| UX-H3 | **Unambiguous clickability.** Every interactive element has signifier without hover (shape, fill, underline, chevron, container). No static element looks interactive. | V + A (S: `div-button`) |
| UX-H4 | **Persistent visible input labels.** No placeholder as label. Programmatic and visible label. Required or optional marked on label in text. | S |
| UX-H5 | **Errors say what and how.** Next to field or region, plain words, how to fix, never color alone, input kept. "Invalid input" with no next step fails. | S (`generic-error`) + A |
| UX-H6 | **Feedback within limits.** Pressed or selected under 0.1 s. Pending state when response can take over 1 s. Progress and cancel past 10 s. Every async action has pending and failure states. | A (S partial) |
| UX-H7 | **Destructive actions are protected.** Undo (preferred), or confirmation naming object and consequence ("Delete 3 invoices?"). The destructive button is never default-focused and uses platform's destructive style. Exception: when person chose destructive action and platform's own confirm makes it default (macOS Empty Trash), confirming button keeps default role without destructive style (`platforms/macos.md` → Default rules, rule 15). | A |
| UX-H8 | **Never lose work.** Long forms and editors keep draft or warn before leaving. An error never clears valid fields. Back mid-flow keeps input. | A |
| UX-H9 | **No manipulative patterns.** No confirmshaming. Cancellation no harder than sign-up. No trick wording or double negatives on choices. No nag that can't be dismissed for good. | S (`confirmshaming`) + A |
| UX-H12 | **Novelty budget.** No unconventional skeleton for standard task unless user picked it. The skill may offer one with its cost, never introduce one. A picked departure still passes UX-H1 and UX-H3. | A |
| UX-H13 | **Navigation keeps its labels** where platform expects them: iOS tab bars, Android navigation bars, mobile-web bottom navigation always show labels. An icon-only rail on desktop or web only when it expands to labeled state, every item has tooltip, and posture is sovereign. | S (partial) + V + A |

### Soft

| ID | rule | detect | scanner id |
|---|---|---|---|
| UX-S1 | **One primary action per view** (or independent region), with primary, secondary, tertiary hierarchy. Destructive is not automatically big and red. | S + V | `multiple-primary` |
| UX-S2 | **Hierarchy survives blur and grayscale.** Screen title, primary content and primary action stay top three focal points. | V | — |
| UX-S3 | **Scannable content.** At most three heading levels below page title. Headings are front-loaded statements, questions or verb phrases. ◐ No running text past the `MEASURE` block limit without subheading, list or emphasized phrase. | S | `heading-depth`, ◐ `wall-of-text` |
| UX-S4 | **Key word first, outcome-named actions, meaningful links.** Verb + object buttons. Links make sense out of context. | S | `generic-cta`, `vague-link` |
| UX-S5 | ◐ **No happy talk or instructions** on primary path. Needed instructions mean UX-H2 failed. | S + A | ◐ `happy-talk` |
| UX-S6 | **Spacing encodes grouping.** Space between groups exceeds space within. All spacing from token scale. | S + A | `off-scale-spacing`, ◐ `group-gap` |
| UX-S7 | ◐ **Readable measure and size.** Running text keeps readable measure, and size and leading fit for density level. Text scaling is floor (`core/rules.md` → Floors). No light weights for body on tinted or translucent surfaces. | S | ◐ `measure`, ◐ `small-text`, ◐ `tight-leading` |
| UX-S8 | ◐ **Disclosure bounded.** None of top three tasks needs disclosure. Depth at most 2. The control named with scent. | A | — |
| UX-S9 | **Forms ask less and forgive more** (`craft/forms.md`): only fields tasks justify; right input types, `autocomplete`, `inputmode`; tolerant formats; inline validation only for high-error fields, after blur. | S | `input-type-missing`, `keystroke-validation` |
| UX-S10 | **State coverage.** Every data view designs empty (with next action), loading, error (with retry), partial and success. Every flow ends in closure. A missing error state on async data is Hard (UX-H6). | A | — |
| UX-S11 | ◐ **Density fits posture.** Sovereign tools may be compact with keyboard paths. Transient tools are quick in and out. Occasional and marketing surfaces may be comfortable. Web default `regular`. | A | — |
| UX-S12 | **Engagement mechanics justified.** Streaks, variable rewards, notifications, autoplay, infinite feeds: each needs Manipulation Matrix note in brief (would makers use it; does it improve users' lives) and visible way to limit it. | A | — |
| UX-S13 | ◐ **Comfortable inside** (`craft/comfort.md`; numbers: scanner `COMFORT` table). Content clear of edge on every side; text size and leading fit density level; no pure black on pure white. Labels and icons stay inside their control at every text size (`components.md` → Fit). | S + V | ◐ `tight-padding`, ◐ `small-text`, ◐ `tight-leading`, ◐ `pure-black-white`, ◐ `nowrap-no-overflow`, ◐ `content-overflow` |

## Platform conventions

Wayfinding, dialog button order, destructive styles, undo, settings apply model, shortcuts and feedback: each OS file and web profile under `UX conventions`. Use platform's own dialog and button-box components; they order buttons correctly. Hand-ordering them is idiom leakage (`craft/anti-slop.md` → Hard tells, `platform-icon-leak`, `platforms/multi-target.md` → Native by default).
