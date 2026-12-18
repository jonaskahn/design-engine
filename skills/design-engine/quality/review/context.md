# Reviewer context

Every page reviewer judges the screen against its user, purpose and system, not against rules alone. A screen can pass every rule and still fail the person it serves. The builder fills one packet per screen; each reviewer gets it as `{context}`.

## Fresh start

- **New agent per reviewer, per round.** Empty context; never reuse an agent from round 1 in round 2.
- **Packet, never reasoning.** Only the packet and the brief's listed inputs: not the conversation, the build reasoning, the plan or other reviewers' findings.
- **Complete enough to judge alone.** A reviewer that needs the builder's explanation means the packet is short a line. Fix the packet, not the reviewer.

## Packet

About 600 words of text, plus the captures. Each line carries its origin tag (`core/rules.md` → Origin tags).

```text
Context — <product> · <screen> · strictness: <level> — <reason>
User      who; skill (novice | intermediate | expert); setting (desk, on the move, shared screen, interrupted); device and input
Purpose   this screen's job; top 3 tasks in frequency order; what failure costs the user (money, time, data, trust, safety)
System    flow before, this screen, after; entry and exit; business rules visible here (limits, statuses, permissions); data states this screen reaches
Design    DESIGN.md and ledger (locked decisions, recorded exceptions); signature; captures list (styled, blurred, grayscale, error, empty, every width and theme)
Look      native targets: <look> [source] · scope · own system: <path> · evidence: E<n>
Checks    scan and probe findings on this screen, to confirm or refute, never to restate
```

## Sources

| line | from | else |
|---|---|---|
| User | brief Posture and Market lines; `settings.targets`; device set (`apps/web/responsive.md`, platform files); the request | `[assumed]` one line |
| Purpose | brief Job and Tasks; the screen file's Purpose and Tasks (`templates/library-files.md` → screens/<name>.md) | `[assumed]` one line |
| System | the screen file's Entry, Wayfinding, Content and data, States; Screens index neighbours; components' Behavior | `[assumed]` one line |
| Design | DESIGN.md, ledger, brief Signature; gate captures (`quality/gate.md` → 3. Look) | `unknown` |
| Look | `quality/review/native.md` → Look reading, Evidence levels | `[assumed: <signals>]` |
| Checks | gate steps 1 and 2 | none |

- **Never invent intent.** A missing line is `[assumed]` with the reading, or `unknown`. `core/ask.md` → Intent or craft still holds.
- **Assumed lines weigh less.** A finding resting only on an `[assumed]` line is at most P2, marked *assumed*. The report lists every assumed line so the user can correct it.
- **One packet, many reviewers.** A brief may drop lines it names (the UX lens drops signature and boldness). It never adds the builder's reasoning.

## Strictness

Review effort follows what failure costs the user. Pick the highest level that applies.

| level | when | changes |
|---|---|---|
| standard | content, marketing and personal pages; a restyle with no flow change | `quality/gate.md` → Severity as written |
| strict | application surfaces; any screen that takes input; a `tune` that changes a flow, form or navigation | every pass cites evidence; P2 and P3 cap rises to 8 per reviewer |
| critical | money (pay, transfer, price, refund); health; personal or legal data; destructive or irreversible actions; sign-up, onboarding, first run; the screen that serves the brief's Job | strict, plus the three rules below |

**Pick:**
1. The builder reads the Purpose line and the screen's tasks, picks the level and writes it with its reason in the packet header.
2. `settings.review` in DESIGN.md (`standard`, `strict`, `critical`) is a minimum. Stakes raise the level above it, never below.
3. A level the user names for a run wins for that run, either way. Build Notes record it.
4. Component reviewers take the screen's level on their target card (`quality/review/component.md` → Target card).

**Critical rules:**
- **Argue against first.** Before any verdict, the reviewer writes the strongest case that this screen fails its user on a top task, in at most five sentences. Each claim is then checked on the captures: what holds becomes a finding, the rest is listed as dropped.
- **No pass without evidence.** A pass names what was checked and where: capture region or probe node. A rule not checked is `not checked`, never a pass.
- **Task-path promotion.** A P2 that slows or confuses a step of a top task counts as P1 and blocks the gate. P3 never promotes.
