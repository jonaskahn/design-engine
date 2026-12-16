# Component review

Contents: Tiers · Units · Target card · Fan-out · Packet · Output · Merge · Gate step 4b · Loop · Record · Fallbacks

One isolated, read-only reviewer per unit judges each component the way the page reviewers judge a screen. The builder's own checklist (`craft/components.md`) stays the builder's check; this pass removes its bias. Web: pages, screens and the component sheet. Severity, evidence and the fix loop: `quality/gate.md` → Score and loop.

## Tiers

| tier | unit lives on | judges | runs |
|---|---|---|---|
| isolation | the component sheet (`apps/web/component-sheet.md`): one `<section data-component>` per unit, every catalog state | the component itself: anatomy, states, tokens, accessibility, themes | pilot confirmed, library write, token change (`quality/review/page.md` → When) |
| context | a page or screen: one component cluster or one section per unit | use in place: role here, hierarchy inside its region, real content fit, responsive form per width, the states this screen reaches | every build or fix the When table names |

- The context tier cites the sheet verdict and never re-judges what the sheet verified unchanged.
- No sheet yet (pilot, no library): context tier only; the target card comes from DESIGN.md, the catalog and platform defaults.

## Units

1. **Markup.** Component roots carry `data-component="<id>"` and `data-variant="<v>"`, on screens as on the sheet. Sections carry `data-region="<name>"`. Elements without markup are mapped in the probe spec's `units` map (`templates/probe-spec.md`).
2. **List.** `units.json` from the probe (`scripts/probe/README.md` → Units) lists every unit with its selector, instance count, states seen and fingerprint.
   - `component` unit: one id + variant on this screen, all instances together. Up to 3 instances are cropped: the first, the one with the longest text, one in a non-default state.
   - `section` unit: one `data-region` or landmark (hero, pricing, filters, a data-table region). Marketing and content surfaces lean on sections; application screens lean on components.
   - A state is not a unit: it is a row of the unit's matrix. The page is not a unit: that is the page review.
3. **Map** each unit to its spec: the library's `components/<name>.md` (Variants, States, Behavior, tokens), the catalog row (`apps/web/component-sheet.md` → Catalog), the screen file's `## Components`, `## States` and `## Responsive` rows.

## Target card

One per unit. Every value carries its origin tag (`core/rules.md` → Origin tags), so the reviewer sees what is locked and what is a default. Values fill by the precedence ladder (`core/rules.md` → Precedence). No reference chosen: the web default look applies, tagged `[default]`.

```yaml
unit: button/primary            # <id>/<variant>, or section/<region>
kind: component                 # component | section
tier: context                   # isolation | context
screen: orders                  # or components-sheet
selector: '[data-component=button][data-variant=primary]'
instances: 3
role_here: "the one main action of the new-order form [brief]"
states:
  required: [default, hover, focus, pressed, disabled, pending]   # catalog ∪ library States ∪ screen States
  captured: [default, hover, focus, pressed, disabled]
  missing: { pending: "no async action on this screen" }          # reason, or an open finding
matrix: { themes: [light, dark], viewports: [360, 1280], text: ["100%"] }
spec:                           # the resolved slice only
  tokens: { bg: "{colors.accent} #2B5FD9 [locked: DESIGN.md]", radius: "{rounded.md} 8px [locked: DESIGN.md]" }
  states_table: { hover: button-primary-hover, pressed: button-primary-pressed }   # components/button.md → States
  behavior: "pending keeps width, blocks double activation"                       # components/button.md → Behavior
  responsive: { phone: "full width in form footer", desktop: trailing }            # screen → ## Responsive
measures:                       # numbers, never adjectives; each names its table or rule
  target: { src: UX-F1, table: TARGET }
  inset_floor: { src: "COMFORT.<density>.pad.control" }
  contrast: { text: 4.5, non_text: 3, src: "WCAG 2.2" }
  consistency: { src: CONSIST }
reference: "[reference: material-3] button anatomy"   # only when one was chosen
rules: [UX-F1, UX-F2, UX-F4, UX-H3, UX-H6, UX-S1]    # the IDs that apply, nothing else
locked: [palette, type ramp, radius scale, direction]
exceptions: ["one-sided-accent on .callout · user · 2026-12-02"]
brief: "Job and Posture lines only"
acceptance: ["pending state on Save"]   # from the build prompt, this unit only
prior: { verified: 2026-12-10, fingerprint: 9f3c1a2b7d04 }   # from components/<name>.md → Verification
```

## Fan-out

- **One reviewer per unit,** every component lens in one rubric (`quality/review/prompts/component.md`). A component rubric is short and coherent; one agent per lens would triple the cost.
- **Interaction reviewer:** composite, behavior-heavy units (form, table or data view, dialog, command palette, checkout step) get a second one (`quality/review/prompts/interaction.md`): state walk, keyboard, errors, `UX-H5` to `UX-H8`.
- **Cap:** 8 agents per round. Over 8, batch atoms (badge, divider, kbd, link, tooltip, avatar, spinner, skeleton), up to 4 units per agent. Still over: order by new, changed, holds a probe Floor or Hard finding, composite, atom. Units past the cap go in Build Notes as `not reviewed (cap)`, never dropped silently.
- **Skip:** a unit whose fingerprint matches its last `## Verification` entry, with no token it reads changed, spawns no agent. A token, reset or global change invalidates every unit that reads it.
- **Deterministic first:** the scan and the probe run before any agent. Their findings for the unit enter its packet as known findings to confirm or refute, never to restate. A unit with no finding and an unchanged fingerprint never spawns an agent.
- **Read-only:** no edit tools, no Agent tool. The builder fixes.

## Packet

Budget: about 6k tokens of text, at most 3 contact sheets and 1 locator thumbnail. An atom batch keeps the same budget.

**In:**
1. The brief from `quality/review/prompts/component.md`, placeholders filled.
2. The target card.
3. Contact sheets (`units/<unit>/sheet-<n>.png`): rows are states, columns theme × width. Widths: phone 360 and desktop small 1280, plus each width where the unit's `## Responsive` row changes. Crops padded 16 px around the element.
4. One low-resolution page thumbnail with the unit outlined, marked "context only, do not review".
5. The probe slice (`units/<unit>/nodes.json`): the unit's root and descendants with `role, size, box, ink, padding, border, bg, behind, color, font, radius, hit, overflow, disabled, selected, cascade`, per state, theme and device; plus its probe and scan findings.
6. The unit's markup and the CSS rules that matched it (from `cascade`), at most 150 lines.
7. One line per rule ID on the card, copied from the tables of `craft/ux-rules.md` and the Hard tells of `craft/anti-slop.md`; the rows of `craft/components.md` → Every component that apply; the unit's row in `craft/components.md` → Per component.

**Out:** the conversation, the build reasoning, the brief beyond Job and Posture, the whole DESIGN.md, whole rubric files, other units' crops or findings, the page reviewers' findings, other screens, the user store.

## Output

JSON only:

```json
{
  "unit": "button/primary",
  "verdict": "pass | fail | blocked | not-checked-on-screen",
  "rules": { "UX-F1": "pass", "UX-H6": "fail", "UX-S1": "n/a" },
  "findings": [{
    "rule": "UX-F1", "severity": "P0",
    "state": "pressed", "theme": "dark", "viewport": 360,
    "evidence": { "sheet": 2, "region": [412, 96, 88, 40], "probe_node": "main > form > button.btn",
                  "measured": "hit 80x20", "expected": ">= 44x44 coarse" },
    "layer": "token | reset | global | inline | component",
    "fix": "min-block-size on .btn under (pointer: coarse)",
    "fix_scope": "component", "confidence": "high"
  }],
  "states_missing": ["pending"],
  "not_checkable": ["screen reader announcement"],
  "calibrating": []
}
```

- Severity follows the rule's tier (`quality/gate.md` → Severity). The reviewer chooses only between P1 and P2 for a task-blocking Soft issue, and P3.
- **Probe numbers win.** Every number in `measured` comes from the probe slice. A pixel claim with no probe value is P2 *unevidenced*.
- **Locked items are never reopened.** A finding whose fix changes anything under `locked` or `exceptions` is dropped, unless it breaks a floor (Merge, step 4).
- At most 5 P2 and P3 per unit.

## Merge

The builder merges every unit's output:

1. Key = rule + root cause. Root cause = the rule or token that won in `cascade`, else component + property.
2. One root cause in 2 or more units: one base-layer finding (token, reset or global), listed first.
3. An agent and the probe disagree: re-run the probe on that unit. The number wins. The loser is logged as a false positive for the evals.
4. A finding whose fix changes a `locked` value is dropped. A floor break on a locked token becomes a **Recommended** option to the user (`core/rules.md` → Precedence).
5. A page reviewer's finding on the same element merges the same way: one finding, the higher severity, both rule IDs.

## Gate step 4b

Runs after the page review step (`quality/gate.md` → Review), in parallel when the environment allows. Its own score field:

```text
units: 14 reviewed · 3 skipped · 1 cap · P0 0 · P1 0
```

Or `units: inline`, or `units: not checked on screen`. An open P0 or P1 fails the gate like any reviewer's.

## Loop

- Fix P0 and P1 at the source layer first (`core/rules.md` → Screen is the truth).
- Re-probe only the affected units (`run.mjs --units <ids>`). A token, reset or global fix re-queues every unit that reads it.
- **Round 2 runs in verify mode** (`quality/review/prompts/component-verify.md`): the same packet plus that unit's own open findings. The reviewer answers closed or open for each and reports new P0 only. It never sees other units' or page reviewers' findings.
- **Two loops per unit.** After that, `quality/gate.md` → Fix loop decides what is blocked, shown with options or listed.
- `review` mode: the same flow as a report, no loop.

## Record

Each component's `## Verification` (`templates/library-files.md` → components/<name>.md) gets: date, fingerprint, rules pass and fail, reviewer kind (subagent or inline), tier. `status: verified` only when every applicable rule passed. Crops and contact sheets are temp files, deleted after the gate; only `units.json` and its fingerprints stay.

## Fallbacks

- **No subagent:** inline, one unit at a time. Crops and probe slice first, target card second, findings written before reading the code. Inline cap: new and changed units plus the top 5 by risk; the rest listed `not reviewed (inline cap)`. Score `units: inline`.
- **Nothing rendered:** the packet carries code and tokens only. Verdict `not-checked-on-screen`. A P0 claim without a probe value is P2 *unevidenced*. The score never reads as a pass (`quality/verify.md` → Report).
