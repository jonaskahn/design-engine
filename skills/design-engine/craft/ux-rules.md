# UX rules

Anti-slop makes a design specific. These rules make it usable: obvious at a glance, easy to scan, forgiving when things go wrong.

Order of needs: functional, reliable, usable, then pleasurable. A screen with personality that fails P1–P11 has failed.

Tiers and ◐ calibrating rules: `core/rules.md` → Tiers.

Contents: Layers · Principles · Rulings · Rules (Floor, Hard, Soft) · Platform conventions

## Layers

| layer | covers | rule |
|---|---|---|
| **Skeleton** | navigation model, back and up, standard flows (search, auth, checkout, settings, forms, delete), control behavior, dialogs, state handling, platform idioms | **Conventional.** Follow the profile and the product's existing patterns. |
| **Composition** | section order, hero composition, grid rhythm, block arrangement on content and marketing surfaces | **Subject-driven.** Silhouette test and Next defaults apply. |
| **Skin** | type, color, imagery, illustration, voice, real content, motion character | **Specific.** Direction pick, signature and ledger live here. |

Convention vs cliché: `craft/anti-slop.md` → Convention or cliché.

## Principles

| # | principle | test |
|---|---|---|
| P1 | Self-evidence | A first-time user can say what the screen is and what to do next without puzzling. |
| P2 | Conventional skeleton | Every standard task works the standard way for this platform and product. |
| P3 | Hierarchy and grouping | Blurred or squinted, importance still reads; one action dominates. |
| P4 | Scannability | The page makes sense from headings, emphasized keywords and first words alone. |
| P5 | Obvious clickability | Interactive things look interactive without hover; static things don't. |
| P6 | Mindless choices | Each step on the primary path is unambiguous. Effort per click beats click count. |
| P7 | Recognition over recall | What the user needs to act is visible where they act. |
| P8 | Feedback and status | Visible response under 0.1 s, a pending state by 1 s, progress and cancel past 10 s. |
| P9 | Closure | Every flow ends in a clear, designed completion state. |
| P10 | Error prevention | Slips are hard to make: constraints, tolerant input, defaults. Costly mistakes are confirmed. |
| P11 | Forgiveness | Undo or cancel; work never lost; every error says what happened and how to fix it. |
| P12 | Bounded disclosure | Frequent options visible, advanced ones one named step away, never more than two levels deep. |
| P13 | Plain, front-loaded words | Labels in the user's words, key word first. No happy talk, no instructions to read. |
| P14 | Motor efficiency | Targets meet the platform floor, frequent actions sit close, desktop has keyboard paths. |
| P15 | Density fits posture | Density matches how long and how often the product is used. |
| P16 | Readable type and grid | Comfortable measure, one type and spacing scale, aligned to a grid. |
| P17 | Emotion after usability | Personality only once P1–P11 pass, never at their cost. |
| P18 | Honest persuasion | Users would still act this way if they knew all the designer knows. |

## Rulings

- **Consistency vs clarity.** Keep platform and internal consistency. Break it only when a review finding or user test shows the convention confuses. Record the break as an exception with the evidence.
- **Menu length.** Never cap menus or sidebars at 7 items. Bars are the exception: a tab bar or bottom bar holds the platform's destination count (`craft/components.md` → Per component). Visible menus are recognition. Check grouping and labels instead. Limit only what the user must remember.
- **Choice count** matters for unfamiliar choices, not for navigation people know. It never justifies hiding frequent options.
- **Disclosure.** Primary comes from task frequency (the brief's Tasks line). Two levels at most. The disclosure control has a label with scent: "Advanced shipping options", not "More".
- **Polish hides flaws.** The UX lens also reviews a grayscale and a blurred render, where polish can't hide a usability failure.
- **Labels.** Displayed data may drop labels. Form inputs always keep persistent visible labels (`craft/forms.md`).
- **Disabled-until-valid submit** is Soft: allowed only when the missing requirement is stated next to the button.
- **Habit loops** are not deceptive in themselves: Soft, with a Manipulation Matrix note (`UX-S12`). Deceptions are Floor or Hard (`UX-F3`, `UX-H9`).
- **Response times.** 0.1 s / 1 s / 10 s are the thresholds. "Under 400 ms" is a goal, never a pass line.
- **Rule vs task.** When a rule and the top tasks disagree, report it as a finding with options, one **Recommended**. Never pick silently.

## Rules

Detect: S = `scripts/slop-scan.mjs` · V = screenshot test (`quality/gate.md` → Look) · A = review agent (`quality/review/page.md`). An agent's Hard finding counts only with evidence.

### Floor

| ID | rule | detect | scanner id |
|---|---|---|---|
| UX-F1 | **Target size.** Web: 24 × 24 CSS px under a fine pointer, 44 × 44 CSS px under a coarse pointer, on every OS. iOS, iPadOS and visionOS touch: 44 × 44 pt. Android: 48 × 48 dp. Pointer platforms (macOS, Windows, Linux desktops, Qt): the minimum in `platforms/<os>.md` (macOS: `platforms/macos.md` → Default rules, rule 20). Spacing that meets WCAG 2.5.8's offset rule counts for the 24 px web size. Exempt: a link inside a sentence of running text (WCAG 2.5.8 Inline). | S (partial) + V | `small-target`, ◐ `rendered-target` |
| UX-F2 | **Color is never the only carrier** of state or meaning: errors, required fields, status, chart series, links in text. Every state survives the grayscale capture. | S (partial) + V | `color-only-state` |
| UX-F3 | **No false persuasion.** No fake or reset-on-reload countdowns. No scarcity, stock or activity claims without a real data source. No costs revealed only at the last step. No pre-checked marketing or consent boxes. No ads disguised as content. A real deadline or live stock count is fine with its source recorded. | S (partial) + A | `fake-urgency`, `preticked-consent` |
| UX-F4 | **Every control has an accessible name.** Icon-only buttons, links and toggles carry a programmatic name. Tooltips: `craft/icons.md` → Icon-only. | S (partial) + V | `icon-no-name` |

### Hard

| ID | rule | detect |
|---|---|---|
| UX-H1 | **Trunk test.** On a non-home screen a stranger can name: the product, this screen, the major sections, the local options, the place in the hierarchy, and search when in scope. Mobile: title, back or up path, primary navigation. Single landing page: product, sections, current place, primary action. | V + A |
| UX-H2 | **Self-evident primary path.** Rate each step: self-evident, needs a moment, needs explanation. Any "needs explanation" fails. More than two "needs a moment" is a P2 finding. | A |
| UX-H3 | **Unambiguous clickability.** Every interactive element has a signifier without hover (shape, fill, underline, chevron, container). No static element looks interactive. | V + A (S: `div-button`) |
| UX-H4 | **Persistent visible input labels.** No placeholder as label. Programmatic and visible label. Required or optional marked on the label in text. | S |
| UX-H5 | **Errors say what and how.** Next to the field or region, plain words, how to fix, never color alone, input kept. "Invalid input" with no next step fails. | S (`generic-error`) + A |
| UX-H6 | **Feedback within limits.** Pressed or selected under 0.1 s. Pending state when a response can take over 1 s. Progress and cancel past 10 s. Every async action has pending and failure states. | A (S partial) |
| UX-H7 | **Destructive actions are protected.** Undo (preferred), or a confirmation naming object and consequence ("Delete 3 invoices?"). The destructive button is never default-focused and uses the platform's destructive style. Exception: when the person chose the destructive action and the platform's own confirm makes it the default (macOS Empty Trash), the confirming button keeps the default role without the destructive style (`platforms/macos.md` → Default rules, rule 15). | A |
| UX-H8 | **Never lose work.** Long forms and editors keep a draft or warn before leaving. An error never clears valid fields. Back mid-flow keeps the input. | A |
| UX-H9 | **No manipulative patterns.** No confirmshaming. Cancellation no harder than sign-up. No trick wording or double negatives. No nag that can't be dismissed for good. | S (`confirmshaming`) + A |
| UX-H12 | **Novelty budget.** No unconventional skeleton for a standard task unless the user picked it. The skill may offer one with its cost, never introduce one. A picked departure still passes UX-H1 and UX-H3. | A |
| UX-H13 | **Navigation keeps its labels** where the platform expects them: iOS tab bars, Android navigation bars, mobile-web bottom navigation always show labels. An icon-only rail on desktop or web only when it expands to a labeled state, every item has a tooltip, and the posture is sovereign. | S (partial) + V + A |

### Soft

| ID | rule | detect | scanner id |
|---|---|---|---|
| UX-S1 | **One primary action per view** (or per independent region), with a primary, secondary, tertiary hierarchy. Destructive is not automatically big and red. | S + V | `multiple-primary` |
| UX-S2 | **Hierarchy survives blur and grayscale.** Screen title, primary content and primary action stay the top three focal points. | V | — |
| UX-S3 | **Scannable content.** At most three heading levels below the page title. Headings are front-loaded statements, questions or verb phrases. ◐ No block of running text past the `MEASURE` block limit without a subheading, list or emphasized phrase. | S | `heading-depth`, ◐ `wall-of-text` |
| UX-S4 | **Key word first, outcome-named actions, meaningful links.** Verb + object buttons. Links that make sense out of context. | S | `generic-cta`, `vague-link` |
| UX-S5 | ◐ **No happy talk or instructions** on the primary path. Needed instructions mean UX-H2 failed. | S + A | ◐ `happy-talk` |
| UX-S6 | **Spacing encodes grouping.** Space between groups exceeds space within. All spacing from the token scale. | S + A | `off-scale-spacing`, ◐ `group-gap` |
| UX-S7 | ◐ **Readable measure and size.** Running text keeps a readable measure and a size and leading fit for the density level. Text scaling is a floor (`core/rules.md` → Floors). No light weights for body on tinted or translucent surfaces. | S | ◐ `measure`, ◐ `small-text`, ◐ `tight-leading` |
| UX-S8 | ◐ **Disclosure bounded.** None of the top three tasks needs a disclosure. Depth at most 2. The control named with scent. | A | — |
| UX-S9 | **Forms ask less and forgive more.** Only fields the tasks justify. Right input types, `autocomplete`, `inputmode`. Tolerant formats. Inline validation only for high-error fields, after blur. | S | `input-type-missing`, `keystroke-validation` |
| UX-S10 | **State coverage.** Every data view designs empty (with a next action), loading, error (with retry), partial and success. Every flow ends in closure. A missing error state on async data is Hard (UX-H6). | A | — |
| UX-S11 | ◐ **Density fits posture.** Sovereign tools may be compact with keyboard paths. Transient tools are quick in and out. Occasional and marketing surfaces may be comfortable. Web default `regular`. | A | — |
| UX-S12 | **Engagement mechanics justified.** Streaks, variable rewards, notifications, autoplay, infinite feeds: each needs a Manipulation Matrix note in the brief (would the makers use it; does it improve users' lives) and a visible way to limit it. | A | — |
| UX-S13 | ◐ **Comfortable inside.** Content clear of the component edge on every side. Text size and leading fit the density level. No pure black on pure white. Numbers live in the scanner's `COMFORT` table. Labels and icons stay inside their control at every text size, with a planned wrap or ellipsis (`components.md` → Fit). | S + V | ◐ `tight-padding`, ◐ `small-text`, ◐ `tight-leading`, ◐ `pure-black-white`, ◐ `nowrap-no-overflow`, ◐ `content-overflow` |

## Platform conventions

Wayfinding, dialog button order, destructive styles, undo, settings apply model, shortcuts and feedback live in each OS file and the web profile under `UX conventions`. Use the platform's own dialog and button-box components: they order buttons correctly. Hand-ordering them is idiom leakage. So is one platform's control, glyph or system part on another platform's screen, previews included (◐ `platform-icon-leak`, `platforms/multi-target.md` → Native by default).
