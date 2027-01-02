# UX rules

Contents: Layers · Rulings · Rules · Platform conventions

Order of needs: functional, reliable, usable, then pleasurable. Personality only once the Floor and `UX-H*` rules pass, with `UX-S1` to `UX-S3`, `UX-S9` and `UX-S10`, never at their cost. Tiers and ◐ calibrating rules: `rules/base.md` → Tiers.

## Layers

| layer | covers | rule |
|---|---|---|
| **Skeleton** | navigation model, back and up, standard flows (search, auth, checkout, settings, forms, delete), control behavior, dialogs, state handling, platform idioms | **Conventional.** Follow the profile and the product's existing patterns. |
| **Composition** | section order, hero composition, grid rhythm, block arrangement on content and marketing surfaces | **Subject-driven.** Look check and `rules/website-tells.md` → Empty places on a page apply. |
| **Skin** | type, color, imagery, illustration, voice, real content, motion character | **Specific.** Direction pick, signature and ledger live here. |

Convention vs cliché: `rules/anti-slop.md` → Convention or cliché.

## Rulings

- **Consistency vs clarity.** Keep platform and internal consistency. Break it only when a review finding or user test shows the convention confuses. Record it as an exception, with evidence.
- **Menu length.** Never cap menus or sidebars at 7 items. Exception: a tab bar or bottom bar holds the platform's destination count (`elements/components.md` → Per component). Check grouping and labels instead.
- **Choice count** matters for unfamiliar choices, not known navigation. It never justifies hiding frequent options.
- **Disclosure.** Primary comes from task frequency (brief's Tasks line). Two levels at most. The control's label says what is behind it: "Advanced shipping options", not "More".
- **Labels.** Displayed data may drop labels. Form inputs never do (`UX-H4`).
- **Disabled-until-valid submit** is Soft: allowed only when the missing requirement is stated next to the button.
- **Rule vs task.** Rule and top tasks disagree: report the finding with options, one **Recommended**. Never pick silently.

## Rules

No scanner id, or one that sees only part: the look (`checks/quick-check.md` → 2. Look) and second look judge. A Hard finding by judgment counts only with evidence.

### Floor

| ID | rule | scanner id |
|---|---|---|
| UX-F1 | **Target size.** Web: 24 × 24 CSS px under fine pointer, 44 × 44 CSS px under coarse pointer, on every OS (`TARGET.coarse`). iOS, iPadOS touch: 44 × 44 pt. visionOS: 60 × 60 pt by default, never under 28 × 28 pt. Android: 48 × 48 dp; in a desktop window an extra control for the pointer alone may be smaller (`platforms/android/large.md`). macOS, Windows, GNOME, KDE and Qt desktop apps: the target row in `platforms/duties/desktop.md`. Spacing that meets WCAG 2.5.8's offset rule counts as the 24 px web size. Exempt: link inside running text (WCAG 2.5.8 Inline). | `small-target`, ◐ `rendered-target` |
| UX-F2 | **Color is never the only carrier** of state or meaning: errors, required fields, status, chart series, links in text. Every state survives grayscale capture. | `color-only-state` |
| UX-F3 | **No false persuasion.** No fake or reset-on-reload countdowns. No scarcity, stock or activity claims without real data source. No costs revealed only at the last step. No pre-checked marketing or consent boxes. No ads disguised as content. A real deadline or live stock count is fine with its source recorded. | `fake-urgency`, `preticked-consent` |
| UX-F4 | **Every control has an accessible name.** Icon-only buttons, links and toggles carry a programmatic name. Tooltips: `elements/icons.md` → Icon-only. | `icon-no-name` |

### Hard

| ID | rule | scanner id |
|---|---|---|
| UX-H1 | **Trunk test.** On a non-home screen, a stranger can name: the product, this screen, major sections, local options, their place in the hierarchy, and search when in scope. Mobile: title, back or up path, primary navigation. Single landing page: product, sections, current place, primary action. | — |
| UX-H2 | **Self-evident primary path.** Rate each step: self-evident, needs a moment, needs explanation. Any "needs explanation" fails. Over two "needs a moment" is a P2 finding. Effort per click counts, not click count. What the user needs to act is visible where they act, never recalled from another screen. | — |
| UX-H3 | **Unambiguous clickability.** Every interactive element has a signifier without hover (shape, fill, underline, chevron, container). No static element looks interactive. | `div-button` |
| UX-H4 | **Persistent visible input labels.** No placeholder as label. Programmatic and visible label. Required or optional marked in text on the label. | `placeholder-label` |
| UX-H5 | **Errors say what and how.** Next to field or region, plain words, how to fix, never color alone, input kept. "Invalid input" with no next step fails. | `generic-error` |
| UX-H6 | **Feedback within limits.** Pressed or selected under 0.1 s. Pending state when response can take over 1 s. Progress and cancel past 10 s *(limits: secondary, NN/g)*. Every async action has pending and failure states. | — |
| UX-H7 | **Destructive actions are protected.** Undo (preferred), or confirmation naming object and consequence ("Delete 3 invoices?"). A destructive button uses the platform's destructive style and never takes default focus. Exception: the person chose the destructive action and the platform's own dialog makes confirming the default (macOS Empty Trash). The confirming button then keeps the default role, without destructive style (`platforms/macos/look.md` → Default rules, rule 15). | — |
| UX-H8 | **Never lose work.** Long forms and editors keep a draft or warn before leaving. An error never clears valid fields. Back mid-flow keeps input. | — |
| UX-H9 | **No manipulative patterns.** No confirmshaming. Cancellation no harder than sign-up. No trick wording or double negatives on choices. No nag that can't be dismissed for good. Test: would users still do this if they knew all that the designer knows? | `confirmshaming` |
| UX-H12 | **Novelty budget.** No unconventional skeleton for a standard task unless the user picked it. The skill may offer one with its cost, never introduce one. A picked departure still passes UX-H1 and UX-H3. | — |
| UX-H13 | **Navigation keeps its labels** where the platform expects them: iOS tab bars, Android navigation bars, mobile-web bottom navigation always show labels. An icon-only rail on desktop or web needs all three: it expands to a labeled state, every item has a tooltip, posture is sovereign. | `icon-only-nav` |
| UX-H14 | **Honest data.** What nobody knows never looks like a known value: missing, not needed, not loaded, not confirmed, maybe old, only estimated. Each says so in words; an action that rests on it waits or names the gap. Never show 0, a bare dash or an old value as the answer. Every total says what it counts. How: `elements/components.md` → Honest data. | — |
| UX-H15 | **Every control works.** Each button, link, tab, chip, switch, slider and tool drawn does what it names when used, and answers the press at once (`UX-H6`). In a mockup, preview or pilot too. Not built: leave it out, or disabled with the reason. A screen shown only as a picture (an image, or `aria-hidden`) holds no controls; a live demo does (`products/web/layouts.md` → Product-as-hero (live functional hero)). | `scripts/controls.mjs` |

### Soft

| ID | rule | scanner id |
|---|---|---|
| UX-S1 | **One primary action per view** (or independent region), with primary, secondary, tertiary hierarchy. A bar over the content is no region of its own: a filled button there and one below are two, the same action too. An Android FAB counts as one. Destructive is not automatically big and red. | `multiple-primary` |
| UX-S2 | **Hierarchy survives blur and grayscale.** Screen title, primary content and primary action stay the top three focal points. | — |
| UX-S3 | **Scannable content.** At most three heading levels below the page title. Front-loaded headings (`elements/copy.md`). ◐ No running text past the `MEASURE` block limit without a subheading, list or emphasized phrase. | `heading-depth`, ◐ `skipped-heading`, ◐ `wall-of-text` |
| UX-S4 | **Key word first, outcome-named actions, meaningful links.** Verb + object buttons. Links make sense out of context. | `generic-cta`, `vague-link` |
| UX-S5 | ◐ **No happy talk or instructions** on primary path. Needed instructions mean UX-H2 failed. | ◐ `happy-talk` |
| UX-S6 | **Spacing encodes grouping.** Space between groups exceeds space within. All spacing from token scale. | `off-scale-spacing`, ◐ `group-gap` |
| UX-S7 | ◐ **Readable measure and size.** Running text keeps a readable measure. Size and leading fit the density level. Text scaling is a floor (`rules/base.md` → Floors). No light weights for body on tinted or translucent surfaces. | ◐ `measure`, ◐ `long-line`, ◐ `small-text`, ◐ `tight-leading` |
| UX-S8 | ◐ **Disclosure bounded.** None of the top three tasks needs disclosure. Depth and label wording: Rulings → Disclosure. | — |
| UX-S9 | **Forms ask less and forgive more** (`elements/forms.md`): only the fields that the tasks justify; right input types, `autocomplete`, `inputmode`; tolerant formats; inline validation only for high-error fields, after blur. | `input-type-missing`, `keystroke-validation` |
| UX-S10 | **State coverage.** Design for every data view: empty (with next action), loading, error (with retry), partial and success. Every flow ends in closure. A missing error state on async data is Hard (UX-H6). | — |
| UX-S11 | ◐ **Density fits posture.** Sovereign tools may be compact with keyboard paths. Transient tools are quick in and out. Occasional and marketing surfaces may be comfortable. The context decides (`rules/comfort.md` → Levels). | — |
| UX-S12 | **Engagement mechanics justified.** Streaks, variable rewards, notifications, autoplay, infinite feeds: each needs a Manipulation Matrix note in the brief (would the makers use it; does it improve users' lives) and a visible way to limit it. | — |
| UX-S13 | ◐ **Comfortable inside** (`rules/comfort.md`; numbers: `COMFORT` in `rules/numbers.md`). Content clear of the edge on every side; text size and leading fit the density level; no pure black on pure white. Labels and icons stay inside their control at every text size (`elements/components.md` → Every component, Fit). | ◐ `tight-padding`, ◐ `small-text`, ◐ `tight-leading`, ◐ `pure-black-white`, ◐ `nowrap-no-overflow`, ◐ `content-overflow` |

## Platform conventions

Wayfinding, dialog buttons, destructive styles, undo, settings, shortcuts: each OS file and the web profile under `UX conventions`. Platform dialog and button-box components order buttons correctly; hand-ordering is idiom leakage (`rules/anti-slop.md` → Hard tells).
