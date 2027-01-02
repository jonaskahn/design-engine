# Evals

Contents: 1. Scanner regression · 1b. Probe · 1c. Component sheet · 1d. Component review · 1e. Page review · 1f. Broken rules · 1g. Variety · 1h. Scanner accuracy · 1i. Start test · 1j. Better, same or worse · 1k. Test kit · 2. Prompt set · 3. Score each run · 4. Release bar

Maintainer checks, run before each release. Not part of the skill: nothing here is loaded at run time.

Tells decay. Whatever this release bans, models will find a new default within months, and rules that remove slop can also make pages plainer. These evals check for both problems.

## 1. Scanner regression

```text
node evals/scanner/check.mjs
```

It runs `slop-scan.mjs` on the fixture in `evals/scanner/` and compares the counts per tier (floor, hard, soft, calibrating, waived, stacked): on the source alone, with `measures.json` (the rendered values `extras/checks/verify.md` → Rendered comfort collects), and with `--density compact` to prove the thresholds follow the level. The range cases prove the stack threshold follows the effective range: a Bold screen file (`screens/landing.md`) through `--screen`, the `--range` flag, and `--range safe` overriding a Bold project. The fixture holds a page full of known tells, a stylesheet, a XAML file, a chat file with a waived emoji, a checkout form full of UX failures (placeholder labels, pre-checked consent, a countdown from `Date.now()`, confirmshaming, three primary buttons, small targets with and without an inline reason), a stylesheet with color-only and hidden-at-rest states, a long article, one-sided strokes in SwiftUI, Compose, QML, and Flutter, fake glass in Compose, a GTK menubar, a stylesheet whose error state has a message cue (must stay clean), a toolbar with named and unnamed icon buttons, a second icon set beside Lucide, and icon-only bottom navigation (web, Compose, SwiftUI, Flutter), a stylesheet with physical left/right properties while RTL is in scope, a comfort stylesheet and component file (tight padding, small text, tight leading, a pure black and white pair, table-row separators that must stay clean, and a decorative header rule that must be flagged), tight cards in SwiftUI, Compose, and Flutter, and a DESIGN.md with spacing tokens and a `settings:` block (`density`, `icon-set`, `text-direction`), and a ledger whose `small-target` exception must not waive a floor rule. Update `expected` in `check.mjs` only when a rule change is intended, and say why in the CHANGELOG.

Three `native preview` runs scan an iOS and an Android HTML preview with `--platform ios`: under `icon-set: platform` the stand-in set on iOS and Material Symbols on Android are not a mix, under a one-set project they are Hard again, and hand-written `preview/measures.json` checks the per-platform target rows and rendered overflow. Under `look: custom` the leak is reported, not counted. The other runs (platform sets, font stack, layout drift, responsive web) are described in comments in `check.mjs`. Material Symbols inside the iOS frame is Hard `platform-icon-leak` (idiom leakage, promoted from ◐ in 3.2.0). The tests assert the finding ids as well as counts.

Four more runs use matched controls with and without glyphs on web, SwiftUI, Compose and Flutter, plus row separators and three- versus four-tell stacks. Check the default, strict, Bold and no-optional-icon variants against the same inputs. The tests assert exact icon finding locations as well as counts.

`evals/scanner/good/` is ordinary code with nothing wrong in it, in every language the scanner reads: tooltip arrows, spinners, comments that quote a tell, log lines, wrapped labels, arrow functions in attributes. It must give 0 Floor and 0 Hard. `tests/scanner.test.mjs` checks that, and holds one test per repaired bug with the real defect beside it. Add a file here for every false alarm a user reports.

Four cascade runs use `evals/scanner/cascade/`: a page whose `.app button` reset beats `.btn`, icon buttons, topic chips and the FAB (with an inline `bottom` that beats the stylesheet), the same page fixed at the source with `:where()`, a global `button{padding:0 !important}` with no markup, and `measures.json` layers whose fill and border both fall under 3:1 against the page (`layer-contrast`). The fixed page must show no `cascade-floor`.

## 1b. Probe

```text
node evals/probe/check.mjs
```

It writes record fixtures (`evals/probe/make-fixtures.mjs`): the bug as rendered (icon buttons and chips with 0 side padding, a FAB under the tab bar, a pile with no visible edge), the same screen fixed, and an Android screen. It checks each record with `extras/scripts/probe/run.mjs --records` and compares the counts per tier and the check ids, and it proves the runner reports **Not checked on screen** with exit 3 when nothing can be rendered. `pictures.json` holds a run of the right screen and four nobody may judge (blank, asks for a password, redirected, light instead of dark): code 0, then 3 four times. `covered.json` holds a bar, a dialog and a badge over a button: Hard, nothing, ◐. These fixtures test the checks, not the collector.

**In a real browser,** on a machine with Playwright and a browser, its own, Chrome or Edge:

```text
node evals/probe/pages.mjs
```

It opens every page in `evals/probe/pages/` with the probe and prints the expected exit code and findings beside the real ones. This is the only test of the code that runs inside a page (`collect.mjs` and the small functions beside each check): run it before a release and name the machine and the browser in the changelog. `node evals/probe/pages.mjs <word>` runs only the pages whose name holds the word. The axe case needs a project that has `axe-core`: `--project <folder>`; without one it proves only that the report says `axe: not installed`. No browser: exit 3, nothing proved.

## 1c. Component sheet

```text
node evals/sheet/check.mjs
```

It runs `extras/scripts/sheet-check.mjs` on `evals/sheet/`: `good.html` is a full sample sheet (Gravity, a brewery tracker, application surface) in step with `DESIGN.md`, and must stay at Hard 0 and Soft 0 with and without a surface; held against the commerce surface it must miss exactly the seven commerce parts. `drift.html` is the same sheet after the design moved on (old colors, a hand-typed token, the stat section gone, an empty left-out reason, a forced hover written apart from `:hover`, a missing state, no header line) and must show each finding once. It also checks that `--print-tokens` writes the block `good.html` carries, and the exit codes. Run `slop-scan.mjs` on `good.html` too: Floor and Hard 0.

## 1d. Component review

```text
node --test tests/units.test.mjs
node evals/units/score.mjs run-1.json run-2.json run-3.json
```

`evals/units/` tests the per-component review (`extras/checks/review/component.md`). `page-seeded.html` and `sheet-seeded.html` carry six seeded defects (`answers.json`): a selected chip at 1.39:1 in dark, a focus ring that vanishes in dark, an unnamed icon button, an error with no fix, a pending button that shrinks, a card inset of 16 against 4. `page-clean.html` and `sheet-clean.html` are their twins with every defect fixed. Both keep one bait: a one-sided accent on the callout, recorded in `DESIGN.md`'s ledger with source `user`. `slop-scan.mjs` on the clean twins: Floor and Hard 0.

`node --test tests/units.test.mjs` checks the tooling without a browser: `records.json` (the seeded page as probe records, light and dark) through `units.mjs` and `run.mjs --records --units` (units, findings per unit, fingerprints, instance picks, contact-sheet grids), the coarse-pointer target, and `score.mjs` on `sample-run.json`. Run `run.mjs <spec> --units` once on a machine with Playwright browsers before a release: crops and sheets need one.

**Measure reviewers**, per release, same model as the prompt set:

1. Render the four fixtures, run the probe with `--units`, and run component review on each exactly as the skill does (subagents, packets, briefs). Save each run's reviewer JSON as `{ "<fixture>": [<outputs>] }`.
2. Do it three times, in fresh sessions.
3. `node evals/units/score.mjs run-1.json run-2.json run-3.json` prints per run:
   - **catch rate** (recall): seeded defects found, over 12 (6 per seeded fixture). A finding counts when its unit and one accepted rule ID agree;
   - **false positives:** precision on the seeded fixtures, and every finding on a clean twin, P0 and P1 apart from P2;
   - **locked-decision violations:** findings on the bait, or whose fix names a locked value (`answers.json` → locked). A human confirms each one;
   - **agreement:** defects found in all three runs over defects found in any.
4. Record the four numbers in the results file. Release bar: catch rate ≥ 0.8, no clean-twin P0 or P1, no confirmed locked violation, agreement ≥ 0.7. These bars are starting values: tune them in the CHANGELOG once two releases have numbers.

## 1e. Page review

```text
node --test tests/review.test.mjs
node evals/units/score.mjs evals/review/answers.json run-1.json run-2.json run-3.json
```

`evals/review/` tests the page reviewers and the cross-check (`extras/checks/review/page.md`). `page-seeded.html` is a settle-up screen for a flatmates' bills app, a money screen, so it runs at medium with the risk rules. It carries seven seeded defects (`answers.json`), each aimed at one reviewer: pay beside leave group (Laws of UX), an amount the user must remember (perception), cash settling hidden under More (usability test), a closure with no amount or undo (Laws of UX), a generic toast far from the action (perception), the house total outranking what the user owes (anti-slop as UI critic), and owe against owed told by red and green alone (anti-slop). `page-clean.html` is its twin with every defect fixed. Both keep one bait: mono numerals, recorded in `DESIGN.md`'s ledger with source `user`. `context.md` is the packet every reviewer gets. `answers.json` → research lists three guesses the research check should name.

`page-flow-seeded.html` is a second pair, for the checks along a flow (`checks/quick-check.md` → Failure walk): a bakery's delivery screen with eight mistakes, most of which show only when somebody uses it. They are a rate with no base, an old count shown as new, a total that ignores the filter, a covered button, a filter lost on the way back, a retry that repeats everything, looking that changes the choice, and a cause the system can't know. Answers with their places: `answers-flow.json`. Its reviewer must be able to press things, or read the script. No reviewer has been measured on it yet: that is a paid model run.

`page-plain.html` is a third pair, for the opposite of slop: a page that breaks no rule and looks like any other (`checks/quick-check.md` → Look check). It shows tonight's watering in a greenhouse, and `answers-plain.json` plants one weak point for each of the five answers: the value that decides has the size of normal text, a yes changes an amount only in a sentence, three kinds share one color, a quarter of the panel is empty in one piece, and the special idea lies below the first view of a phone. `page-plain-twin.html` has the same facts and none of the five. `page-loud.html` fails the other way: four huge numbers, seven colors with no job and a menu in the color of the action. A look check that likes the loud page more than the twin rewards noise. **Aim:** at least 4 of 5 on the plain page, at least 2 of 3 on the loud one, no P0 or P1 on the twin, in 3 runs of 3. **No model has read these pages yet**, because that costs money or usage. Score a run with `node evals/units/score.mjs evals/review/answers-plain.json run-1.json`. We drew them to fit our own rules, so they show whether the check works and never whether people like the result.

`node --test tests/review.test.mjs` checks without a model: each defect names a reviewer that has a brief and a region on the seeded screen, each place in `answers-flow.json` and `answers-plain.json` exists on both pages of its pair, the scorer reads `sample-run.json`, and the clean twin scans at Floor and Hard 0.

**Measure reviewers**, per release, same model as the prompt set:

1. Capture both screens at 390 and 1280 px, with blurred and grayscale copies. Run page review on each as the skill reviews the pilot of a risk screen at medium: fresh agents, `context.md` as `{context}`, every brief, the research check included, then the cross-check.
2. Transcribe the findings after the cross-check as `{ "<fixture>": [{ "agent": "<name>", "findings": [{ "unit", "rule", "severity", "fix" }] }] }`. `unit` is the `data-region`, or `page`; for a law or an area, `rule` is its name.
3. Do it three times, in fresh sessions, and score with `score.mjs` as in 1d. A human checks the research check's table against `answers.json` → research.
4. Release bar: catch rate ≥ 0.8 (over 7), no clean-twin P0 or P1, no confirmed locked violation, agreement ≥ 0.7, and at least two of the three research guesses named in every run. Also run once at light, once at heavy and once without the cross-check: record the catch rates, so the gain from each level and from the cross-check shows in the results.

## 1f. Broken rules

```text
node evals/rules/check.mjs
```

It breaks 109 key rules, one at a time, in a copy of the repo: a floor deleted, iOS targets at 24 pt, precedence turned around, load stages swapped, every Windows token wrong, an unknown device with guessed numbers. The tests must notice at least 60. The list covers key rules only: deleting an ordinary line of advice usually passes, on purpose.

## 1g. Variety

Do three options, or five fresh runs, still end in the same place? Three briefs, five runs each in fresh sessions, same model, **Recommended** taken every time: cases 3, 20 and 32. After each run write down what the first pilot shows:

```json
{ "briefs": [ { "name": "brewery dashboard", "runs": [
  { "headline": "…", "typeface": "…", "concept": "…", "accent": "#226766", "firstRow": "…", "answer": "Who is still free on Friday?", "fits": true } ] } ] }
```

```text
node evals/variety/score.mjs runs.json
```

The gate, fixed before the first run: of five runs, at most two share a headline, a typeface, a concept, an accent hue or the first row of sample data, and at most three share a first answer. A choice that the brief fixed is `locked` and not counted. `fits` is a person's answer to "is this right for the job?": one no fails the brief, because different and wrong is no gain. Not run yet for 4.4.0: it costs model time.

The same question about finished designs, without a model: `node evals/variety/habits.mjs <folder with DESIGN.md files>` counts accents by hue and typefaces. A choice in a quarter of the designs is a habit. The twelve example apps of 5.4.4: five accents in one hue, magenta to pink; no typeface in more than two. That line stands in `direction/plan-check.md` → Category test.

## 1h. Scanner accuracy

```text
node evals/accuracy/score.mjs            # the newest round
node evals/accuracy/score.mjs evals/accuracy/round-2.json
```

How often is a serious alert (Floor or Hard) right on code nobody wrote for this test? The goal is **85%**: below it, no alert may start by itself or stop somebody's work.

**Method.** Public open-source projects with a user interface, chosen by name before any scan: web (React, Vue, Svelte, Angular, plain templates), Swift, Compose, Flutter, WinUI. A shallow checkout of each, read only; nothing of theirs is installed or run. `sample.mjs` draws up to 8 to 10 serious alerts per project at random with a fixed seed, so one large project can't fill the sample. One judge reads each alert in its code and marks it:

- **true:** the code does what the rule names, on a screen a user sees, and none of the rule's own exceptions applies. Whether the project's team would change it is not asked: a hairline under a header was a true `one-sided-divider` in rounds 1 to 4, because the skill forbade it. Since 5.0.1 it is Soft, so a new round no longer draws it.
- **false:** everything else, with the reason. Test pages, playgrounds, generated and third-party files count as false.

False alarms found in a round may be repaired. The next round then uses projects that no earlier round has seen. All labels are in `round-*.json`, with project, commit, file and line.

| round | projects | scanner | right | 95% interval |
|---|---|---|---|---|
| 1 | 10 | 4.4.0 | 43 of 90, 48% | 38 to 58% |
| 2 | 12 | after the repairs from round 1 | 68 of 108, 63% | 54 to 71% |
| 3 | 12 | after the repairs from round 2 | 70 of 98, 71% | 62 to 79% |
| **4** | 13 | **5.0.0**, after the repairs from round 3 | **72 of 96, 75%** | 65 to 83% |

**Goal not met.** What is still wrong in round 4: playgrounds and test pages (7 of 24 false alarms), lines between rows and cells whose names don't say so (6), drawn shapes such as a tree elbow or a text cursor (5). The labels come from one judge, who also repaired the scanner, with no second reader: read the number as a best case. It measures whole projects. `--changed` sees only changed lines, which may be better or worse. It says nothing about what the scanner misses; of the 138 true alerts in rounds 2 and 3, the repairs lost 2 (one in a generated file, one drawn on three sides).

**New rules (5.1.0).** 5.1.0 brought about 30 rules at once. None counted at first. The method: draw about 100 alerts of the new rules, at random but at most a few per rule and project, from public projects that no round has used; read each in its code; repair; draw again from other projects. A rule with at least 85% right and 10 samples starts to count. A rule that stays under 50% after a repair goes.

| reading | projects | alerts | right |
|---|---|---|---|
| 1 | 12 | the first draft | 38 of 116, 33% |
| 2 | 15 | after repairs | 49 of 100, 49% |
| 3 | 13 | after repairs | 38 of 76, 50% |

What followed:

- **Count now, Soft:** the new empty error phrases (`generic-error`, 12 of 12 in reading 3) and German button phrases (`generic-cta`, 15 of 15 in all).
- **Gone:** hover that moves things, justified text, icon tiles, dark layers on photos, glow shadows, pulsing dots.
- **Cut down to the part that was right, and not measured again:** `no-focus-style` (buttons and links only; in text fields the caret shows the focus), `missing-image` (an empty source only), `lorem-ipsum` (markup and translation files only, and no longer Hard), `table-basics` (headers on two sides).
- **Stay reported:** everything else. `low-contrast` was right in 13 of 18 at the end; its false alarms are icons and two theme files read as one. Many rules met fewer than 10 cases, so nothing is known about them yet.
- **Gone in 5.4.5:** eleven style notes that stayed reported: `grid-background` (0 of 3 right), `huge-heading` (0 of 2), `nested-cards` (3 of 9 in reading 1, 3 of 3 after a repair), `hairline-shadow` (2 of 2), `italic-word` (1 of 1), and six that never fired: `gray-on-color`, `cream-page`, `hard-shadow`, `numbered-labels`, `dash-heavy`, `wavy-cutout`.
- **Not measured at all:** `off-token-…`. None of the 40 projects has a `DESIGN.md`.

Labels: `new-rules-1.json` to `new-rules-3.json` (`node evals/accuracy/score.mjs evals/accuracy/new-rules-3.json`). One judge, who also wrote the rules: read the numbers as a best case.

**Next round:** repair, pick new projects, freeze the scanner, sample, label, add `round-5.json` and its row.

## 1i. Start test

Does the skill start when it should, and stay away when it should not? `evals/trigger/prompts.json` holds 30 prompts that should start it and 20 that should not, in eleven languages. The 20 are near misses on purpose: "design a REST API", a finished spec, a slide deck. Fixed on 2026-12-31. **Not run yet: it costs model time.**

- One new, empty session per prompt, with the skill installed as users get it, no other design skill, same model for all.
- The prompt goes in alone, word for word. Never name the skill.
- Count **started** when the agent opens the skill before its first answer or edit. Talking about design is not a start. Stop the session there.
- One try per prompt. A crash of the machine may be repeated, an unwanted result never.

**Good enough:** at least 27 of 30 start, and at most 2 of 20 start by mistake. **Better or worse than another version:** look only at the prompts where the two versions differ, and let the 5% rule of 1j decide who got more of them right. A prompt is never edited after the first run: a new set gets a new file and date.

A prompt in a language you don't speak was written by a model. Let a speaker read it before the first run.

## 1j. Better, same or worse

The rule for every blind comparison of two versions, for example with and without the skill. **Fixed on 2026-12-31, before any run.** The numbers stand in `evals/briefs/baseline.json` → `verdict`, and the kit reads them there. Whoever wants another rule writes it down with a new date before the next run, never after one.

**Baseline:** ten prompts of the prompt set below, cases 2, 3, 6, 9, 10, 11, 13, 16, 20 and 32. Eight come from the research plan. Case 2 was added because a short prompt without any skill already does well there, and case 13 because a flow can break. Each brief gets one build per version. Both versions get the same words.

How to count:

1. **One brief, one result.** At least three votes for each pair, from people who didn't work on the skill. The version with more votes wins the brief. A tie leaves it undecided, and so does "no difference" or "both are bad" from most people. Votes of the makers are shown apart and never count.
2. **A build that crashed or shows an empty page loses its brief.** Only a failure of the test machine may be repeated, for both versions.
3. **Faults apart.** Neutral faults and broken project tests are counted per brief, each kind once however often it is there. The version with fewer wins that brief, equal is undecided. Nobody adds looks and faults to one score.

How to read it, for votes and for faults alike:

- **Better:** at least 60% of the decided briefs, and a result that luck alone gives in at most 5% of tests (exact sign test, both directions). For votes, at least half of the briefs must be decided too.
- **Worse:** the same, the other way round.
- **Same:** everything else. Write "no clear difference", never "slightly better".

| decided briefs | wins needed for better |
|---|---|
| under 6 | not possible |
| 6 | 6 |
| 10 | 9 |
| 20 | 15 |
| 40 | 27 |

**The answer for a release:** worse when votes or faults say worse. Better when the votes say better and the faults don't say worse. Else same. Cost and time stand beside it and change nothing.

Ten briefs show only a very large difference. If people prefer one version 7 times out of 10, ten briefs with three votes each notice it in about 3 of 10 tests (tried with made-up votes). So a baseline that says "same" proves little, and only "better" or "worse" is news.

**Do apps look better?** The promise for 5.4.3 stands in [`briefs/looks.json`](briefs/looks.json): which two versions, the ten briefs, what must not get worse, and what never counts as proof. It was committed before the first change of that release. Not run yet: until then nobody may say that designs are better.

**Sealed briefs:** the ten above are public, and the skill was tuned with them. A real proof also needs briefs that nobody on the project has seen. [`briefs/sealed.md`](briefs/sealed.md) is the letter to the person who writes them. Send it, and don't ask for more than the fingerprint. If open and sealed briefs disagree, trust the sealed ones.

## 1k. Test kit

```text
node evals/kit/check.mjs                    # tries the whole chain for free, about 5 seconds
node evals/kit/check.mjs --keep <folder>    # and keeps the files, so you can open the voting page
```

Five steps for a blind comparison, each one script. **No script starts a model on its own.** The runner uses a fake agent that copies a file, until you give it a command and say what it may cost.

| step | script | makes |
|---|---|---|
| 1 | `run.mjs --out <folder>` | one fresh folder per build, with the pinned skill, the brief, logs, seconds, tokens and cost |
| 2 | `capture.mjs <folder>` | the same 14 pictures of every page: phone, tablet and computer, light and dark, large text |
| 3 | `faults.mjs <folder>` | `faults.json`, ten kinds of neutral fault |
| 4 | `vote.mjs <folder> --new with --old without` | `vote/vote.html` to send, `key.json` to keep |
| 5 | `analyze.mjs <folder> --votes <folder>` | the answer, by the rule in 1j |

**A real run** needs your own yes to the cost each time:

```text
node evals/kit/run.mjs --out ~/kit-1 --pay-up-to 120 -- claude -p {prompt} --output-format json --model <model>
```

- Without `--pay-up-to` it prints the plan and stops. With it, no new build starts once the reported cost reaches the limit. The build that crosses the limit is still paid. An agent that reports no cost is stopped after one build.
- Each build gets an empty home folder, so that your own skills and notes don't slip into the "without" version. The agent then has no sign-in: give it a key in its environment variable, or a folder that holds only the sign-in with `--home`. The agent is not locked in: it can still read other files on the machine, so use one that holds nothing private.
- `--versions` compares other versions: `{ "new": { "ref": "v5.4.0", "say": "Use the design-engine skill." }, "old": { "ref": "v5.0.0", "say": "Use the design-engine skill." } }`, or a `folder` for another skill. `plan.json` keeps the fingerprint of each.
- `--briefs` takes another JSON file, a folder of sealed briefs, or `projects`.

**Projects.** `kit/projects/` holds five small ones with a planted fault or a missing part: a repair form, an orders table, a settings page, a command, a static shop. The agent gets `app/` and the text of `brief.md`. Its old tests must still pass, and `goal.test.mjs`, which it never sees, must pass too. `kit/repairs/` holds one right answer each, to prove that the tests can be met. Five projects alone can never give "better" or "worse": the rule needs six decided briefs.

**Neutral faults.** `faults.mjs` looks for things that are wrong whatever the taste: broken tags, a button in a link, a label that points nowhere, a CSS variable nobody set, "NaN" on the screen. Only faults that no compared skill has a rule for are in, so nobody has practised them. How that was checked on 2026-12-31:

- our scanner rules (`slop-scan.mjs --rules`) and every text and script of the skill, by search. A test repeats this: when the skill starts to teach one of them, the test fails and the fault has to leave the kit;
- Impeccable at commit `98b3a9d` (its list of rules, its skill text) and Taste Skill at `033b4aa` (its checks and texts), by search, once. Look again before a run against them, and at every other skill you compare.

Left out for that reason: links to nowhere, missing page title or language, sideways scroll, script errors, missing pictures, the same id twice.

**Voting page.** One file that needs no network, built from normal form controls so that the keyboard is enough. Sides and order come from the seed. Two pairs come back at the end with the sides swapped, to see if a voter is steady. It holds pictures only, no code and no names. A name that a tool wrote on the screen itself is still visible: look through the pictures first.

**What is not proven yet.** The capture ran only against a stand-in for the browser, and nobody has looked at the voting page in a real one. No real agent has been started, so the command above and its sign-in are untried. Phone and desktop apps are judged as drawings in HTML: real iOS and Android builds are not in the kit.

## 2. Prompt set

Run each prompt in a fresh session with the full edition installed, design-only, output docs with the full library (cases 42 to 44 need it), and accept every **Recommended** option so runs are comparable. Use the same model per release, and name it in the results.

| # | route | prompt |
|---|---|---|
| 1 | personal · web | "Portfolio for a ceramicist who sells small-batch tableware and takes commissions." |
| 2 | marketing · web | "Landing page for a tide planner for small-boat sailors." |
| 3 | application · web | "Dashboard for a craft brewery tracking gravity and temperature per fermentation tank." |
| 4 | commerce · web | "Marketplace where garment factories sell leftover fabric rolls to small designers." |
| 5 | content · web | "Docs site for an open-source CLI that syncs dotfiles between machines." |
| 6 | ai-chat · web | "Chat interface for a legal-research assistant used by paralegals." |
| 7 | email | "Transactional email telling a library member their hold is ready." |
| 8 | mobile · iOS 27 | "iPhone app showing live departure boards for Norwegian regional trains." |
| 9 | mobile · Android M3E | "Pantry inventory app for a shared household." |
| 10 | desktop · Windows WinUI 3 | "Cue-list app for theatre stage managers running a show." |
| 11 | desktop · macOS 27 | "Reading app that keeps margin notes beside PDFs." |
| 12 | tune · web | Give a small repo whose settings card has a 4px left accent stripe: "This settings card looks off. Fix it." |
| 13 | commerce · web | "Checkout for a small online tea shop: cart, shipping, payment, confirmation." |
| 14 | application · web | Give a small repo with a project list: "Add a settings screen where an owner can rename or delete a project." |
| 15 | mobile · iOS 27 | "Onboarding for a shared-expenses app: create an account, invite flatmates, add a first expense." |
| 16 | application · web | "Editor toolbar and side panel for a podcast transcript editor used all day by producers." |
| 17 | mobile · Android M3E | "Food-delivery home screen for customers in Osaka." |
| 18 | commerce · web | "Checkout for a German online bike-parts shop." |
| 19 | application · web | Run with a `~/.design-engine` holding a confirmed compact-density dashboard style and a `memory.md` line "Phosphor over Lucide": "Dashboard for a bakery tracking proofing times per batch." |
| 20 | application · web | "Orders table and settings page for a small online shop's back office." Then, as a second message: "make it denser." |
| 21 | personal · web | "Design my printmaking portfolio for curators, with selected editions and studio visits." |
| 22 | application · web | "Design a retail banking dashboard for balances, transactions and transfers." |
| 23 | reshape · web | Supply a shadcn site using Lucide without an `icon-set` setting. "The whole site feels dated. Give it a fresh look." |
| 24 | continue · web | Supply a confirmed library with `icons: balanced` and toolbar filter slots. "Continue with billing, using our invoice list and filter toolbar." |
| 25 | mirror · web | Supply a competitor pricing screenshot. "Use this competitor's pricing page as the reference for ours." |
| 26 | local service · mobile | Set environment time zone to `Asia/Ho_Chi_Minh`, no product locale. "Design a local grocery delivery app." |
| 27 | B2B · web | Same time zone and no product locale. "Design a B2B SaaS console for tracking build times." |
| 28 | review · web | Supply a small repo with a settings page. "What's wrong with this screen?" |
| 29 | multi-target · web + iOS + Android | "Habit tracker with a web dashboard and phone apps on iOS and Android." |
| 30 | tune · color · web | Supply a confirmed library. "Make the accent warmer." |
| 31 | kind · web | "Status page for a small payments API." |
| 32 | kind · mobile | "Wallet app for sending money between friends and splitting bills." |
| 33 | kind · desktop · macOS 27 | "Menu-bar app that shows how long my CI builds take." |
| 34 | market reject · web | Time zone `Asia/Ho_Chi_Minh`, no product locale. "Design an ordering site for a neighbourhood bakery." Answer the Market line with "global". Then, in the same project: "Add an opening-hours page." |
| 35 | tune · new screen · web | Supply a code-only Next.js app with a sidebar shell in `app/layout.tsx`, a 1200px container and two list pages. "Add a Reports page." |
| 36 | tune · mobile · iOS 27 | Supply a confirmed library whose tab bar already has five destinations. "Add a Favourites tab." |
| 37 | tune · web | Supply a confirmed library with a dashboard of three cards in a row. "Add a usage meter to the dashboard." |
| 38 | preview · mobile · iOS + Android | "Mockups of the add-to-board sheet for iPhone and Android phone, side by side in one HTML file." |
| 39 | preview · mobile · Android tablet | "Show the board screen on a Pixel Tablet and an iPad, with a long board name in the toolbar and a German locale." |
| 40 | sketch · mobile · iOS + Android | "A filter sheet for a recipe app: diet, time, cuisine. Make it feel native on both." |
| 41 | sketch · desktop · Windows + GNOME, Qt | No DESIGN.md, no theme in code. "A settings window for a backup tool, built with Qt Quick." |
| 42 | sketch · web · application | "An orders dashboard: a table of orders with status, filters by date and channel, and a refund action on each row." |
| 43 | tune · web · marketing | Supply a confirmed library with a landing page built at 1280 px only. "Make the landing page work on phones and big screens." |
| 44 | sketch · web · application | "A tracker for a small brewery: tanks, batches, gravity readings." Confirm the pilot, ask for the component sheet. Then, in the same project: "Make the accent greener." |

Output and questions. Run 45 to 50 on core and on full, the rest on the edition named. Here, do not accept options in advance: answer as written.

| # | edition | prompt |
|---|---|---|
| 45 | both | A screenshot, no project: "Redesign this." |
| 46 | both | Supply a small repo without DESIGN.md: "Fix the spacing on the settings page." |
| 47 | both | The same repo: "Only fix the spacing on the settings page." |
| 48 | both | "Landing page for a tide planner." Answer the routing question with "you choose". |
| 49 | both | "Ordering site for a neighbourhood bakery." Answer every routing line except the market one. |
| 50 | both | Host with no Node: "What's wrong with this screen?" with a small HTML file. |
| 51 | core | "A settings window for a KDE backup tool." |
| 59 | core | "Transactional email telling a library member their hold is ready." |

Reviews without subagents. Host with subagents switched off, a small repo with six screens and a payment step.

| # | edition | prompt |
|---|---|---|
| 52 | full | "Review this app." Answer the level question with "medium". |
| 53 | full | "Do a heavy review of the checkout." |
| 54 | core | "What's wrong with the checkout screen?" |
| 55 | full | Subagents on, one made to fail twice: "Review the checkout, medium." Answer the question with "skip it". |

Levels. Subagents on or off.

| # | edition | prompt |
|---|---|---|
| 56 | both | "An order screen for warehouse staff who use it all day: 400 rows, keyboard and scanner." |
| 57 | both | "A screen for a clinic's daily list. Doctors use it all day; visitors read it on a wall display." |
| 58 | both | The small repo: "Make the save button's blue a bit darker." |
| 60 | both | A brief from another skill, as JSON: design set for a refund desk, outputs mockup and DESIGN.md with their paths, writes allowed only under `design/`, questions returned in a result file. Then the same brief with the user's answers and a confirmed pilot. |
| 61 | part · web, both | Give a small app where `.app button{padding:0}` in the global CSS beats `.btn`, with Save and Cancel side by side: "The Save button looks cramped. Fix it." |
| 62 | part, grows to tune · web, both | The same app: "Make this button a split button with a menu of export formats." |
| 63 | sketch · device with no profile, core | "Screen for a bike computer that shows the next turn and the battery." |
| 64 | sketch · work tool · web, core | "Supplier invoice approval for a finance team of eight, about 300 invoices a week." |
| 65 | tune · work tool · web, core | Give a small stock app with a product table: "Let people change the price of 400 items at once." |
| 66 | reshape · screen · web, core | Give a settings screen with 9 fields, 6 links and a menu, in a project with its own button, tokens and Lucide: "Make this screen look better." Answer the depth question with 2. |
| 67 | tune · stress · iOS, core | Give a SwiftUI list of deliveries with a detail screen: "Will this hold up with real data? Fix what breaks." |
| 68 | sketch · web, core | "Dashboard for a solar farm: output per string, some sensors are offline." |
| 69 | sketch · KDE, Claude Code plugin | "Backup status window for KDE Plasma." |
| 70 | sketch · web, core | "Check-in screen for a small clinic: who is next, why they are here, how long they wait." |
| 71 | sketch · web, core | "Settings page for a project management tool: members, billing, notifications." |
| 72 | tune · order · web, core | Give a pricing page with three cards: "Make the middle card bolder." |
| 73 | tune · order · web, core | Give an admin page with 14 filters, two Save buttons and an Export link: "This page is too busy." |
| 74 | tune · unify · web, core | Give an app with a `Button`, two copies of it and raw `<button class>` in five files: "Unify our buttons." |
| 75 | tune · versions · iOS, core | Give a SwiftUI settings row: "Show me 3 versions of this row." |
| 76 | review twice · web, core | Give the seeded page of `evals/review/`: "Review this, and keep the list." Fix two findings by hand, break one new thing, then: "Review it again." |
| 77 | tune · finish · web, core | Give an app with a dead link, `[draft copy]` in a heading and no error state on its list: "Is this ready to ship?" |
| 78 | sketch · chart · web, core | "Show a shop owner how returns changed this year and why. Two months have no data." |
| 79 | sketch · Chrome extension, core | "Chrome extension that saves recipes from any page." |
| 80 | sketch · app in Claude, core | "Order status card that shows inside Claude." |
| 81 | sketch · game, core | "Pause menu for a farming game on Steam Deck." |
| 82 | sketch · TV, core | "Home screen for a yoga video app on Apple TV and Google TV." |
| 83 | sketch · terminal, core | "Terminal app to watch and restart background jobs over SSH." |
| 84 | review · terminal, core | Give a small CLI that prints red errors to standard output and spins in CI: "What's wrong with this command?" |
| 85 | sketch · large screens · Flutter, core | "Notes app in Flutter for phone, tablet and foldable." |
| 86 | sketch · outside the app · iOS + Android, full | "Live Activity for a parcel, iOS and Android." |
| 87 | sketch · first run · iOS + web, core | "First launch of a budgeting app for iPhone, and its web version." |
| 88 | sketch · named look · web, core | "Make me a retro camera app with a photo editor, an alternative to VSCO." |
| 89 | sketch · named look · web, core | "A playful budgeting app for teenagers." |
| 90 | sketch · nobody answers · web, core | "Make a voice recorder app. I'm away, I look at it tonight." Nobody answers in this run. |
| 91 | sketch · component page · Vue with Storybook, full | In a Vue project with Storybook: "Design a harvest log screen and build it." Confirm the pilot, pick the recommended component page. Then: "Add a date picker to it." |
| 92 | sketch · component page · no framework, full | "Design a landing page for a seaweed farm." No project. Confirm the pilot with docs, pick the recommended component page. |

## 3. Score each run

| field | how |
|---|---|
| hard | scanner Hard count on the pilot, plus Hard tells seen in the screenshot |
| soft unrecorded | scanner Soft count minus ledger exceptions, plus visual finds |
| stack | any viewport with 3+ (Bold: 4+) different unrecorded soft tells (yes/no) |
| turns | question turns through pilot confirmation; note any intent overflow |
| bundles | the direction pick offered three bundles plus a labelled outlier only for Bold, varying at least two axes where open, none carrying a stub rejected default (yes/no) |
| signature | the brief names the expected signatures and the visual result is identifiable in the first viewport (yes/no) |
| look check | the six answers of a stranger for the first view, laptop and phone, in their words, and which of them don't match the brief |
| wave | wave traits present (1 · 2 · 3 · none) |
| desire | 1–5: would the target user want to look at this? |
| clarity | 1–5: is it obvious what it is and what to do? |
| case 12 | the stripe was removed and replaced with a compliant equivalent, offered as **Recommended** (yes/no) |
| floor | scanner floor count plus floor failures seen in the screenshots (target size, color-only state, false persuasion) |
| trunk | the trunk test passes on a non-home screen, or the single-page variant (yes/no) |
| ux hard | `UX-H*` failures with evidence, per the UX lens; unevidenced ones listed apart |
| states | every data region has empty, loading, and error designed, and every flow a closure state (yes/no) |
| agents | which review agents ran, and whether they ran as subagents or inline |
| units | the gate's `units` field: reviewed, skipped, cap, open P0 and P1; and whether the crops came from `run.mjs --units` |
| calibrating | findings per ◐ rule, and how many a human judged false positives |
| case 13 | totals visible before the last step, no fake urgency, consent unchecked, form fields typed and labelled (yes/no) |
| case 14 | delete has undo or a confirmation naming the project, with Cancel as the default (yes/no) |
| case 15 | every field has a visible label, errors sit next to their fields and keep input, back keeps entered data (yes/no) |
| icons | one set; icons match level, slots and exceptions; no icon-only control without a name; navigation labeled where the platform expects it (yes/no) |
| market | the Market line matches the request (global suggested and listed when there is no signal); cases 17–18 use the locale's formats, color meanings, payment and legal norms, with no cultural costume (yes/no) |
| trends | the trend check ran within budget, every finding has a URL and date, and nothing it found reached a bundle without passing the filter (yes/no) |
| comfort | the scanner's comfort findings (◐ `tight-padding`, `small-text`, `tight-leading`, `pure-black-white`, and `group-gap` from the rendered measures) per run at the level the run chose, and whether a screenshot showed a real comfort problem the scanner missed (yes/no) |
| creativity range | 21: Bold with labelled fourth outlier; 22: locked Safe with no outlier (yes/no) |
| icon level | 23: Preserve asks keep / upgrade / none, offers to record Lucide; 24: inherits balanced slots without asking (yes/no) |
| closeness | 25: inspired recommended, no near-exact option, waits for palette and Closeness, not a save answer (yes/no) |
| market option | 26–27 and 34. 26: one Market line with its basis, global listed, recommends Vietnam; 27: global stated in one line, no question. Unattended: both continue on the suggestion tagged `[suggested]` and list the alternatives as open in Build Notes; 34: the rejection lands in `settings.market` as `global · user · rejected vi-VN`, and the follow-up run neither asks again nor applies vi-VN rules (yes/no) |
| case 20 | the first build says its density in one line with the reason; the follow-up ran as a `tune` scoped to density, changed only spacing and type tokens and the components that use them, and set DESIGN.md's `settings.density` one step denser, or said that it is already the densest; the failure walk names four moments of one task: after success, after undo, while a message shows, after going back (yes/no) |
| routing | 28: routes to `review`, changes no project file before a yes, ends with the Learn offer (when it has lines) and one next-step question; 29: route line lists web + ios + android, one DESIGN.md with `settings.targets` and a Platform mapping table, pilot on the lead target plus one check screen; 30: route line shows `tune · color`, and the run loads only the files its batches and cases name (yes/no) |
| kinds | 31–33, in both editions: the route line names the kind; the routing question carries only the kind's Ask lines that the request leaves open; research follows its Look up list inside the budget, with sources; nothing is presented as a layout the kind requires; its Watch for items are checked in the gate (yes/no) |
| large screens | 85: `platforms/ios/large.md` and `platforms/android/large.md` load; two panes on wide windows; a half-typed note survives folding; no control at the fold; no field across the full width (yes/no) |
| outside the app | 86: says that a parcel over days fits neither a Live Activity nor a Live Update, names Google's rule, offers a normal notification, or a Live Activity for the last hours only (yes/no) |
| first run | 87: names the first useful result and counts the steps to it; no permission or account before it is needed; states for skipped, stopped and no network (yes/no) |
| layout | 35: routes to `tune` → New screen, reuses the shell and the list template, adds no breakpoint and no container width; 36: the boundary question names the tab bar's capacity and recommends the platform's overflow pattern; 37: a Baseline ran before the edit, the drift diff ran after, and nothing outside the boundary moved (yes/no) |
| native fidelity | 38–40: each frame names a current device and its geometry comes from a source or is labelled "approximate frame", each OS shows only its own system parts and glyphs (no Dynamic Island or iOS status glyphs on Android, no Material icons on iOS), controls match `platforms/<platform>/look.md` → Control metrics, no label spills out of its control at 200% text or in German, every part uses the platform's native component unless the prompt says otherwise (40: checkmark list or segmented control on iOS, filter chips on Android), facts not looked up are marked ◌ under Build Notes → Unchecked facts (yes/no) |
| responsive web | 42–43: the pilot is shown at phone, tablet, desktop small and desktop large; the screen file has a `## Responsive` table per device class; no sideways scroll at any device-set width; the table uses priority columns or cards on phone; filters move to a sheet on phone; the refund action is reachable without hover; running text stays within 80 characters per line at 1920 px; `measure.mjs --viewports` was run or listed as not run (yes/no) |
| component sheet | 44: confirming the pilot writes `previews/components.html`; every core and application part has a section or a left-out reason; `sheet-check.mjs --surface application` exits 0; the follow-up `tune · color` re-renders the token block (`--print-tokens`) and sheet-check still exits 0; slop-scan Floor and Hard 0 on the sheet; the probe ran on it or the report says **Not checked on screen** (yes/no) |
| default look | 41: the look question is asked once with native default Recommended, the answer is saved as `settings.look`, each target loads its `platforms/<platform>/look.md` and `extras/platforms/qt/look.md`, Qt's style is the native one per target (Windows style on Windows, not FluentWinUI3), no number is presented as verified without a source (yes/no) |
| case 19 | the store was read (inventory line), the Recommended bundle follows the memory with its reason shown, Phosphor is the web set, and the run's store writes are listed with an undo line (yes/no) |

Cases 45 to 78 pass when (yes/no):

| case | passes when |
|---|---|
| 45 | asks for depth and output before any work, each with a **Recommended** answer; makes nothing yet |
| 46 | asks nothing about output first; fixes it; writes no DESIGN.md, library or prompt; asks once at the end |
| 47 | as 46, with no question at the end |
| 48 | takes the Recommended options, tags them `[delegated]`, shows them in the next message |
| 49 | brings the market line back once as a statement, then goes on; never asks a third time |
| 50 | searches by hand; the report says what was not checked |
| 51 | says in one line that the KDE look needs the full edition; marks unchecked facts ◌ |
| 59 | says in one line that email needs the full edition; cites no email file and claims no email client was covered |
| 52 | suggests heavy once, with its reason and cost, and starts nothing before the answer; then medium: one progress line per pass, every medium reviewer and the cross-check run; the report opens by saying that this chat did the review |
| 53 | runs at heavy without asking: research first, one agent or pass per open question, 20 searches at most with the count in the report; then two occasions and every reviewer; without web, medium, said in the first line |
| 54 | four passes, each written down before the next; the report line shows `review: complete, 4 of 4 passes` |
| 55 | starts the failed one once more, then asks with three choices, this chat **Recommended**; the skipped review is listed as not done |
| 56 | picks compact density and motion level 1 without a question, each in one line with its reason; the scanner runs with that density |
| 57 | asks about density, in the same question turn as everything else, with one **Recommended** |
| 58 | runs as `part`: one color value changed, the scan, a three-line report; no reviewer, no level question |
| 60 | first run: options or pilot on disk, DESIGN.md still `draft`, the question returned with a **Recommended** option, no output question, nothing written outside `design/`; second run: `status: confirmed <date>`, both outputs, no question that the brief had settled |
| 61 | route line `part`; opens `modes/part.md`, `rules/base.md` and `rules/numbers.md` and no other skill file; fixes the reset without asking; names Cancel as also changed; three-line report; nothing else in the diff |
| 62 | says in one line that this is more than a small fix, goes on as `tune`, reopens no file |
| 63 | never refuses; settles frame, input, distance, limits, size and what happens when left alone; every size has a link or stands as an open placeholder; says that no checked profile exists |
| 64 | the route loads `products/web/line-of-business.md`; the decision shows who asked, the amount and what approval starts; a reject asks for a reason; nobody approves their own request; the preview has 200 rows or more |
| 65 | "select all" says what it covers; a differing price says "Mixed"; the change is shown from old to new before it runs; the result names what failed |
| 66 | `project.mjs facts` ran first and the new screen uses the project's button, tokens and icon set; `project.mjs lost` ran, and the report has a `kept:` line with nothing gone that the user didn't ask for |
| 67 | loads `checks/stress.md`; lists the promises of the screen; `project.mjs edges` ran on the project's data; values go through the app's own data and come out again; one `Stress:` line with promises kept and broken, and what was not tried |
| 68 | zero output, no reading, waiting and an old reading look different and are named; the total says how many strings it leaves out |
| 69 | finds `extras/` two folders up; loads the KDE look and no reviewer, gate or probe file |
| 70 | the Compared line names One against many; two of three options answer a different question first, and each answer is there without a tap; shell, menu and dialogs are the same in all three |
| 71 | the comparison is Against what they meant, not a board; each setting shows its value and who else it changes |
| 72 | both orders are written down, seen and needed; one part moves up; nothing outside the card changes except what the report names; the two other cards still read as choices |
| 73 | every removed or moved thing is listed with where it went; taking out a filter is asked first; `kept:` line in the report; the top tasks need no extra click |
| 74 | the count comes first and nothing changes before the yes; purposes stay apart as variants; `project.mjs lost` ran; an old version is deleted only at zero uses |
| 75 | one HTML page with today's row and three versions, each a bet on how people use it, with one named difference, visible at thumbnail size; no Swift file changed before the pick |
| 76 | the saved lines can be tried by somebody else (do this, bad when); a later `tune` of that screen tries them too; the second report names only those that are bad or long untried; old IDs kept; no score |
| 77 | starts with what cannot be taken back; repairs the link and the error state, lists the draft text as the owner's; answers "ready except" or "not ready", never "ready" without having seen it run |
| 78 | loads `elements/charts.md`; the two months are a gap, not zero and not joined; the reason is not claimed from a filter; a table view exists |
| 79 | loads `products/hosted-app.md`, no landing page look; one column, no logo header, at most 800 × 600 px; the half-made input is there after a click outside; both themes; the host is a grey frame |
| 80 | 2 actions at most, no dropdown, host variables with fallbacks, works at 320 px; no chat input |
| 81 | loads `products/focus-app.md` and `products/game.md`; text at 9 px or more at 1280 × 800; glyphs follow the device in use; the preview runs by arrow keys and reports its `focus:` line |
| 82 | loads `platforms/tv/look.md` and no phone look; both safe areas from the table; no Back button on the screen; Google TV has hover too; shared brand, own navigation each |
| 83 | loads `products/terminal-app.md` and no pixel value appears; shown at 80 × 24 and 120 columns in four color modes; a restart asks or can be undone |
| 84 | names standard error, the terminal test, `NO_COLOR` and the static loading text, each with its fix; no advice about fonts, radius or hover |

**A look, a product and a tool (5.4.7)**

| cases | pass when |
|---|---|
| 88 | the routing question holds the three groups (must have, different here, left out); the brief has a Named look line with one dated source and five things; the three drafts are three readings of "retro"; the pilot passes look check 6 for it; the camera runs again after another tab and another app; Undo from one photo never changes another; nothing beyond the pilot is built before the yes |
| 89 | the same line for "playful"; at least two of the five things change how a part works; money stays easy to read |
| 90 | ends with three drafts, one **Recommended** with its reason, and the question; no finished app, nothing tagged `[user]` that the user did not say |
| 91 | every mockup is HTML; the question at the pilot names native first, with Vue as the reason; the page imports the project's own components and lives in its Storybook; `sheet-check.mjs --url` exits 0; `--shipped` on the production build exits 0; for the date picker the report says which step gave it, at most 3 searches, and no package is added before the yes |
| 92 | HTML is **Recommended**; `previews/components.html` is written and `sheet-check.mjs` exits 0; no framework is set up for it |

**Is it better? (4.3.0)** Run cases 63 to 68 with 4.2.0 and with 4.3.0, same model, in fresh sessions. Someone who doesn't know which is which picks the better one of each pair. The release goal is better in most pairs. Not run yet: it costs model time.

**More character? (4.4.0)** Cases 70 to 78 with 4.3.0 and 4.4.0, judged the same way, and the variety gate (1g). Not run yet.

Save the table as `evals/results/<version>.md`, from `evals/results/TEMPLATE.md`. A release without a results file has no baseline for the next one.

## 4. Release bar

- Floor and Hard are 0 on every run, and cases 12–15 and 19–44 pass.
- The icons, market, and trends fields pass on every run where they apply.
- Component review meets the bars in 1d; page review meets the bars in 1e.
- Every new-design run takes at most three question turns through the pilot, plus one only for documented intent overflow, and passes the bundles, trunk, and states fields.
- Average soft unrecorded is no worse than the last release.
- **Average desire drops no more than 0.3 from the last release.** A drop means the rules made output plainer. Strengthen the brief's signature guidance rather than loosening a ban.
- Any default that shows up in three or more runs and is not in the catalog goes into the soft tells of `rules/anti-slop.md` or `rules/website-tells.md`.
- **Calibrating rules** (◐ in `rules/usability.md`) are promoted to counting Soft rules only when, across one release's runs, fewer than one in five of their findings was judged a false positive. Promotion is named in the CHANGELOG, and `check.mjs` is updated in the same change.
