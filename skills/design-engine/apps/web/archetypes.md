# Web archetypes

Page structures beyond the stock template. Each surface file lists its archetypes with **use when**, **structure**, **seen at** (observed sites, not endorsements; verify before citing) and **slop guard** (how the archetype itself becomes a tell). Mobile and desktop screens don't use these: their structure comes from the profile.

## When

- `sketch`: page structure is open (no locked layout, the user didn't describe the sections).
- `reshape`: the silhouette test fails.
- `tune`: skip, unless the part *is* the page structure.

## Choose

Models pick their favorite layout every time. So the model proposes and the user picks.

1. **Propose.** From the surface file, shortlist 2–4 archetypes whose *use when* fits the real content and conversion goal. Drop any whose prerequisite is missing (no product photography → no cinematic storytelling; no release history → no changelog homepage).
2. **Pick.**
   - User present: the shortlist rides in the routing question, one line each, one **Recommended** with a reason. No routing question: it rides in the direction pick. Never a turn of its own.
   - Unattended: deliver the shortlist as the open question, stop. Never pick by preference.
   - An archetype that departs from the platform skeleton (command-palette-first, canvas workspace, OS metaphor) is offered with its cost (`UX-H12`) and must still pass `UX-H1` and `UX-H3`. Never **Recommended** for a standard task.
3. **Bend it.** A skeleton, not a template. Change at least one thing for this subject (section order, grid, the hero's artifact). Record it in the brief's silhouette, or as the plan check's second distinctive choice.

Archetypes combine when they don't fight: product-as-hero + document-style body works; cinematic storytelling + bento doesn't. One primary archetype per page.

## Layout patterns

Patterns that sit inside an archetype. They are neither archetypes nor styles: each one earns its place only under its condition.

| pattern | use only when | a tell when |
|---|---|---|
| bento grid | the items really differ in size and weight, so tile size shows rank | used by reflex (`craft/anti-slop.md` → Soft tells → Layout) |
| stepped conversion | the offer is a sequence the visitor walks through (choose, set up, launch), one band per step, each ending in the same action | steps invented to fill the page |
| isometric perspective | the subject is spatial: a building, a floor plan, a network, a device stack | perspective laid over flat software as decoration |

## Hero

Whatever the archetype, the hero states a thesis from the subject's own world: its materials, instruments, artifacts, vernacular. Good openings: the product's real UI doing its job, a working input, the field's most characteristic object or document, a real number with its source. "Big number + small label + supporting stats + gradient accent" is the template answer: a tell unless the number is the product (a price, a live status, a score).
