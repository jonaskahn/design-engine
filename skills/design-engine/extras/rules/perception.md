# How people see, read and remember

Load only inside the perception reviewer's packet (`extras/checks/review/prompts/page-perception.md`). Facts about human vision, attention, memory and motivation, as screen tests. Ideas from Susan Weinschenk's 100 Things Every Designer Needs to Know About People, rewritten (`docs/SOURCES.md`).

## Use

- **Facts about people, judged on this user.** Skill, setting and device come from the Context packet. A tired nurse on a night shift is not a designer at a desk.
- **Severity comes from the rule it maps to** (`extras/checks/gate.md` → Severity). Mapped to none: P1 when it blocks or confuses a top-task step, else P2; P3 for polish.

## Vision

| fact | test on the captures | maps to |
|---|---|---|
| Central vision is narrow; the periphery catches motion and big shapes | key message and action inside the first focal area; nothing moving in the periphery during a task | UX-S2 |
| People see what they expect to see | controls where this platform puts them; a changed convention is a finding | UX-H12 |
| Faces, people and eyes pull the gaze | a photo's gaze leads to the content or action, never away | UX-S2 |
| Grouping comes from space and lines first | groups visible on the blurred capture without reading | UX-S6 |
| Red and green, blue on red, low contrast fail many viewers | grayscale capture keeps every state and series apart | UX-F2 |
| Scanning follows the layout, not a fixed pattern | the scan path on the blurred capture meets title, content, action in that order | UX-S2 |

## Reading

| fact | test on the captures | maps to |
|---|---|---|
| People scan, then read only what earns it | headings, first words and emphasis carry the meaning alone | UX-S3 |
| Upper case and long lines slow reading | no running text in capitals; measure inside the limit | UX-S7 |
| Small, light or low-contrast text tires the eye | body size, weight and contrast fit the setting (glare, distance, age) | UX-S7, UX-S13 |
| Familiar words are read as shapes | the user's words, not internal terms or codes | UX-S4 |

## Memory

| fact | test on the captures | maps to |
|---|---|---|
| Working memory holds few items, and interruption wipes it | no value to carry across screens; interrupted work resumes in place | UX-H8 |
| Recognition beats recall | options shown, recent items offered, fields prefilled | none |
| People forget and rebuild memories | confirmation and closure restate what happened (amount, recipient, date) | UX-S10 |
| Chunks of three or four are easier to keep | codes, numbers and steps chunked | none |

## Attention

| fact | test on the captures | maps to |
|---|---|---|
| Attention is selective and tires | one primary action; no competing emphasis | UX-S1 |
| Change goes unseen without a cue (change blindness) | every update, error and saved state has a visible change near the point of action | UX-H6, UX-H5 |
| Multitasking drops steps | flows survive a switch away and back | UX-H8 |
| Sound and motion grab attention once, then annoy | motion only to explain a change; no looping attention-seekers | `elements/motion.md` |

## Motivation and decisions

| fact | test on the captures | maps to |
|---|---|---|
| Progress toward a goal raises effort | steps and remaining work visible | UX-S10 |
| People decide fast and justify later | the recommended or default option is the safe one for the user | UX-F3, UX-H9 |
| Too many options lower satisfaction | comparisons limited and differences shown | UX-H2 |
| People fear losing more than they value gaining | loss framing never used to pressure | UX-H9 |
| Mistakes are certain | errors prevented, explained, recoverable | UX-H5, UX-H7, UX-S9 |
