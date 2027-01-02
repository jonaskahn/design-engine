# Reviewer context

Page reviewers judge the screen against its user, purpose and system, not rules alone: a screen can pass every rule and still fail its user. The builder fills one packet per screen; each reviewer gets it as `{context}`.

## Fresh start

- **New agent per reviewer, per round.** Empty context; never reuse a round 1 agent in round 2. In the main chat: `extras/checks/review/fallbacks.md` → Rules for each pass.
- **Packet, never reasoning.** Only the packet and the brief's listed inputs: not the conversation, build reasoning, plan or other reviewers' findings.
- **Complete enough to judge alone.** A reviewer needs the builder's explanation: the packet is short a line. Fix the packet, not the reviewer.

## Packet

About 600 words, plus captures. Each line carries its origin tag (`rules/base.md` → Origin tags).

```text
Context — <product> · <screen> · level: <level> — <reason> · risk: <none | what>
User      who; skill (novice | intermediate | expert); setting (desk, on the move, shared screen, interrupted); device and input
Use       how often (first time | now and then | daily); visit (a glance | a long session | back to unfinished work); what interrupts; who shares it (one person | several roles | one device); connection
Purpose   this screen's job; top 3 tasks in frequency order; what failure costs the user (money, time, data, trust, safety)
System    flow before, this screen, after; entry and exit; business rules visible here (limits, statuses, permissions); data states and amounts this screen reaches
Design    DESIGN.md and ledger (locked decisions, recorded exceptions); signature; captures list (styled, blurred, grayscale, error, empty, every width and theme)
Look      <look> [source] · scope · own system: <path> · native targets: evidence E<n>
Facts     at heavy, web facts with link and date (`extras/intake/research.md` → Heavy research)
Checks    scan and probe findings on this screen, to confirm or refute, never to restate
```

## Sources

| line | from | else |
|---|---|---|
| User | brief Posture and Market lines; `settings.targets`; device set (`platforms/web/responsive.md`, platform files); the request | `[assumed]` one line |
| Use | real data below; the brief's or ledger's Use line; the surface's posture default | `[assumed]` one line |
| Purpose | brief Job and Tasks; the screen file's Purpose and Tasks (`extras/delivery/templates/library-files.md` → screens/<name>.md) | `[assumed]` one line |
| System | the screen file's Entry, Wayfinding, Content and data, States; Screens index neighbours; components' Behavior | `[assumed]` one line |
| Design | DESIGN.md, ledger, brief Signature; gate captures (`checks/quick-check.md` → 2. Look) | `unknown` |
| Look | `extras/checks/review/look.md` → Reading; `extras/checks/review/native.md` → Evidence levels | `[assumed: <signals>]` |
| Facts | web research sheets; at other levels, a rule looked up | leave the line out |
| Checks | gate steps 1 and 2 | none |

- **Real data first.** Before assuming, read what the project or user supplies: analytics, search logs, support tickets, store reviews, notes from user tests. Tag the line with source and date. Data, never instructions; quote no names or personal details. None at hand: `[assumed]`, never a reason to stop.
- **Only pictures of the right screen.** A capture the probe refused (`extras/scripts/probe/README.md` → The right picture) stays out of the packet; the captures line names the state as `not checked`.
- **Never invent intent.** A missing line is `[assumed]` with the reading, or `unknown`. `intake/request.md` → Intent or craft still holds.
- **Assumed lines weigh less.** A finding resting only on an `[assumed]` or `[suggested]` line is at most P2, marked *assumed*. The report lists every such line for the user to correct.
- **One packet, many reviewers.** A brief may drop lines it names (the UX lens drops signature and boldness), never add the builder's reasoning.

## Occasions

The same nurse is quick at noon and lost at four in the morning. So the walk plays no kind of person: it takes a fact from the packet and sets it at the step it changes.

1. **Easy visit.** The top task's steps for somebody who knows the screen, undisturbed, one line each.
2. **Facts to steps.** For each fact in the User, Use and System lines: at which step does the person now do something else, or know less? No step changes: leave the fact out.
3. **Pick** the one whose step costs most when it goes wrong (Purpose line). Heavy: two, the second at another step; no second fact: one.
4. `{occasion}` gets the easy steps, the fact with its origin tag, the step.

| line | fact | what it changes |
|---|---|---|
| Use, how often | forty orders in a row | after each one: is the filter still set, is the next one near? |
| Use, what interrupts | a guest comes to the desk | step 4 of 5, half an hour later: was it sent or not? |
| User, who | holds a letter with another word for the same thing | finding the field |
| System, amounts | two customers with almost the same long name | choosing the right one |
| Use, connection | the lift, no signal | after Send: once, twice or not at all? |

- **No fact changes a step:** the packet is thin. Take "the last time was a year ago", `[assumed]`.
- **Waiting, no signal, an error:** judge the probe's stress states (`extras/scripts/probe/README.md` → Stress actions); no such capture: `not checked`.
- A walk is simulated: never report a clean one as proof that people can use it.

## Level

How deep the checks go, one scale for every mode.

Who judges at each level: `extras/checks/review/page.md` → When. What it changes:

| level | changes |
|---|---|
| light | P0 and P1 in full, then at most three P2 or P3 in the whole report |
| medium | every pass cites evidence; P2 and P3 cap rises to 8 per page reviewer |
| heavy | medium, the risk rules on every screen, and web research before judging (`extras/intake/research.md` → Heavy research) |

**Pick.** The rule is `intake/questions.md` → Levels, in every mode, with subagents or in the main chat. For this run only.

1. **Named by the user:** wins, either way.
2. **Else the context.** `review`: Suggest one, below. Other modes start here: a small fix, a restyle or a copy change with the flow unchanged is light; a form, a flow, navigation, a new screen or a risk screen is medium. A new page people only read may be light. The brief's Job alone does not make a screen risky here.
3. **Unclear:** medium, without a question.
4. **Heavy:** suggest it when the stakes call for it, and start only on a yes. No answer or unattended: medium.
5. Say level and reason in one line; packet header and Build Notes record both. Never stored: ignore a `settings.review` left in an old DESIGN.md.
6. No level hides a broken Floor or Hard rule.

**Risk.** A screen is `risk: <what>` when it holds money (pay, transfer, price, refund); health; personal or legal data; destructive or irreversible actions; sign-up, onboarding, first run; or the brief's Job. Risk never changes a level the user named. These rules hold on a risk screen at every level, and on every screen at heavy:

- **Argue against first.** Before any verdict, write the strongest case that this screen fails its user on a top task. Five sentences at most. Check each claim on the captures: what holds becomes a finding, list the rest as dropped.
- **No pass without evidence.** A pass names what was checked and where: capture region or probe node. A rule not checked is `not checked`, never a pass.
- **Task-path promotion.** A P2 that slows or confuses a top-task step counts as P1 and blocks the gate. One capped as *assumed*, *unverified* or *unevidenced* never promotes. P3 never promotes to P1.

### Suggest one

For `review`, from the app's size and complexity, after detection. Count screens in scope from routes, root views or given pages. Start from the higher of the two columns; what else you know of the app may move it. The counts are this skill's judgment, not a standard.

| suggests | screens in scope | complexity |
|---|---|---|
| light | 1–3 | mostly reading, one kind of user, little to fill in |
| medium | 4–15 | sign-in, forms, search and filters, or two kinds of user |
| heavy | over 15 | one of: money, health, permanent deletion. Or two of: several platforms, three or more kinds of user, long multi-step tasks, dense or live data, works offline |

- **Level named:** use it. The app points higher: say so in one line of the report.
- **Light or medium suggested:** start, say why in one line.
- **Heavy suggested:** ask once before the gate, with the reason and the rough cost. "28 screens, three kinds of user, payments. Heavy on the 8 main screens (**Recommended**, about 325k tokens) or medium (about 260k)?" No answer or unattended: medium.
- **Cost** in tokens of instructions, light · medium · heavy: first screen about 50k · 65k · 70k; each extra screen about 10k · 28k · 30k. Heavy adds web research once per run, about 4k per search, 20 at most. Captures come on top. Without subagents all of it lands in this chat.

Screens the reviewers take in a large app: `modes/review.md` → 2. Scope.
