# Output

Decide what the user gets, and make only that.

| output | is | clear from |
|---|---|---|
| **result** | the changed code or screen | fix, build, add, change or restyle, with a project |
| **mockup** | one HTML page to look at | "mockup", "show me", "preview", "prototype", "3 versions" (`direction/versions.md`) |
| **prompt** | a prompt for another tool | "just the prompt", "for Figma", "for v0" |
| **docs** | DESIGN.md | "design system", "DESIGN.md", "document it" |

Outputs combine. `review` gives its report, nothing else. A project that already has a confirmed DESIGN.md keeps it up to date without a question: tokens, settings and index rows this run changed.

## When to ask

- **Unclear:** one line in the routing question, before the work, with a **Recommended** answer. It counts toward the four (`intake/request.md` → Turns). Example, a screenshot and "redesign this": "What should I give you: a mockup to look at (**Recommended**, you have no code here), a prompt for another tool, or a DESIGN.md?"
- **Clear:** do not ask first. Do the task, then ask once at the end, naming only what they don't have yet: "Done. Do you also want an HTML mockup, a prompt for another tool, or this saved as DESIGN.md?" With a **Recommended** answer when one helps their next step, "none" otherwise.
- **Never at the end:** they chose at the start, said "only" or "just", the run is unattended, or the mode is `part` or `review`.
- No answer means no. Never ask twice, never make an extra output "to be helpful".

## Mockup

Optional, and last: it shows settled decisions, it does not replace them.

- **New design, no code:** when scope, content, look and target are settled, offer it. "Everything is settled. Shall I make an HTML mockup of the orders screen? **Recommended: yes**, you see it before you use it."
- **Already asked for:** make it, don't ask again.
- **Form:** one self-contained page per screen, shown in the place `intake/host.md` names. With permanent storage: `previews/<screen>.html` in the design folder. Web: one sheet of all widths (`platforms/web/responsive.md` → Previews).
- **No mockup and no build:** the report says **Not checked on screen** (`checks/quick-check.md` → Report).
