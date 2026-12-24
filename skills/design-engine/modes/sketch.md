# Mode: sketch

New page, screen or app. Also runs the reopened slots of `reshape`. Files load in one batch per stage (`SKILL.md → Load batches`); each step names the file it uses. Skip a step whose decisions are already settled.

Question turns: routing, direction pick, pilot confirmation. One more only for overflow (`intake/request.md` → Turns).

## Steps

1. **Retain** every decision already in the request, the output included (`intake/output.md`). Unclear screens, features or top tasks: offer options in the routing question.
2. **Detect** (`intake/request.md` → Detect). A confirmed library or found design is locked: extend it. A confirmed library already answers steps 4–6. Load only the design files the task needs (`intake/project.md` → Load).
3. **Route.** Profile and surface come from `SKILL.md`, in the stage 1 batch. Collect only the missing items of their Required context. The Market line from detection goes in the routing question. Web with open page structure: read `products/web/page-structures.md` and the surface's archetypes, put the shortlist in the routing question.
4. **Ground.** Name the subject's own world in one line: materials, instruments, artifacts, vernacular. Then:
   - market: record the answer to the routing Market line (`intake/market.md` → Choose);
   - brief stub: `direction/brief.md`, stub stage;
   - divergence: `direction/range.md` → Diverge.
   A statement, not a question. Every option offered from here on is checked against the stub. On a confirmed library the ledger is the stub.
5. **Direction pick** (`direction/pick.md`), one question turn. Bundles, theme strategy and remaining intent in the same turn. No open slot: skip.
6. **Lock** the pick (`direction/pick.md` → Lock): palette (`direction/palette.md` → Lock), type, shape and density as `[user]`.
7. **Leftovers.** Intent still open after step 5: options (`intake/request.md` → Options). Usually nothing: it rides the pick turn as a conditional line.
8. **Motion** (`elements/motion.md`): a profile per screen, transitions by relationship, native first. Deliver a Motion Map. Never ask the user to design motion. Email: skip.
9. **Full brief and plan check.** Complete the brief (`direction/brief.md`, full stage). Run `direction/plan-check.md` → Plan check, UX part included (`rules/usability.md`), with the app type's `checks/app-tells.md` (email: `platforms/email/look.md` → Tells). Check the plan against the brief's Use line, the surface's Watch for and the target's duties (`platforms/duties/all.md`). Confirmed library: reuse its ledger.
10. **Pilot**, below. Build it, run `checks/quick-check.md`, show it, ask one confirmation question. Adjust and re-show until confirmed.
11. **Handoff** (`delivery/handoff.md`): the chosen outputs, in one response. Docs chosen: write DESIGN.md (`delivery/design-md.md`).
12. **Build** the rest only when asked (`rules/build.md` → Implement).
13. **Verify** every component built or changed (`elements/components.md`, plus `elements/forms.md` for input) and every page or screen (`checks/quick-check.md`).

## Pilot

A new design or reshape is shown as a real screen before anything is documented or built further. The user confirms by seeing, not by reading tokens.

- **When:** a new design or a pilot pending; a reshape that changes the visual system. Never on a confirmed library. Skip when the user says so ("no preview", "skip the pilot").
- **Form:** build asked: real code in the target stack; pilot screens become the app's first screens. No code: the HTML mockup, offered as `intake/output.md` → Mockup says. No mockup and no build: go to step 11; the pick was the confirmation.
- **Which:** one screen, the one carrying the most decisions (main dashboard view, landing page through its first sections, mobile app's main list). A second only for a task mode that tests the system differently. Never more than two. Multi-target: `platforms/multi-target.md` → Library. Two picked bundles: the same screen once per bundle, each with its own palette and type.
- **Shows:** real structure, platform chrome, navigation; signature in the first viewport; both themes when both ship; one empty, loading or error state per data region; a closure state when the screen ends a flow; the key motion moment; draft copy and labeled placeholders for missing facts and assets.
- **Ask:** the screen, a 3–5 line direction summary with origin tags, the check's report, the icon plan (`elements/icons.md` → Plan), then one question that says what a yes does: "Confirm this direction and icon level? I then build the other screens." Options: confirm (**Recommended** unless a check failed) · adjust (type what to change, icon rows by number) · a different direction.
- **Adjust:** revise, ask again. A color change is an explicit instruction: update the locked palette, tag `[user]`.
- **Different direction:** back to the pick (`direction/pick.md` → Returning here), keeping settled decisions.
- **Before a yes,** write only the pilot's own files and previews. Docs chosen and storage permanent: also a `draft` DESIGN.md, so a later session can resume. A confirmed DESIGN.md is never overwritten (`modes/reshape.md` → Pilot and library).
- **Unattended** (`rules/base.md` → Unattended): no pilot while intent is open; deliver the open decisions, stop. All settled: build the pilot, stop at the confirmation question.

## Design-only

No build: the run stops after the handoff. Skipped pilot, docs chosen: DESIGN.md has status `confirmed <date>`, since the pick was the confirmation; it goes to disk only when the user asked for the file. An unsure icon level stays open (`elements/icons.md` → Plan).
