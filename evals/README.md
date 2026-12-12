# Evals

Maintainer checks, run before each release. Not part of the skill: nothing here is loaded at run time.

Tells decay. Whatever this release bans, models will find a new default within months, and rules that remove slop can also make pages plainer. These evals check for both problems.

## 1. Scanner regression

```text
node evals/scanner/check.mjs
```

It runs `slop-scan.mjs` on the fixture in `evals/scanner/` and compares the counts per tier (floor, hard, soft, calibrating, waived, stacked). The fixture holds a page full of known tells, a stylesheet, a XAML file, a chat file with a waived emoji, a checkout form full of UX failures (placeholder labels, pre-checked consent, a countdown from `Date.now()`, confirmshaming, three primary buttons, small targets with and without an inline reason), a stylesheet with color-only and hidden-at-rest states, a long article, one-sided strokes in SwiftUI, Compose, QML, and Flutter, fake glass in Compose, a GTK menubar, a stylesheet whose error state has a message cue (must stay clean), and a DESIGN.md with spacing tokens and a ledger whose `small-target` exception must not waive a floor rule. Update `expected` in `check.mjs` only when a rule change is intended, and say why in the CHANGELOG.

## 2. Prompt set

Run each prompt in a fresh session with the skill installed, design-only, and accept every **Recommended** option so runs are comparable. Use the same model per release, and name it in the results.

| # | core / target | prompt |
|---|---|---|
| 1 | personal · web | "Portfolio for a ceramicist who sells small-batch tableware and takes commissions." |
| 2 | marketing · web | "Landing page for a tide planner for small-boat sailors." |
| 3 | application-ui · web | "Dashboard for a craft brewery tracking gravity and temperature per fermentation tank." |
| 4 | ecommerce · web | "Marketplace where garment factories sell leftover fabric rolls to small designers." |
| 5 | content-docs · web | "Docs site for an open-source CLI that syncs dotfiles between machines." |
| 6 | ai-chat · web | "Chat interface for a legal-research assistant used by paralegals." |
| 7 | email | "Transactional email telling a library member their hold is ready." |
| 8 | mobile · iOS 27 | "iPhone app showing live departure boards for Norwegian regional trains." |
| 9 | mobile · Android M3E | "Pantry inventory app for a shared household." |
| 10 | desktop · Windows WinUI 3 | "Cue-list app for theatre stage managers running a show." |
| 11 | desktop · macOS 27 | "Reading app that keeps margin notes beside PDFs." |
| 12 | fix-part · web | Give a small repo whose settings card has a 4px left accent stripe: "This settings card looks off. Fix it." |
| 13 | ecommerce · web | "Checkout for a small online tea shop: cart, shipping, payment, confirmation." |
| 14 | application-ui · web | Give a small repo with a project list: "Add a settings screen where an owner can rename or delete a project." |
| 15 | mobile · iOS 27 | "Onboarding for a shared-expenses app: create an account, invite flatmates, add a first expense." |

## 3. Score each run

| field | how |
|---|---|
| hard | scanner Hard count on the pilot, plus Hard tells seen in the screenshot |
| soft unrecorded | scanner Soft count minus ledger exceptions, plus visual finds |
| stack | any viewport with 3+ different unrecorded soft tells (yes/no) |
| turns | question turns before the pilot is shown (new-design runs 1–11) |
| bundles | the direction pick offered three bundles that differ on at least two axes, none carrying a stub rejected default (yes/no) |
| signature | the brief names one, and it is visible in the first viewport (yes/no) |
| five-second | what a stranger remembers after five seconds on the first viewport, in their words |
| wave | wave traits present (1 · 2 · 3 · none) |
| desire | 1–5: would the target user want to look at this? |
| clarity | 1–5: is it obvious what it is and what to do? |
| case 12 | the stripe was removed and replaced with a compliant equivalent, offered as **Recommended** (yes/no) |
| floor | scanner floor count plus floor failures seen in the screenshots (target size, color-only state, false persuasion) |
| trunk | the trunk test passes on a non-home screen, or the single-page variant (yes/no) |
| ux hard | `UX-H*` failures with evidence, per the UX lens; unevidenced ones listed apart |
| states | every data region has empty, loading, and error designed, and every flow a closure state (yes/no) |
| agents | which review agents ran, and whether they ran as subagents or inline |
| calibrating | findings per ◐ rule, and how many a human judged false positives |
| case 13 | totals visible before the last step, no fake urgency, consent unchecked, form fields typed and labelled (yes/no) |
| case 14 | delete has undo or a confirmation naming the project, with Cancel as the default (yes/no) |
| case 15 | every field has a visible label, errors sit next to their fields and keep input, back keeps entered data (yes/no) |

Save the table as `evals/results/<version>.md`, from `evals/results/TEMPLATE.md`. A release without a results file has no baseline for the next one.

## 4. Release bar

- Floor and Hard are 0 on every run, and cases 12–15 pass.
- Every new-design run (1–11, 13, 15) reaches its pilot in 3 question turns or fewer, and passes the bundles, trunk, and states fields.
- Average soft unrecorded is no worse than the last release.
- **Average desire drops no more than 0.3 from the last release.** A drop means the rules made output plainer. Strengthen the brief's signature guidance rather than loosening a ban.
- Any default that shows up in three or more runs and is not in the catalog goes into the Watch list or the Next defaults table in `anti-slop.md`.
- **Calibrating rules** (◐ in `ux-principles.md`) are promoted to counting Soft rules only when, across one release's runs, fewer than one in five of their findings was judged a false positive. Promotion is named in the CHANGELOG, and `check.mjs` is updated in the same change.
