# Web Layout Archetypes

Page structures that go beyond the stock template. Each branch file lists archetypes with **use when**, **structure**, **seen at** (observed reference sites, not endorsements; verify before citing), and **slop guard**, meaning how the archetype itself turns into a tell.

| core branch | file |
|---|---|
| marketing | [marketing.md](marketing.md) |
| application-ui | [application.md](application.md) |
| ecommerce | [ecommerce.md](ecommerce.md) |
| content-docs | [editorial.md](editorial.md) |
| personal-website | [personal.md](personal.md) |
| ai-chat | [ai-chat.md](ai-chat.md) |

Read only the file for the routed core. Mobile and desktop native screens don't use these; their structure comes from the platform profile.

## When to read

In `build-new`, read it when page structure is open: no locked layout, and the user hasn't described the sections. In `redesign`, read it when the silhouette test in `anti-slop.md` fails. Skip it in `fix-part` unless the part *is* the page structure.

## Choosing an archetype

Models pick their favorite layout every time; a model can't roll its own dice. So separate *proposing* from *picking*:

1. **Propose.** From the branch file, shortlist 2–4 archetypes whose *use when* fits the real content and conversion goal. Drop any whose prerequisite is missing (no product photography → no cinematic storytelling; no release history → no changelog-as-homepage).
2. **Pick.**
   - User present: offer the shortlist as options with one line each, and recommend one with a reason.
   - Unattended: pick by an outside seed, not by preference. Take the brief's product or project name, sum its character codes, and use the remainder after dividing by the shortlist length as a 0-based index. If a script can run, compute it; otherwise do the arithmetic. Record the seed and result in Build Notes.
3. **Bend it.** An archetype is a skeleton, not a template. Change at least one thing for this subject (section order, grid, the hero's artifact), and record that change as one of the two distinctive choices the slop check requires.

Archetypes can combine when they don't fight: product-as-hero + document-style body works, cinematic storytelling + bento doesn't. Use one primary archetype per page.

## Grounding the hero

Whatever the archetype, the hero states a thesis drawn from the subject's own world: its materials, instruments, artifacts, and vernacular. Good openings: the product's real UI doing its job, a working input, the most characteristic object or document of the field, a real number with its source. "Big number + small label + supporting stats + gradient accent" is the template answer. It counts as a tell unless the number is the product (a price, a live status, a score).
