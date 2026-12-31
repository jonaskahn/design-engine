# Brief

Contents: Line sources · Rules · Range · Start from the surface · Diverge · Place the moves · Guardrails

One template, two stages. **Stub** at Ground (`modes/sketch.md` step 4), before any reference, palette or bundle is offered. **Full** after the pick, palette and motion settle, before the pilot.

```text
Brief — <product> · <screen, full stage only>
Job             <the one thing the primary screen must get done, for whom> · <its job, products/index.md → Job; none for a page>
Hard part       <one sentence: what makes that difficult, and what they must see. "See who is left, not who is gone.">
Subject world   <materials, instruments, artifacts, vernacular>
Tasks           <user goal; top 3 tasks by frequency>
Posture         <sovereign | transient | occasional · novice | intermediate | expert> — <origin>
Use             <how often · how long a visit · what interrupts · who shares it · connection> — <origin>
Amount          <real data on this screen: smallest · usual · largest · longest name> — <origin>
Conventions     <skeleton kept: nav model, back, form pattern, dialog order, settings apply · skin slots where distinctiveness goes>
Market          <Market line, intake/market.md → Market line>
Color jobs      <action · states · kinds people tell apart, 0 or 2–6 · place, one per bundle>  (direction/palette.md → Color jobs)
First ideas     <headline · typeface · concept · accent · example data, as they first came to mind> → <the one option that keeps one, or dropped>   (stub only)
Rejected        <3–6 defaults refused, each with its next default: "centered hero (and split-screenshot hero)"; plus trend-check defaults>
Range: <level> — <origin and reason, Range, below>
Readings considered: <count → kept, and why (Diverge, below)>   (stub only)
Readings        <one per bundle: "who is still here", "the ship that blocks three others", the familiar one>  (stub only)
Lead            <deciding value and its size · what leads the first view · the moment · first on a small screen>   (full only; screens with a job, direction/first-view.md)
Signature       <subject move visible in the first viewport, on the deciding value; Bold adds a motion move>   (full only)
Silhouette      <5–10 line block outline of the screen, top to bottom>              (full only)
Boldness        <where the permitted signatures go; everything else stays quiet>     (full only)
```

## Line sources

- **Tasks:** intent, from the request or the routing question. Never assumed.
- **Job, Hard part:** by judgement from the top tasks and the job's Hard case (`products/jobs.md`). A page: what a visitor doubts. Written before the subject's world, because every product of the trade shares that world and only this one has this difficulty. **First ideas:** written before the readings (`direction/plan-check.md` → First ideas).
- **Posture:** from the surface or app type, tagged with its origin. Asked only when they don't settle it (a web app used daily or monthly). Leanings: application UI and desktop tools sovereign; mobile apps transient; marketing and onboarding occasional. Task frequency confirms a leaning; never assumed.
- **Use:** from real data in the project first (analytics, search logs, support tickets, store reviews, test notes), then the request, else the posture's leaning tagged `[suggested]`. Never a question of its own. It decides three things: density, shortcuts and bulk actions, and what the screen remembers between visits.
- **Amount:** from the project's data or the request; else a sensible guess tagged `[suggested]`. The pilot shows the usual amount, the check tries the largest and none.
- **Conventions:** from the profile, never asked. A departure the user picked (`UX-H12`) is recorded here.
- **Market:** `intake/market.md` → Choose. Never locked.
- The stub reaches the user only as bundle names (its readings) and one line on what the direction refuses.

## Rules

- **Readings, not styles.** "Who is still here" is a reading of the hard part, "the logbook" one of the subject; "editorial" is a style label and doesn't count. Each reading carries a signature in the first viewport.
- **Signature from the hard part.** On a screen with a job it draws a relation: against a limit, before and after, one against many, now against normal. Objects of the trade lend words, materials and shapes. On a page the subject itself may carry it: "the hero *is* a tide table". It is read without help, or the familiar form wins. "Brutalist", "bold typography", fonts or hex codes alone don't.
- **Signatures per range** (Range, below). Remove the decoration that adds least.
- **Every option is checked against the stub:** references, palettes, bundles. None uses a rejected default or its next default.
- The full brief may add rejected defaults. It drops one only when the user chooses it; then it is a deliberate exception.
- **Self-test.** "Would I make this for any similar product?" Yes: the signature or the silhouette is generic. Change one, ask again.
- **Desire, not just absence.** Name what makes this product worth looking at, not only what it avoids.
- Confirmed library: the ledger is the brief; only reshape reopens it, for its reopened slots. `tune` writes no new brief: the part follows the existing brief or the locked design.

The full brief goes into the pilot response and, on confirmation, the DESIGN.md ledger. The silhouette goes in the screen file's Structure.

## Range

Picked or asked as `intake/questions.md` → Levels says, never silent. State it at Ground and in the pick with its reason: `Range: Bold — [suggested] portfolio`. The user changes it by naming a level. A confirmed range holds on later screens unless the surface changes.

| | Safe | Distinct | Bold |
|---|---|---|---|
| directions | 3; one may be close to the category | 3; one may be the familiar object, named as that | 3 distinct + a labelled outlier |
| signatures | 1 | 1 | 2: one visual, one motion |
| motion | by context | by context | usually one signature moment (`elements/motion.md` → Read the screen) |

The skeleton stays conventional at every range, and every range has clear color jobs and one lead: that is clarity, not boldness. Bold raises the stack threshold (`rules/base.md` → Tiers): a failure signal, not an allowance. Record each intentional tell with its reason. The outlier is never **Recommended** unless the user asked for boldness.

## Start from the surface

A starting point, not a limit: a brief that asks for more or less character moves it, with the reason in the Range line.

| kind | starting range | where character goes |
|---|---|---|
| personal site, portfolio, event, campaign | Bold | composition, type, hero, signature motion |
| marketing, product site, nonprofit | Distinct; Bold for a launch | hero, section rhythm, image treatment |
| commerce, editorial, docs | Distinct | product presentation, reading type; Safe checkout and docs navigation |
| AI chat | Distinct | empty state, streaming, thinking, composer |
| app, dashboard, admin on the web | Distinct | what leads the screen (`direction/first-view.md`), the color jobs, how data is drawn; then onboarding and empty states |
| native mobile | Safe | what leads the content, accent, illustration, first run, one motion moment inside the platform system |
| native desktop | Safe | app icon, about window, empty states, document surfaces |
| regulated: banking, health, government, legal | Safe | clarity and evidence of trust; no outlier unless asked |

What usually moves it:

- up for something met once or twice. Used all day: less motion, no surprises in controls; color, type and drawn data keep their strength. A move costs time at every repeat, a color costs nothing;
- down when the market note documents restraint as a trust signal for this audience;
- a little toward a taste the user stated before. Taste alone is no reason for Bold.

Name the reason, tag the source. An explicit choice wins. Regulated: more than Safe is offered with its cost (trust, clarity, review effort), never picked alone; a named Bold applies.

**Mixed products** split by surface: Bold for the occasional marketing site, Distinct for the daily web app. Baseline: DESIGN.md `settings.range`; a screen file's `range:` overrides it (`delivery/design-md.md`).

## Diverge

At Ground, 8–12 readings of the subject's world, at least three from outside screens: print, signage, instruments, packaging, architecture, craft tools. A screen with a job: at least two of the three kept answer the hard part with a picture of the relation. Score fit, distinctness, buildability; keep the three that differ most (plus the outlier on Bold). Record only count and shortlist. No extra question.

## Place the moves

- Use the "where character goes" column. Never spend boldness on navigation, standard flows, forms or dialogs.
- A signature is recognizable without changing how anyone completes a task.
- Motion gets a reduced-motion equivalent. No motion where the surface forbids it.

## Guardrails

Every bundle, outlier included, passes `direction/pick.md` → Pre-check. Range never changes floors, Hard rules, native conventions, preserved slots, the first-viewport gate or the wave test.
