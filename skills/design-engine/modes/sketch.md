# Mode: sketch

New page, screen or app. Also runs the reopened slots of `reshape`. Files load in one batch per stage (`SKILL.md → Load batches`); each step names the file it uses. Skip a step whose decisions are already settled.

Question turns: routing, direction pick, pilot confirmation. One more only for overflow (`intake/request.md` → Turns).

## Steps

1. **Retain** every decision already in the request. Unclear screens, features or top tasks: offer options in the routing question.
2. **Detect** (`intake/request.md` → Detect). A confirmed library or found design is locked: extend it. A confirmed library already answers steps 4–6. Load only the library files the task needs (`extras/delivery/library.md` → Load).
3. **Route.** Profile, surface and variant come from `SKILL.md`, in the stage 1 batch. Collect only the missing items of their Required context. A kind heading adds its Ask lines to the routing question and its Look up list to the research plan. The Market line from detection goes in the routing question. Web with open page structure: read `products/web/page-structures.md` and the surface's archetypes, put the shortlist in the routing question.
4. **Ground.** "Research first" in the request: the web research runs before anything else (`extras/intake/research.md` → Heavy research). Name the subject's own world in one line: materials, instruments, artifacts, vernacular. Then:
   - market: record the answer to the routing Market line (`intake/market.md` → Choose);
   - brief stub: `direction/brief.md`, stub stage;
   - divergence: `direction/range.md` → Diverge;
   - trend check: `extras/direction/trends.md`.
   A statement, not a question. Every option offered from here on is checked against the stub. On a confirmed library the ledger is the stub.
5. **Direction pick** (`direction/pick.md`), one question turn. Bundles, sample pages, theme strategy and remaining intent in the same turn. No open slot: skip.
6. **Lock** the pick (`direction/pick.md` → Lock): reference lock-in (`extras/references/lock-in.md` → Lock-in), palette (`direction/palette.md` → Lock), type, shape and density as `[user]`.
7. **Leftovers.** Intent still open after step 5 comes from `extras/direction/option-lists.md`. Usually nothing: it rides the pick turn as a conditional line.
8. **Motion** (`elements/motion.md`): a profile per screen, transitions by relationship, native first. Deliver a Motion Map. Never ask the user to design motion. Email: skip.
9. **Full brief and plan check.** Complete the brief (`direction/brief.md`, full stage). Run `direction/plan-check.md` → Plan check, UX part included (`rules/usability.md`), with the app type's `checks/app-tells.md` (email: `platforms/email/look.md` → Tells). Check the plan against the brief's Use line, the surface's Watch for and the target's duties (`platforms/duties/all.md`). Confirmed library: reuse its ledger.
10. **Pilot** (`extras/delivery/pilot.md`). Build 1–2 screens, or the same screen once per bundle when two were picked. Run the gate (`extras/checks/gate.md`): the page review (step 4a, `extras/checks/review/page.md`) and, on web and email, the component review beside it (step 4b, `extras/checks/review/component.md`). Show the pilot, the brief, the icon plan (`elements/icons.md` → Plan) and the score line. Ask one confirmation question. Adjust and re-show until confirmed.
11. **Library and handoff.** On confirmation: write DESIGN.md and the library (`extras/delivery/library.md` → Write, `delivery/design-md.md`); on a web target, build the component sheet from them and run its checks (`extras/elements/component-sheet.md`); save the store writes (`extras/delivery/user-store.md` → Write), give the handoff (`delivery/handoff.md`) in one response, ending with the store writes. No pilot ran: the handoff only (Design-only, below).
12. **Build** the rest only when asked (`extras/delivery/build.md`).
13. **Verify** every component built or changed (`elements/components.md`, plus `elements/forms.md` for input) and every page or screen (`extras/checks/verify.md`).

## Design-only

A prompt or a standalone DESIGN.md stops after the handoff. The user skipped the pilot: DESIGN.md goes in the response, and to disk only when they asked for the file. Its status is `confirmed <date>`: the pick was the confirmation. The icon level stays open (`elements/icons.md` → Plan). A pilot confirmed in a writable project has written its library already. Otherwise library files are written only when the user asks.
