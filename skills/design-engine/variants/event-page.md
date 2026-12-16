# Event and Conference Variant

Variant of the marketing surface. Adds only what an event page adds.

## Required context

- event name, date, format (in-person, virtual, hybrid);
- real speakers, agenda, sponsors, and ticket pricing available;
- registration deadline or capacity constraints, if real.

Never invent: speakers, agenda items, sponsors, prices, capacity, or deadlines.

## Decisions

### Date and urgency treatment

- Simple date block
- Countdown timer, only to a real date (`UX-F3`)
- Deadline banner (limited seats, early-bird pricing), only from real data with its source recorded (`UX-F3`)

### Agenda presentation

- Day-by-day tabs
- Track grid (parallel sessions)
- Vertical timeline
- "Agenda coming soon" placeholder

### Speaker presentation

- Photo grid with name and title
- Featured keynote speakers with a supporting grid
- List only, no photos

### Ticket tiers

- Single ticket type
- Multiple tiers with feature comparison
- Free with required registration

### Registration path

- Inline registration form
- Handoff to an external ticketing platform
- Waitlist only (sold out or capacity-limited)

## Theme from the event

Draw the page's look from the event's own phenomenon, not from a festival template. Example: an eclipse festival takes its forms from circles and arcs, and spends one bright accent once per screen, the way the corona flashes once. The easy recipe for such a page is a stack of tells to avoid: web glass panels, a reflex display face, glow shadows, neon on near-black (`craft/anti-slop.md` → Soft tells).

## Required states

- Past-event mode (recap instead of registration CTA)
- Sold out
- Registration closed

