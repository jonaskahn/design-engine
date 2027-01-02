# Questions

When to ask, and how much at once: `intake/request.md` → Turns.

## Options

Every option set (intent, scope, references, layouts, palettes, pilot directions, next screen, a fix's boundary) marks one **Recommended**, with a one-line reason tied to this app, never "it depends". Yes/no questions name the recommended answer too.

- 2–4 concrete options from the request and the detected app, never a fixed list. Palettes: always 2–3 (`direction/palette.md → Build`), plus the outlier at Bold (`direction/brief.md` → Range).
- One line each: what the user gets (screens, features, visible direction). Flag a capability the product lacks: "adds: usage meter, new feature".
- Accept numbers, labels or free text. Free text always overrides.
- Asked outright for a recommendation: one coherent combination and its tradeoff, one line.

Example, "add a billing screen": (1) plan and invoices · (2) payment methods · (3) both plus a usage meter (adds: usage meter). **Recommended: 1**: no payment flow yet.

## Levels

Five choices come in levels: creative range (`direction/brief.md`), density (`rules/comfort.md`), icons (`elements/icons.md`), motion (`elements/motion.md`) and review (`checks/quick-check.md` → Review level). The tables there are starting points; the context decides: who uses it, how often, how long, on which device, with what content, market and existing design.

- **Named or locked:** use it. State its cost once, when it has one.
- **Confident:** the signals point to one level and none points elsewhere. Pick it, don't ask, and say it in one line with the reason: `Density: compact — [suggested] a work tool used all day; say regular to change`. A level outside its table's usual row says why.
- **Unsure:** two levels fit. Suggest one as **Recommended**, with its reason and what the other would change. All unsure levels share one question, one decision (`intake/request.md` → Turns), and ride one you ask anyway. None to ride on: ask only when the user would notice the difference, else take the **Recommended** one and say so. Unattended: the **Recommended** one, `[suggested]`, listed as open.
- **Review:** unsure is medium in the full edition, complete in core, without a question. Heavy always waits for a yes, unless the user named it.
- Name only the levels this task sets. A confirmed level stays; the context has changed: suggest another, never switch in silence.

**Never a level to choose:** floors, Hard, Soft and stack tiers, precedence (`rules/base.md`), the severity of a finding (P0 to P3), and how much was proven on a real screen. Reduced motion, text scaling, contrast and target size hold at every level.

## A product to replace

"An alternative to X", "like X, but", "our own X": the name carries a list of features, and nobody wrote it down. Read X's public feature pages (`rules/base.md` → Missing facts). Write what people do there, 12 lines at most, tagged `[reference: X]`, in three groups:

- **Must have:** without it nobody changes over.
- **Different here:** the reason to change.
- **Left out,** each with why.

The groups are the scope line of the routing question, one decision; the user moves what is wrong. Each must-have is built, or stands in the report as missing. Its look is another question: `mirror`, or a reference in the pick.

## Redesign

"Redesign", "make it better", "modernize" and "refresh" name no depth. Never pick one in silence. The rest of the request doesn't settle it: one question, before the work.

1. **Keep the look, fix the problems** (`tune`): name the two or three you see.
2. **New look for this screen only** (`reshape · screen`): the other screens stay as they are.
3. **New look for the whole product** (`reshape`).

**Recommended:** the smallest one that fixes the reason they gave; no reason given: 1. No design docs come with any of them unless the user asks (`intake/host.md` → Output).

## Skipped or "you choose"

- **A line the reply skips** comes back once, as a statement the user can stop: "I'll go with Vietnam (vi-VN), from your time zone. Tell me if it should be global." It is `[suggested]` until they answer. Never ask a third time.
- **"You choose", "up to you", "surprise me":** take the **Recommended** option, tag it `[delegated]`, and show it in the next message with its reason in one line. It counts as decided; the user can still change it. It covers only what was asked, never a floor, a Hard rule, a claim about the business, or a step that deletes or publishes.
- **Nothing silent.** Every `[suggested]` and `[delegated]` choice is visible before anything is built on it.
