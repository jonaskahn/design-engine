# Reviewer context

Every page reviewer judges the screen against its user, purpose and system, not against rules alone. A screen can pass every rule and still fail the person it serves. The builder fills one packet per screen; each reviewer gets it as `{context}`.

## Fresh start

- **New agent per reviewer, per round.** Empty context; never reuse an agent from round 1 in round 2.
- **Packet, never reasoning.** Only the packet and the brief's listed inputs: not the conversation, the build reasoning, the plan or other reviewers' findings.
- **Complete enough to judge alone.** A reviewer that needs the builder's explanation means the packet is short a line. Fix the packet, not the reviewer.

## Packet

About 600 words of text, plus the captures. Each line carries its origin tag (`core/rules.md` → Origin tags).

```text
Context — <product> · <screen>
User      who; skill (novice | intermediate | expert); setting (desk, on the move, shared screen, interrupted); device and input
Purpose   this screen's job; top 3 tasks in frequency order; what failure costs the user (money, time, data, trust, safety)
System    flow before, this screen, after; entry and exit; business rules visible here (limits, statuses, permissions); data states this screen reaches
Design    DESIGN.md and ledger (locked decisions, recorded exceptions); signature; captures list (styled, blurred, grayscale, error, empty, every width and theme)
Checks    scan and probe findings on this screen, to confirm or refute, never to restate
```

## Sources

| line | from | else |
|---|---|---|
| User | brief Posture and Market lines; `settings.targets`; device set (`apps/web/responsive.md`, platform files); the request | `[assumed]` one line |
| Purpose | brief Job and Tasks; the screen file's Purpose and Tasks (`templates/library-files.md` → screens/<name>.md) | `[assumed]` one line |
| System | the screen file's Entry, Wayfinding, Content and data, States; Screens index neighbours; components' Behavior | `[assumed]` one line |
| Design | DESIGN.md, ledger, brief Signature; gate captures (`quality/gate.md` → 3. Look) | `unknown` |
| Checks | gate steps 1 and 2 | none |

- **Never invent intent.** A missing line is `[assumed]` with the reading, or `unknown`. `core/ask.md` → Intent or craft still holds.
- **Assumed lines weigh less.** A finding resting only on an `[assumed]` line is at most P2, marked *assumed*. The report lists every assumed line so the user can correct it.
- **One packet, many reviewers.** A brief may drop lines it names (the UX lens drops signature and boldness). It never adds the builder's reasoning.
