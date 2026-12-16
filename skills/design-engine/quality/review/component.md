# Component review

Contents: Tiers · Units · Target card · Fan-out · Packet · Output · Merge · Gate step 4b · Loop · Record · Fallbacks

Isolated, read-only reviewers (`quality/review/page.md` → Shared rules) judge each component free of the builder's bias. Web only.

## Tiers

Triggers: `quality/review/page.md` → When.

- **Isolation:** one `<section data-component>` of the component sheet (`apps/web/component-sheet.md`), every catalog state. Judges anatomy, states, tokens, accessibility, themes.
- **Context:** one component cluster or section on a screen. Judges use in place: role, hierarchy in its region, real content fit, responsive form per width, the states this screen reaches. Cites the sheet verdict, never re-judging what it verified unchanged. No sheet yet: context only, card from DESIGN.md, catalog and platform defaults.

## Units

1. **Markup.** Component roots carry `data-component="<id>"` and `data-variant="<v>"`; sections `data-region="<name>"`. Unmarked: the probe spec's `units` map (`templates/probe-spec.md`).
2. **List:** `units.json` (`scripts/probe/README.md` → Units). A `component` unit: one id + variant on this screen, all instances. A `section` unit: one `data-region` or landmark (hero, pricing, filters, data table). A state is a matrix row; neither it nor the page is a unit.
3. **Map** each unit to its spec: library `components/<name>.md` (Variants, States, Behavior, tokens), catalog row (`apps/web/component-sheet.md` → Catalog), the screen's `## Components`, `## States`, `## Responsive` rows.

## Target card

One per unit, filled by `core/rules.md` → Precedence. Each value carries its origin tag (`core/rules.md` → Origin tags). No reference: web default look, `[default]`.

```yaml
unit: button/primary
kind: component
tier: context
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
  states_table: { hover: button-primary-hover, pressed: button-primary-pressed }
  behavior: "pending keeps width, blocks double activation"
  responsive: { phone: "full width in form footer", desktop: trailing }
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
prior: { verified: 2026-12-10, fingerprint: 9f3c1a2b7d04 }
```

## Fan-out

- **One reviewer per unit,** all component lenses in one rubric (`quality/review/prompts/component.md`).
- **Interaction reviewer,** second, for composite units (form, table or data view, dialog, command palette, checkout step): `quality/review/prompts/interaction.md`.
- **Cap:** 8 agents per round. Over 8: batch atoms (badge, divider, kbd, link, tooltip, avatar, spinner, skeleton), up to 4 units per agent. Still over, order: new, changed, holds a probe Floor or Hard finding, composite, atom. Past the cap: Build Notes `not reviewed (cap)`, never dropped silently.
- **Deterministic first:** scan and probe run before any agent; their findings enter the packet to confirm or refute, never to restate.
- **Skip:** no agent when the fingerprint matches the last `## Verification` entry and either no token it reads changed or it has no finding. A token, reset or global change invalidates every unit reading it.

## Packet

About 6k tokens of text, at most 3 contact sheets and 1 locator thumbnail; atom batches too. Only:

1. `quality/review/prompts/component.md`, placeholders filled.
2. The target card.
3. Contact sheets (`units/<unit>/sheet-<n>.png`): phone 360, desktop small 1280, each width where `## Responsive` changes.
4. A low-resolution page thumbnail, unit outlined, marked "context only, do not review".
5. The probe slice (`units/<unit>/nodes.json`), all states, themes, devices, plus its probe and scan findings.
6. Its markup and matched CSS rules (from `cascade`), at most 150 lines.
7. One line per card rule ID (`craft/ux-rules.md` tables, `craft/anti-slop.md` Hard tells); applying `craft/components.md` → Every component rows; its `craft/components.md` → Per component row.

## Output

JSON only, shaped as `quality/review/prompts/component-output.md`. Severity, evidence, cap: `quality/gate.md` → Severity. The reviewer picks only P1 or P2 for a task-blocking Soft issue, and P3. Every `measured` number comes from the probe slice.

## Merge

1. Key = rule + root cause: the rule or token that won in `cascade`, else component + property.
2. One root cause in 2 or more units: one base-layer finding (token, reset or global), first.
3. Agent and probe disagree: re-probe; the number wins, the loser is logged as an eval false positive.
4. A fix changing anything under `locked` or `exceptions` is dropped, unless it breaks a floor: then a **Recommended** option to the user (`core/rules.md` → Precedence).
5. Same element as a page finding: `quality/review/page.md` → Shared rules.

## Gate step 4b

After the page review (`quality/gate.md` → Review), in parallel when possible. Score field: `quality/gate.md` → Score and loop; else `units: inline` or `units: not checked on screen`. An open P0 or P1 fails the gate.

## Loop

- Fix P0 and P1 at the source layer first (`core/build.md` → Screen is the truth).
- Re-probe only affected units (`run.mjs --units <ids>`).
- **Round 2 runs in verify mode** (`quality/review/prompts/component-verify.md`): same packet plus the unit's own open findings; closed or open for each, new P0 only.
- **Two loops per unit,** then `quality/gate.md` → Fix loop. `review` mode: a report, no loop.

## Record

Each component's `## Verification` (`templates/library-files.md` → components/<name>.md): date, fingerprint, rules pass and fail, reviewer (subagent or inline), tier. `status: verified` only when every applicable rule passed. Temp files: `scripts/probe/README.md` → Units.

## Fallbacks

- **No subagent:** inline, one unit at a time: crops and probe slice, then the card; findings before reading the code. Cap: new and changed units plus the top 5 by risk; the rest `not reviewed (inline cap)`.
- **Nothing rendered:** code and tokens only; verdict `not-checked-on-screen`; never a pass (`quality/verify.md` → Report).
