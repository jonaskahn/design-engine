# Mode: sketch

New page, screen or app. Also runs the reopened slots of `reshape`. One batch of files per stage. Skip a step whose decisions are settled.

Question turns: `intake/request.md` → Turns.

## Load

Stage 1 and the words profile, surface, check and preview files: `SKILL.md → Load batches`.

- **2 Direction** (steps 4–7): `direction/brief.md`, `direction/first-view.md` (screen with a comparison, or a new app's main screen), `direction/pick.md`, `direction/palette.md`, `rules/anti-slop.md`, `direction/plan-check.md`, `rules/comfort.md`, `elements/icons.md`, `rules/usability.md`, preview files (native, sample pages asked)
- **3 Pilot** (steps 8–11): `rules/build.md`, `elements/motion.md`, `platforms/web/motion.md` (web), `elements/copy.md`, `elements/components.md`, `elements/forms.md` (pilot screen takes input), `elements/charts.md` (screen has a chart), `checks/app-tells.md`, `checks/stress.md` (built screen shows people's or live data, or keeps, records or sends something), check, preview files (native). Resumed here without stage 2: also `rules/anti-slop.md`, `rules/comfort.md`, `elements/icons.md`, `rules/usability.md`. At confirmation, or with no pilot: `delivery/handoff.md`. No pilot and no build: only the motion, copy, duties and handoff files
- **4 Verify** (steps 12–13): `elements/forms.md` (new screen takes input), `elements/charts.md` (new screen has a chart); rest loaded

## Steps

1. **Retain** every decision already in the request, the output included (`intake/host.md` → Output). Unclear screens, features or top tasks: offer options in the routing question.
2. **Detect** (`intake/request.md` → Detect). A confirmed library or found design is locked: extend it. A confirmed library already answers steps 4–6. Load only the design files the task needs (`intake/project.md` → Load).
3. **Route.** Profile and surface come from `SKILL.md`, in the stage 1 batch. Match a comparison, a kind and a flow (`products/index.md`). Collect only the missing items of their Required context. The Market line goes in the routing question, or is only stated (`intake/request.md` → Market signals). Web with open page structure: a shortlist from `products/web/page-structures.md` and the surface's layouts goes in the routing question.
4. **Ground.** Write the Compared line, then the subject's world in one line (`direction/brief.md`). A look the request names, or a tool for making: `direction/character.md`, both headings when both fit. Then:
   - market: record the answer to the routing Market line, or the stated one as `[suggested]`;
   - the brief stub, its readings from Diverge: `direction/brief.md`, stub stage;
   - what the category gave is struck out of them: `direction/plan-check.md` → Category test.
   A statement, not a question. Every option offered from here on is checked against the stub. On a confirmed library the ledger is the stub.
5. **Direction pick** (`direction/pick.md`), one question turn; a new app's main screen gets three gray drafts first (`direction/first-view.md` → Drafts). Bundles, theme strategy and remaining intent in the same turn. No open slot: skip.
6. **Lock** the pick (`direction/pick.md` → Lock): palette (`direction/palette.md` → Lock), type, shape and density as `[user]`.
7. **Leftovers.** Intent still open after step 5: options (`intake/questions.md` → Options). Usually nothing: it rides the pick turn as a conditional line.
8. **Motion** (`elements/motion.md`): a profile per screen, transitions by relationship, native first. Deliver a Motion Map. Never ask the user to design motion.
9. **Full brief and plan check.** Complete the brief (`direction/brief.md`, full stage). Run `direction/plan-check.md` → Plan check, UX part included (`rules/usability.md`), with the app type's `checks/app-tells.md`. Check the plan against the brief's Use line, the surface's Watch for and the target's duties (`platforms/duties/all.md`). Confirmed library: reuse its ledger.
10. **Pilot**, below. Build it, run `checks/quick-check.md`, in real code try the brief's Promises too, show it, ask one confirmation question. Adjust and re-show until confirmed.
11. **Handoff** (`delivery/handoff.md`): the chosen outputs, in one response. Docs chosen: write DESIGN.md (`delivery/design-md.md`).
12. **Build** the rest (`rules/build.md` → Implement): a main flow or a whole app (How much, below) after the yes at the pilot. The user skipped the pilot: after the pick. A confirmed library: after the plan check. Anything else only when asked.
13. **Verify** every component built or changed (`elements/components.md`, plus `elements/forms.md` for input) and every page or screen (`checks/quick-check.md`). A built screen that shows people's or live data, or keeps, records or sends something: `checks/stress.md` too, before you call it done.

## How much

`one screen` · `main flow` · `whole app`, from the request, in the route line. "Make an app" is a whole app. It skips no question: the yes at the pilot starts the rest.

A main flow or a whole app keeps one small table from plan to report: task · its screens · its states · works from start to end, yes or no. Done: every row says yes, or the report lists it as not built.

## Pilot

- **When:** a new design or a pilot pending; a reshape that changes the visual system. Never on a confirmed library. Skip when the user says so ("no preview", "skip the pilot").
- **Form:** build asked: real code in the target stack; pilot screens become the app's first screens. No code: the HTML mockup, offered as `intake/host.md` → Mockup says. No mockup and no build: go to step 11; the pick was the confirmation.
- **Which:** one screen, the one carrying the most decisions (main dashboard view, landing page through its first sections, mobile app's main list). A second only for a task mode that tests the system differently. Never more than two. Multi-target: `platforms/multi-target.md` → Library. Two picked bundles: the same screen once per bundle, each with its own palette and type.
- **Shows:** real structure, platform chrome, navigation; signature in the first viewport, on the deciding value (`direction/first-view.md`); both themes when both ship; one empty, loading or error state per data region; a closure state when the screen ends a flow; the key motion moment; the top task from start to end, as states of this screen: choose, check, change, come back to the same place, and the next step after it; draft copy and labeled placeholders for missing facts and assets.
- **Ask:** the screen, a 3–5 line direction summary with origin tags, the check's report, the icon plan (`elements/icons.md` → Plan), then one question that says what the yes starts, the other screens or only the handoff: "Confirm this direction and icon level? I then build the other screens." Options: confirm (**Recommended** unless a check failed) · adjust (type what to change, icon rows by number) · a different direction.
- **Adjust:** revise, ask again. A color change is an explicit instruction: update the locked palette, tag `[user]`.
- **Different direction:** back to the pick (`direction/pick.md` → Returning here), keeping settled decisions.
- **Before a yes,** write only the pilot's own files and previews. Docs chosen and storage permanent: also a `draft` DESIGN.md, so a later session can resume. A confirmed DESIGN.md is never overwritten (`modes/reshape.md` → Pilot and library).
- **Unattended** (`rules/base.md` → Unattended): no pilot while intent is open; deliver the open decisions, stop. All settled: build the pilot, stop at the confirmation question.

## Design-only

No build: the run stops after the handoff. Skipped pilot, docs chosen: DESIGN.md has status `confirmed <date>`, since the pick was the confirmation; it goes to disk only when the user asked for the file. An unsure icon level stays open (`elements/icons.md` → Plan).
