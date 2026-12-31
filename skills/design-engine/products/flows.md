# Flows

A flow is a task that several products share. It adds to the routed surface or app file and never replaces it. Read one heading only: whole in `sketch` and `reshape`, its Required states (Onboarding: its Empty-state catalog) in `tune` and `review`. Choosing one: `products/index.md` → Flow.

Contents: Booking · Community and social · Donation · Event page · First run · Onboarding and empty states

## Booking

Variant of the marketing or application surface, or mobile (standalone page, flow inside a web product, or native app flow). Adds only what booking adds.

### Required context

- what is being booked (appointment, table, room, service) and typical duration;
- real availability source or constraints, if known;
- required customer information at booking time;
- cancellation, rescheduling, or deposit policy, if real.

Never invent: availability, time slots, or pricing.

### Decisions

- **Availability presentation:** Month calendar with available days highlighted · Week strip · Next-available list (no calendar) · Date-then-time-slot two-step selection
- **Selection order:** Service or resource first, then time · Time first, then service or resource · Combined single-step selection
- **Minimum field set:** Name and contact only · Name, contact, and party size or resource detail · Full intake form with notes or special requests
- **Account requirement:** Guest booking allowed · Account required · Guest booking with optional account creation
- **Confirmation:** On-screen confirmation only · Confirmation plus email/SMS notice · Calendar-file (.ics) offer

### Required states

- No availability for the selected date
- Fully booked date
- Slot taken mid-booking (race condition)
- Time-zone mismatch between user and venue
- Past booking cutoff
- Booking confirmed
- Cancel or reschedule flow

## Community and social

Variant of the application or content surface, or mobile. Adds only what a feed-and-community surface adds.

### Required context

- the community's purpose and topic scope;
- whether content is user-generated, curated, or both;
- moderation model: self-moderated, staffed moderation, or automated.

Never invent: user names, avatars, post content, or engagement counts. Do not design mechanics that misrepresent actual activity levels.

### Decisions

- **Feed model:** Chronological feed · Ranked or algorithmic feed · Following-vs-discover split · Category-first forum index (no unified feed)
- **Composer surface:** Always-visible inline composer · Modal or dedicated composer screen · Floating action button opens composer (Android only; iOS uses a toolbar or tab-bar action, `products/mobile-app.md` → Decisions)
- **Thread presentation:** Flat comments, no nesting · Nested replies with a depth cap · Q&A style with an accepted-answer marker
- **Reaction and voting model:** Simple like or heart · Multiple reaction types · Upvote/downvote scoring · No reactions, comments only
- **Notification surface:** In-app notification center · Badge counts only, no dedicated center · Real-time inline updates (new posts banner)
- **Moderation affordances:** Report content · Hide or mute · Lock or pin (moderator-only) · Dedicated moderation queue

### Required states

- Empty feed for a brand-new user
- No results for a search or filter
- Content removed by moderation
- User blocked or muted
- Rate-limited posting
- Content pending moderation approval
- Real-time arrival of new content while viewing

## Donation

Variant of the marketing or commerce surface. Adds only what a donation or fundraising page adds.

### Required context

- organization mission and the cause being supported;
- real impact figures, beneficiary information, or financial ratios, if approved for use;
- donation processor or payment mechanism available;
- fund designations, if multiple causes or campaigns exist.

Never invent: impact figures, beneficiary stories, financial ratios, charity ratings, or tax-deductibility claims.

### Decisions

- **Impact storytelling model:** Single central story or cause · Multiple program areas presented side by side · Data-led (verified metrics and outcomes)
- **Donation form placement:** Embedded directly in the hero · Sticky donation panel throughout the page · Dedicated donation section lower on the page · Handoff to an external donation processor
- **Amount presentation:** Preset amount buttons with a custom-amount option · Custom amount only · Suggested impact framing per amount (only with real, approved figures)
- **Giving frequency:** One-time only · Recurring offered prominently, nothing preselected (`UX-F3`) · Equal one-time and recurring options
- **Progress display:** Goal progress bar or meter, only with real, current numbers · No progress display
- **Fund designation:** Single fund, no choice needed · Dropdown or selector for multiple funds or campaigns

### Required states

- Goal reached
- Campaign ended
- Donation processing error

## Event page

Variant of the marketing surface. Adds only what an event page adds.

### Required context

- event name, date, format (in-person, virtual, hybrid);
- real speakers, agenda, sponsors, and ticket pricing available;
- registration deadline or capacity constraints, if real.

Never invent: speakers, agenda items, sponsors, prices, capacity, or deadlines.

### Decisions

- **Date and urgency treatment:** Simple date block · Countdown timer, only to a real date (`UX-F3`) · Deadline banner (limited seats, early-bird pricing), only from real data with its source recorded (`UX-F3`)
- **Agenda presentation:** Day-by-day tabs · Track grid (parallel sessions) · Vertical timeline · "Agenda coming soon" placeholder
- **Speaker presentation:** Photo grid with name and title · Featured keynote speakers with a supporting grid · List only, no photos
- **Ticket tiers:** Single ticket type · Multiple tiers with feature comparison · Free with required registration
- **Registration path:** Inline registration form · Handoff to an external ticketing platform · Waitlist only (sold out or capacity-limited)

### Theme from the event

Draw the page's look from the event's own phenomenon, not from a festival template. Example: an eclipse festival takes its forms from circles and arcs, and spends one bright accent once per screen, the way the corona flashes once. The easy recipe for such a page is a stack of tells to avoid: web glass panels, a reflex display face, glow shadows, neon on near-black (`rules/anti-slop.md` → Soft tells).

### Required states

- Past-event mode (recap instead of registration CTA)
- Sold out
- Registration closed

## First run

The first minutes in a phone or desktop app. Adds only what starting for the first time adds. A web product with accounts and teams: Onboarding and empty states, below.

### Required context

- the first useful result: the one thing that makes a person say "it works" (first expense added, first photo edited);
- what that result really needs: which data, which permission, an account or not;
- what the app can show before the person has typed anything.

Never invent: people, records or results that look like the person's own.

### Decisions

- **Way to the first result:** count the taps and fields from the icon to it, and write the number down. Every step that isn't needed for it moves to later.
- **Start:** Phone: try it first, sign in when something has to be saved or shared · Sign in first, only when nothing works without an account, with the reason on the screen. Desktop: Create or open, with recent files as soon as there are some · Straight into an empty document
- **Asking:** at the moment a step uses the answer, never in a block at the start. System permissions the same way (`platforms/duties/mobile.md` → Between screens).
- **Explaining:** Nothing, the first screen explains itself (**Recommended**) · One tip beside the part it is about · A short tour, only when the way of working is new to people
- **First screen without data:** says what will be here, why it is empty, and one action. A sample is labelled as a sample and goes away in one step.

Tips can be skipped, all at once, and never come back by themselves. Help keeps them.

### Required states

- Skipped
- Stopped in the middle, then opened again: goes on at the same step, with what was typed
- Came back days later without a first result
- No network at the first start
- Permission refused: the way without it
- Signed in on a second device: no first run again

## Onboarding and empty states

Variant of the application surface, or the marketing surface (when signup is the surface). A phone or desktop app: First run, above, and from here only the Empty-state catalog. Adds only what onboarding and empty states adds.

### Required context

- what a new user must accomplish to reach first value ("activation");
- whether the product supports team invites or role-based permissions;
- whether sample or demo data is available to seed a first-use experience.

### Decisions

- **Onboarding shape:** Linear checklist with completion tracking · Stepped wizard, one decision per screen · Progressive contextual hints inside the real product · Pre-seeded sample data the user can explore or discard · No guided onboarding, explore freely
- **Progress visibility:** Persistent progress indicator · Dismissible checklist · No visible progress tracking
- **Skip and resume:** Onboarding can be skipped entirely · Onboarding can be skipped but resumed later · Onboarding is required to proceed
- **Invite and permission placement:** Invite prompted during onboarding · Invite available later from settings, not forced early · No multi-user invite needed
- **Activation moment:** Define concretely what action marks a user as "activated" — this should drive what the checklist or wizard optimizes for.

### Empty-state catalog

Each empty state must specify what happened, why, and one clear next action:

- First-use empty state (nothing created yet)
- User-cleared empty state (user deleted everything)
- Filtered-empty state (results exist but the current filter hides them)
- Permission-limited empty state (content exists but the user cannot see it)
- Error-driven empty state (data failed to load, distinct from genuinely empty)

Distinguish loading state from empty state explicitly — never show an empty-state message while data is still loading.
