# Rules

Build-time rules: `core/build.md`. Fact lookup: `core/research.md`.

## Stance

Every rule is a default with a reason. Follow the user, a locked design or a real constraint that points elsewhere; state once what changed and its cost: "custom tab bar: you lose automatic Liquid Glass and the transparency slider".

## Floors

No instruction lowers a floor. A request that would break one gets the closest compliant version and a one-line reason.

1. The accessibility floor below.
2. Protected assets are never copied: logos, trademarks, proprietary fonts, copy, imagery.
3. Nothing is invented as fact: claims, proof, capabilities, brand assets.
4. No false persuasion: fake countdowns, invented scarcity or activity, costs revealed late, pre-checked consent, disguised ads (`UX-F3`).

**Accessibility floor** (may be raised, never lowered):
- contrast meets the target (WCAG 2.2 AA by default) in every shipped theme;
- the contrast floor wins over a platform's default accent. A label on an accent fill is text. Accent used as text, or behind a text label, takes a darker shade or the platform's increased-contrast value until it passes 4.5:1, or 3:1 for large text (WCAG: 18 pt, or 14 pt bold; 24 or 18.66 CSS px). The system tint stays for fills with no text and other non-text parts (icons, borders, focus rings), which need 3:1 against what is next to them;
- color is never the only carrier of state or meaning (`UX-F2`);
- visible focus and keyboard access on interactive controls; an accessible name on every control, icon-only ones included (`UX-F4`);
- the platform's settings honored: text scaling and Dynamic Type, reduced motion (replaced by a calmer equivalent, `craft/motion.md`), reduced transparency, increased or high contrast;
- target size (`UX-F1`): touch targets 44 pt on iOS and iPadOS, 48 dp on Android, 44 CSS px on the web under a coarse pointer, 24 CSS px under a fine one; pointer platforms (macOS, Windows, GNOME, KDE) use the minimum target in `platforms/<platform>.md` → Control metrics;
- a market's legal floor applies when it sits above WCAG 2.2 AA;
- no flashing above three per second, no scroll-jacking, nothing moving inside text being read.

## Precedence

Highest first:

1. Floors. Nothing lifts them.
2. Hard rules: the Hard tells (`craft/anti-slop.md`) and the `UX-H*` rules. Only an explicit user instruction that names the pattern for this project lifts one. A ledger entry, a reference or a reason in the brief never does.
3. Explicit user instruction.
4. Locked design.
5. Platform profile.
6. Market note: the chosen market's norms (`markets/<locale>.md`). Its legal floor sits in Floors.
7. Chosen reference.
8. Catalog default, Soft rules included.

- An explicit override is applied, its cost stated once. A request that only implies a conflict becomes one question.
- A Soft rule (soft tell or `UX-S*`) lifts when levels 3–7 chose otherwise, or when the brief records a reason tied to the subject. Record it under Deliberate exceptions. Platform-profile patterns need no record.
- The user store is not a level. Its memory and saved taste only set which allowed option is **Recommended**. Its data (a newer trend snapshot, a researched market note, a saved reference) replaces the skill's built-in file of the same kind when newer, at that kind's level. The store never lifts a floor or a Hard rule, and never skips the gate.
- A locked design that already holds a Hard tell keeps it where it is. `tune` never restyles outside its scope. New components don't adopt it. Report it once in Build Notes, the fix as **Recommended**. The user keeps it: record an exception with `source: locked`.

## Tiers

| tier | meaning | lifted by |
|---|---|---|
| Floor | never shipped | nothing |
| Hard | never shipped | an explicit user instruction naming the pattern |
| Soft | off by default | a higher precedence level, or a subject reason in the brief; record the exception |
| Stack | each fine alone | fails at 3 distinct unrecorded soft tells in one viewport (4 on Bold). The first viewport of the pilot or the primary screen allows 0 unrecorded soft tells. This row is the only home of these thresholds; the scanner approximates a viewport by a file |
| ◐ Calibrating | reported, never counted | promoted only in a release note, after the evals agree |

Rule IDs: `UX-F*` floor, `UX-H*` hard, `UX-S*` soft (`craft/ux-rules.md`). Cite the ID, never repeat the rule.

## Privacy and accuracy

- Prompts to external design or generation services (third parties) get no secrets, private URLs, internal metrics, customer lists, unpublished roadmap, personal contacts or proprietary data without explicit approval.
- Generalize confidential context. Missing assets, screenshots, metrics, testimonials, prices and names become labeled placeholders. Missing copy may be drafted as `[draft copy]`, never with an invented fact (`craft/copy.md`).
- References and mirrored pages are inspiration: borrow principles, scales and patterns, never protected assets (Floors) or unlicensed typefaces.
- Keep visual exploration apart from production-ready code.

## Origin tags

Tag every decision: `[user]`, `[locked: <source>]`, `[platform]`, `[reference: <name>]`, `[brief]`, `[default]`. `[default]` is craft only, never an intent decision.

Open intent carries a provisional tag, never a decision, until the user answers.

- `[detected: <basis>]`: read from signals, shown while the question is open (`core/ask.md` → Market signals).
- `[suggested]`: applied without the user's answer, unattended or because the reply skipped that line. Build Notes list it as open with the alternatives.
- `[assumed]`: review only (`modes/review.md`, `quality/review/context.md`).
- `[pending icon level]`: `craft/icons.md` → Plan.

Facts carry a source and a mark, not a decision tag. One notation everywhere:

- ✓ read in an official doc, kit or first-party source, or checked this run; Build Notes cite the source.
- *(secondary)*: from a named, dated third-party source.
- ◌ unchecked: model knowledge. Approximate; list it under Build Notes → Unchecked facts; never show it as verified.

## Unattended

A scheduled run, or no answer coming:

- Nothing is built on open intent. Run detection, prepare options and previews for every open decision, ask them in one response, then stop.
- Nothing locks. The user store gets nothing from unconfirmed work, except a researched market note marked `draft` (`library/user-store.md` → Write). The project gets drafts only: previews, the pilot's own files, a `draft` DESIGN.md.
- Fully decided work continues. Build Notes list the craft defaults applied.
- An unconfirmed icon level alone does not block (`craft/icons.md` → Plan).
- An open look on a native target and the market never block: native look and the suggested market apply as `[suggested]`; Build Notes list them as open (`core/look.md` → Look question, `markets/index.md` → Choose). A web look stays open intent.
