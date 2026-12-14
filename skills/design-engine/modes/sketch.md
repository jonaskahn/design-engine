# Mode: sketch

New page, screen or app. Also runs the reopened slots of `reshape`. Each step names the file it loads. Skip a step whose decisions are already settled.

Question turns: routing, direction pick, pilot confirmation. One more only for overflow (`kernel/questions.md` → Turns).

## Steps

1. **Retain** every decision already in the request. Unclear screens, features or top tasks: offer options in the routing question.
2. **Detect** (`kernel/detect.md`). A confirmed library or found design is locked: extend it. A confirmed library already answers steps 4–6. Load only the library files the task needs (`_shared/library/library.md` → Load).
3. **Route.** Load the profile, surface and variant from `kernel/router.md`. Collect only the missing items of their Required context. A kind heading adds its Ask lines to the routing question and its Look up list to the research plan. The Market line from detection goes in the routing question. Web with open page structure: read `apps/web/archetypes.md` and the surface's archetypes, put the shortlist in the routing question.
4. **Ground.** Name the subject's own world in one line: materials, instruments, artifacts, vernacular. Then:
   - market: record the answer to the routing Market line (`_shared/markets/index.md` → Choose);
   - brief stub: `_shared/direction/brief.md`, stub stage;
   - divergence: `_shared/direction/creativity.md` → Diverge;
   - trend check: `_shared/direction/trends.md`.
   A statement, not a question. Every option offered from here on is checked against the stub. On a confirmed library the ledger is the stub.
5. **Direction pick** (`_shared/direction/direction.md`), one question turn. Bundles, sample pages, theme strategy and remaining intent in the same turn. No open slot: skip.
6. **Lock** the pick (`_shared/direction/direction.md` → Lock): reference lock-in (`_shared/references/index.md` → Lock-in), palette (`_shared/direction/palette.md` → Lock), type, shape and density as `[user]`.
7. **Leftovers.** Intent still open after step 5 comes from `_shared/direction/intake.md`. Usually nothing: it rides the pick turn as a conditional line.
8. **Motion** (`_shared/motion.md`): a profile per screen, transitions by relationship, native first. Deliver a Motion Map. Never ask the user to design motion. Email: skip.
9. **Full brief and plan check.** Complete the brief (`_shared/direction/brief.md`, full stage). Run `_shared/craft/anti-slop.md` → Plan check, UX part included (`_shared/craft/ux-rules.md`), with the app type's `apps/<type>/tells.md`. Confirmed library: reuse its ledger.
10. **Pilot** (`_shared/library/library.md` → Pilot). Build 1–2 screens, or the same screen once per bundle when two were picked. Run the gate (`_shared/quality/gate.md`, `_shared/quality/review-agents.md`). Show the pilot, the brief, the icon plan (`_shared/icons.md` → Plan) and the score line. Ask one confirmation question. Adjust and re-show until confirmed.
11. **Library and handoff.** On confirmation: write DESIGN.md and the library (`_shared/library/library.md` → Write, `templates/*`); on a web target, build the component sheet from them and run its checks (`apps/web/component-sheet.md`); save the store writes (`_shared/library/user-store.md` → Write), give the handoff (`_shared/handoff.md`) in one response, ending with the store writes.
12. **Build** the rest only when asked (`_shared/handoff.md` → Build).
13. **Verify** every component built or changed (`_shared/craft/components.md`, plus `_shared/craft/forms.md` for input) and every page or screen (`_shared/quality/verify.md`).

## Design-only

A prompt, a critique or a standalone DESIGN.md stops after the handoff. A pilot confirmed in a writable project has written its library already. Otherwise library files are written only when the user asks.
