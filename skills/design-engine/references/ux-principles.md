# UX Principles

Anti-slop work makes a design specific. This file makes sure it is also usable: a screen that is obvious at a glance, easy to scan, and forgiving when things go wrong. It distills the classic usability canon (Krug, Nielsen/NN/g, Norman, Shneiderman, Tognazzini, Laws of UX, Cooper's *About Face*, Refactoring UI, Wroblewski, Redish, Johnson, Saffer, Brignull, Walter) into principles, rulings, and checkable rules. Everything here is paraphrased. Cite a book and a principle by name; never reproduce passages.

**Order of needs.** Functional, then reliable, then usable, then pleasurable (Walter). The slop gate's desire test sits on top of the UX rules, never in place of them. A screen with personality that fails P1–P11 below has failed.

**Tiers.** Rules use the tiers defined in `anti-slop.md` → Tiers: **Floor** rules belong to the `SKILL.md` hard floors and nothing lifts them; **Hard** rules lift only on an explicit user instruction; **Soft** rules lift with a recorded reason. Rule IDs: `UX-F*` floor, `UX-H*` hard, `UX-S*` soft. Other files cite the ID instead of repeating the rule.

**Calibrating rules** are marked ◐. They are reported with every finding but don't count toward the gate's soft limits, the stack, or `slop-scan --max-soft` until the evals show they don't produce false positives (`evals/README.md`). Promotion happens in a release note, never silently.

## 1. Skeleton, composition, skin

The canon asks for convention; anti-slop asks for distinctiveness. They apply to different layers, so most of the conflict goes away:

| layer | what it covers | rule |
|---|---|---|
| **Skeleton** | navigation model, back and up behavior, standard task flows (search, auth, checkout, settings, forms, delete), control behavior, dialogs, state handling, platform idioms | **Conventional.** Users rely on it to operate the UI. Follow the platform profile and the product's own existing patterns. |
| **Composition** | section order, hero composition, grid rhythm, how content blocks are arranged on content and marketing surfaces | **Subject-driven.** The silhouette test and the Next defaults table apply here (`anti-slop.md`). |
| **Skin** | type, color, imagery, illustration, voice, real content, motion character | **Specific.** The direction pick, the brief's signature, and the ledger live here. |

**Convention is not cliché.** A convention is something users rely on to operate the interface (a cart icon at the top trailing edge, a back button, a tab bar). A cliché is something they merely recognize (three icon cards under "Features"). The UX lens never defends a cliché as "conventional", and the anti-slop reviewer never flags a skeleton convention as a tell. In application UI and native apps, the silhouette test reads content regions, never the chrome.

## 2. Principles

| # | principle | test | sources |
|---|---|---|---|
| P1 | **Self-evidence** | A first-time user can say what the screen is and what to do next without stopping to puzzle. | Krug; Norman (discoverability); Tognazzini |
| P2 | **Conventional skeleton** | Every standard task works the standard way for this platform and this product. | Krug; Jakob's law; Nielsen #4; Shneiderman #1; platform guidelines |
| P3 | **Hierarchy and grouping** | Blurred or squinted, importance still reads correctly, and one action dominates. | Krug; Refactoring UI; Williams; Gestalt (Johnson); von Restorff |
| P4 | **Scannability** | The page makes sense from headings, emphasized keywords, and first words alone. | Krug; NN/g (F-pattern, layer-cake); Redish |
| P5 | **Obvious clickability** | Interactive things look interactive without hover; static things don't. | Krug; Norman (signifiers) |
| P6 | **Mindless choices** | Each step on the primary path is unambiguous; effort per click matters more than the click count. | Krug's second law; Hick; paradox of choice; Kahneman |
| P7 | **Recognition over recall** | What the user needs in order to act is visible where they act. | Nielsen #6; Shneiderman #8; Johnson; chunking (Miller, Cowan) |
| P8 | **Feedback and status** | A visible response under 0.1 s, a pending state by 1 s, progress plus cancel past 10 s. | Norman (gulf of evaluation); Nielsen #1; Shneiderman #3; Saffer; NN/g response times |
| P9 | **Closure** | Every flow ends in a clear, designed completion state. | Shneiderman #4; peak-end rule |
| P10 | **Error prevention** | Slips are hard to make (constraints, tolerant input, defaults); costly mistakes are confirmed. | Norman (design for error); Nielsen #5; Shneiderman #5; Postel |
| P11 | **Forgiveness** | Actions can be undone or cancelled, work is never lost, and every error says what happened and how to fix it. | Nielsen #3, #9; Shneiderman #6; Tognazzini (explorable, protect work) |
| P12 | **Bounded disclosure** | Frequent options are visible, advanced ones one clearly named step away, never more than two levels deep. | NN/g; Tesler; *About Face* (perpetual intermediates) |
| P13 | **Plain, front-loaded words** | Labels in the user's words with the key word first; no happy talk; no instructions the user must read. | Krug; Redish; Nielsen #2; Tognazzini |
| P14 | **Motor efficiency** | Targets meet the platform floor, frequent actions sit close, and desktop has keyboard paths. | Fitts; Tognazzini; Shneiderman #2; platform guidelines |
| P15 | **Density fits posture** | Density matches how long and how often the product is used. | *About Face* (posture); Refactoring UI |
| P16 | **Readable type and grid** | A comfortable measure, one type and spacing scale, alignment to a grid. | Bringhurst; Lupton; Müller-Brockmann; Refactoring UI |
| P17 | **Emotion after usability** | Personality is added only once P1–P11 pass, and never at their cost. | Walter; Norman (three levels); aesthetic-usability effect |
| P18 | **Honest persuasion** | Users would still act this way if they knew everything the designer knows. | Brignull; Mathur et al. 2019; Eyal's Manipulation Matrix |

## 3. Rulings where the canon disagrees

- **Consistency vs. clarity.** Keep platform and internal consistency by default. Break it only when the convention demonstrably confuses (a review finding or user testing), and record the break as a deliberate exception with the evidence.
- **Miller's 7±2.** It says nothing about menu length: visible menus are recognition, and working memory holds about four chunks (Cowan, 2001). Never cap navigation at 7. Check grouping and labels instead, and limit only what the user must remember.
- **Hick's law** applies to unfamiliar choices, not to well-organized navigation users already know. It never justifies hiding frequent options.
- **Disclosure vs. recognition.** Decide what is primary from task frequency (the brief's Tasks line), keep two levels at most, and give the disclosure control a label with scent ("Advanced shipping options", not "More").
- **Aesthetic-usability effect vs. "fashion never beats usability".** Polish makes flaws feel smaller, so the UX lens also reviews a grayscale and a blurred render, where polish can't hide a usability failure.
- **"Labels are a last resort"** (Refactoring UI) covers displayed data. Form inputs always have persistent visible labels (`forms.md`). Two rules, two files.
- **Disabled-until-valid submit.** Soft. Allowed only when the missing requirement is stated next to the button; otherwise keep it enabled and validate on submit (`forms.md`).
- **Three test users (Krug) vs. five (Nielsen).** Both favor small repeated rounds. For agent review that means one fresh reviewer per pass, repeated across passes (`review-agents.md`).
- **Habit loops vs. deception.** Engagement mechanics are not deceptive in themselves: they are Soft and need a Manipulation Matrix note (UX-S12). Deceptions are Floor or Hard (UX-F3, UX-H9).
- **Response-time figures.** 0.1 s / 1 s / 10 s (NN/g) are the thresholds. "Under 400 ms" (the Doherty threshold) is a later summary, not a measured cut-off; use it as a goal, never as a pass line.

## 4. Rules

**Detect:** S = `scripts/slop-scan.mjs` · V = screenshot test (`slop-gate.md` §2) · A = review agent (`review-agents.md`). A Hard finding from an agent counts only with evidence (`review-agents.md` → Evidence rule).

### Floor (`SKILL.md` → Hard floors and Baselines)

| ID | rule | detect | scanner id |
|---|---|---|---|
| UX-F1 | **Target size.** 24 × 24 CSS px on the web everywhere (WCAG 2.2 AA), and the touch size (44 px) on a coarse pointer (`@media (pointer: coarse)`), 44 × 44 pt Apple, 48 × 48 dp Android, platform control metrics on desktop. Spacing that meets WCAG 2.5.8's offset rule counts. | S (partial) + V | `small-target` |
| UX-F2 | **Color is never the only carrier** of state or meaning (errors, required fields, status, chart series, links in text). Every state survives the grayscale capture. | S (partial) + V | `color-only-state` |
| UX-F3 | **No false persuasion.** No fake or reset-on-reload countdowns; no scarcity, stock, or activity claims ("12 people viewing", "only 3 left") without a real data source; no costs revealed only at the last step; no pre-checked marketing or consent boxes; no ads disguised as content or navigation. A real deadline or a live stock count is fine when its source is recorded. A user request for one gets the closest honest version plus one line on why. | S (partial) + A | `fake-urgency`, `preticked-consent` |
| UX-F4 | **Every control has an accessible name.** Icon-only buttons, links, and toggles carry a programmatic name (`aria-label` or visually hidden text on the web; `accessibilityLabel`, `contentDescription`, `AutomationProperties.Name`, an accessible label in GTK, `Accessible.name` in QML), and a tooltip with the same name on pointer platforms (`iconography.md` §4). | S (partial) + V | `icon-no-name` |

### Hard

| ID | rule | detect | verified in |
|---|---|---|---|
| UX-H1 | **Trunk test.** On a non-home screen, a stranger can name: the product, this screen, the major sections, the local options, where this sits in the hierarchy, and how to search (when search is in scope). Mobile: screen title, back or up path, primary navigation. A single landing page: product, sections, current place, primary action. | V + A | `slop-gate.md` §2 |
| UX-H2 | **Self-evident primary path.** Each element on the primary task path is rated self-evident, needs a moment, or needs explanation. Any "needs explanation" fails; more than two "needs a moment" is a P2 finding. | A | `review-agents.md` → UX lens |
| UX-H3 | **Unambiguous clickability.** Every interactive element has a signifier without hover (shape, fill, underline, chevron, container), and no static element looks interactive. | V + A (S partial: `div-button`) | `slop-gate.md` §2 clickability map |
| UX-H4 | **Persistent visible input labels.** No placeholder as the label; every input has a programmatic and a visible label; required or optional is marked on the label in text. | S | `forms.md`, `component-checklist.md` |
| UX-H5 | **Errors say what and how.** Next to the field or region, in plain words, with how to fix it, never by color alone, and the user's input kept. "Invalid input" or "Something went wrong" with no next step fails. | S (partial: `generic-error`) + A | `copy.md`, `forms.md` |
| UX-H6 | **Feedback within limits.** Pressed or selected state under 0.1 s; a pending state when a response can take over 1 s; progress and cancel past 10 s. Every async action has a pending state and a failure state. | A (S partial) | `component-checklist.md`, `verification.md` §4 |
| UX-H7 | **Destructive actions are protected.** Undo (preferred) or a confirmation that names the object and the consequence ("Delete 3 invoices?"); the destructive button is never the default-focused one; it uses the platform's destructive style. | A | `component-checklist.md`, profile → UX conventions |
| UX-H8 | **Never lose work.** Long forms and editors keep a draft or warn before leaving; an error never clears valid fields; back mid-flow keeps what was entered. | A | `verification.md` §5 failure walk |
| UX-H9 | **No manipulative patterns.** No confirmshaming decline copy ("No thanks, I prefer paying more"); cancellation no harder than sign-up (same channel, comparable steps); no trick wording or double negatives on choices; no nagging that can't be dismissed for good. | S (partial: `confirmshaming`) + A | `anti-slop.md` → Hard tells, `copy.md` |
| UX-H12 | **Novelty budget.** No unconventional skeleton for a standard task unless the user picked it. The skill may offer one as an option (with its cost), never introduce one on its own. A picked departure still has to pass UX-H1 and UX-H3. Extends idiom leakage (`anti-slop.md` → Hard tell 5) to departures inside one platform. | A | brief → Conventions line |
| UX-H13 | **Navigation keeps its labels where the platform expects them.** iOS tab bars, Android navigation bars, and bottom navigation on the mobile web always show labels. An icon-only rail on desktop or web is allowed only when it expands to a labeled state, every item has a tooltip, and the posture is sovereign (`iconography.md` §4). | S (partial) + V + A | `iconography.md`, profile → UX conventions |

UX-H10 and UX-H11 from the source research are UX-F1 and UX-F2: they were already floor rules.

### Soft

| ID | rule | detect | scanner id | home |
|---|---|---|---|---|
| UX-S1 | **One primary action per view** (per screen, or per independent region), with a primary, secondary, tertiary hierarchy. Destructive is not automatically big and red. | S + V | `multiple-primary` | `component-checklist.md` |
| UX-S2 | **Hierarchy survives blur and grayscale.** In the blurred and grayscale captures, the screen title, primary content, and primary action are still the top three focal points. | V | — | `slop-gate.md` §2 |
| UX-S3 | **Scannable content.** At most three heading levels below the page title (h2–h4); headings are front-loaded statements, questions, or verb phrases. ◐ No block over about 90 words or 5 lines without a subheading, list, or emphasized key phrase. | S | `heading-depth`, ◐ `wall-of-text` | `copy.md` |
| UX-S4 | **Key word first, outcome-named actions, meaningful links.** Verb + object buttons; links that make sense out of context; no repeated identical link text pointing to different places. | S | `generic-cta`, `vague-link` | `copy.md` |
| UX-S5 | ◐ **No happy talk or instructions** on the primary path ("Welcome to…", "Use the form below to…", "Simply click…"). Needed instructions mean UX-H2 failed. | S + A | ◐ `happy-talk` | `copy.md` |
| UX-S6 | **Spacing encodes grouping.** Space between groups exceeds space within them; all spacing comes from the token scale. | S + A | `off-scale-spacing`, ◐ `group-gap` | `component-checklist.md` |
| UX-S7 | ◐ **Readable measure and size.** Running body text keeps a readable measure (the scanner's range, about a line a reader can follow) and a size and leading that fit the project's density level (`comfort.md`); Dynamic Type or sp scaling on native; no light weights for body text on tinted or translucent surfaces. | S | ◐ `measure`, ◐ `small-text`, ◐ `tight-leading` | `typography.md` of the project |
| UX-S8 | ◐ **Disclosure bounded.** None of the brief's top three tasks needs opening a disclosure; depth at most 2; the control is named with scent. | A | — | this file §3 |
| UX-S9 | **Forms ask less and forgive more.** Only fields the brief's tasks justify; correct input types, `autocomplete`, `inputmode` (native equivalents); tolerant formats; inline validation only for high-error fields, after blur. | S | `input-type-missing`, `keystroke-validation` | `forms.md` |
| UX-S10 | **State coverage.** Every data view designs empty (with a next action), loading, error (with retry), partial, and success; every flow ends in a closure state. A missing error state on async data is Hard (UX-H6). | A | — | `component-checklist.md` |
| UX-S11 | ◐ **Density fits posture.** One scale: compact, regular, comfortable (`comfort.md` §1). Sovereign tools (used all day) may be compact, with keyboard paths; transient tools are quick to enter and leave; occasional and marketing surfaces may be comfortable. `regular` is the web default. The posture is on the brief's Posture line. | A | — | `direction.md` §1 |
| UX-S12 | **Engagement mechanics justified.** Streaks, variable rewards, notifications, autoplay, infinite feeds: each needs a Manipulation Matrix note in the brief (would the makers use it; does it make users' lives better) and a visible way to limit or stop it. | A | — | `anti-slop.md` → Deliberate exceptions |
| UX-S13 | ◐ **Comfortable inside.** Components keep their content clear of their edge on every side; text size and leading fit the project's density level; text and background are not the pure black and white extremes. The numbers live in the scanner's `COMFORT` table, never in the rules. | S + V | ◐ `tight-padding`, ◐ `small-text`, ◐ `tight-leading`, ◐ `pure-black-white` | `comfort.md` |

## 5. What the brief adds

Three lines on the brief stub and the full brief (`anti-slop.md`). They are the UX lens's only window into intent:

- **Tasks:** the user goal and the top three tasks, ranked by frequency. Intent: they come from the request or the routing question (`SKILL.md` → Questions), never assumed.
- **Posture:** sovereign, transient, or occasional; novice, intermediate, or expert. Stated with its origin tag. The core branch usually settles it (application UI and desktop tools lean sovereign, marketing occasional); ask in the routing question only when it doesn't.
- **Conventions:** the skeleton conventions kept (navigation model, back behavior, form pattern, dialog button order, settings apply model) and the skin slots where distinctiveness goes. The skill's own statement from the platform profile, never asked. A user-picked departure (UX-H12) is recorded here.

## 6. Platform conventions

Platform facts (wayfinding, dialog button order, destructive styles, undo, settings apply model, shortcuts, feedback) live in each profile's `## UX conventions` section, so they refresh with the profile's `Verified as of` date. Use the platform's own dialog and button-box components: they order buttons correctly, and hand-ordering them is idiom leakage.

## 7. Limits

- **Agent review is not user testing.** The review agents are heuristic evaluators: good at rule breaks, weak at predicting real comprehension. For anything that ships to real people, Build Notes recommend a short think-aloud session with three users on the primary task (Krug's *Rocket Surgery Made Easy*).
- **Numbers are floors, not targets.** Design-taste numbers (spacing, text size, leading, measure) live only in the scanner's `COMFORT` and `MEASURE` tables (`comfort.md`), never in rule text. Response-time limits come from perception research and still hold, but streaming and AI interfaces need progressive feedback of their own (`ai-chat.md`). The 45–75 character measure is a typographic convention, not a WCAG rule.
- **Rules serve the task.** When a rule and the brief's top tasks disagree, the review states the conflict as a finding with options, one **Recommended**. It never silently picks.
