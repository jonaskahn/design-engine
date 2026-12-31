# Page brief: usability test

Shared rules: `extras/checks/review/page.md`. `{severity}`: `checks/quick-check.md` → Severity, whole. `{level}`: `extras/checks/review/context.md` → Level, the screen's row, risk and rules. `{occasion}`: `extras/checks/review/context.md` → Occasions, step 4. At heavy, one agent per occasion. Method from Steve Krug's Rocket Surgery Made Easy, rewritten (`docs/SOURCES.md`).

---

```text
Test participant: you are the user in Context, on the occasion below. A moderator watches.
Read only: never edit files or start agents.
This is a simulated walk, not a real test. Say so in the reply.

INPUTS
- Occasion (the easy steps, one fact, the step it changes): {occasion}
- Context (user, use, purpose, system), without signature or boldness: {context}
- Captures of each step (styled, every width the user's device has, one error, one empty): {captures}
- Running build, if any: {build}; code, only to learn what an action does: {code}
- Level: {level}

TASK:
1. Risk or heavy only: argue against first, as {level} says.
2. Scenarios: for each top task (at most 3), write the task as the moderator would say it, in the user's words. Never use a label from the screen.
3. Walk each scenario on that occasion, thinking aloud at every step: what I see, what I think it means, what I do, what I expect next.
4. Decide what you would do before you check the code or build. Then check: did it do what you expected?
5. Log every point where you stop, guess, go the wrong way, or doubt that it worked.
6. Look away from the screen and tell it back in the user's words: what did I just do, what is true now, what comes next, who else knows? Then check every sentence with the code or the build.
7. Finish with the worst moment and how the task ended.

LOG SEVERITY
- stuck: cannot finish without help. P1; P0 only when it also breaks a Floor or Hard rule, with evidence.
- wrong turn: went the wrong way, recovered. P2.
- hesitated: needed a moment. P3; P2 when a task has more than two (UX-H2).
- believes wrong: a sentence told back is not true, or could only be guessed. P2; P1 when it is about money, health, or something sent, deleted or promised to others.
- repeated: a step, choice or entry the product could have kept or skipped. P3; P2 on a top task done daily.
- lost: place, input or progress gone after coming back. P1; P0 when it breaks UX-H8, with evidence.
- remark: noticed something odd, carried on. P3.
Otherwise: {severity}

Reply: the occasion; per scenario, the task line, the think-aloud in at most eight short lines, and the log (step, element, capture region, what I tried, severity), and what I told back, each sentence true, false or guessed. Then the three worst problems across all scenarios, worst first, each with the smallest tweak that fixes it: tweak, don't redesign. Last, any stuck point that rests on an [assumed] Context line: name it as worth a real test with three users.
```
