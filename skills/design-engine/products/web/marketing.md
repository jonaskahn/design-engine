# Marketing surface

## Required context

Collect only what is missing: product or offer and real capabilities · audience and problem · value proposition, or labeled copy placeholder · primary conversion action · essential sections (features, process, pricing, FAQ, others) · available product visuals, brand assets · real usable proof (approved metrics, logos, testimonials, case studies).

Never invent claims, outcomes, customers, testimonials, prices, guarantees, integrations.

Top three visitor tasks: brief's Tasks line (`direction/brief.md` → Line sources). Pricing shows real total and terms up front; no fake countdowns or invented demand (`UX-F3`).

## Decisions

Structure open: pick an archetype first (below; `products/web/page-structures.md`), then fill it in.

- **Hero format:** full-screen image or visual background · large headline plus product visual · minimal oversized headline · split story and product visual · motion- or video-led
- **Hero emphasis:** value proposition · product name · brand name · product visual or interface preview
- **Navigation:** very simple top · transparent floating · solid fixed · minimal, in the hero
- **Feature narrative:** large visual blocks · card grid · vertical section-by-section · alternating left-right · timeline or process story
- **Trust evidence:** verified metrics or outcomes · customer-logo strip (only user-approved logos) · real testimonial cards · case-study section · no social proof: labeled placeholder, or omit
- **Final conversion action:** one primary button · lead-capture form · direct contact · demo or intro-call booking · keep exploring before committing

Forms: minimum fields, clear success state; no sensitive information without a product need.

## Emphasis

Visual prominence serves the primary conversion action.

## Archetypes

### Cinematic product storytelling
**Use when:** hero product with a real visual story, quality media (renders, film, photography).
**Structure:** full-viewport chapters, one claim and visual each; pinned media changing on scroll; compare/specs and buy last; sticky local nav with name and buy button.
**Seen at:** apple.com product pages, polestar.com model pages.
**Slop guard:** native scroll-driven animation makes it the new fade-up. Animate the product, never headings; every chapter works with motion off.

### Product-as-hero (live functional hero)
**Use when:** the first action *is* the pitch: search, booking, quoting, converting, editing.
**Structure:** hero is a working input or live product with real defaults; proof, explanation below; minimal nav; input owns the fold.
**Seen at:** uber.com ("Where to?"), wise.com (live quote calculator), google.com.
**Slop guard:** *fake* interactive mockup (window dots, typing cursor, looping recording). Real thing, or marked static screenshot.

### Document-style landing
**Use when:** developer or technical audience, open source, research, standards.
**Structure:** one column at a real measure (`UX-S7`); real headings, code blocks, tables, inline links; no cards or hero art; install or quickstart on the first screen.
**Seen at:** htmx.org, sqlite.org, RFC-style project pages.
**Slop guard:** "plain brutalist" affectation on consumer products. Only for audiences reading docs for pleasure.

### Changelog-as-homepage
**Use when:** fast-shipping tool; velocity is the argument; release history is real.
**Structure:** dated entries, newest first, each with media and a one-line claim; positioning in compact header; signup persistent, secondary.
**Seen at:** linear.app/changelog, raycast.com/changelog.
**Slop guard:** invented cadence, empty entries. Never fabricate releases; under ~6 real entries, pick another archetype.

### Split-screen sticky narrative
**Use when:** process or multi-part feature; text and visual stay paired.
**Structure:** visual column pinned; other scrolls short steps, each swapping visual state. Narrow: visual above text.
**Seen at:** stripe.com feature pages, apple.com privacy and feature explainers.
**Slop guard:** with 01/02/03 numbering it is the stock "how it works". Label steps with domain verbs, not numbers.

### Configurator-led page
**Use when:** options change price, look or delivery (cars, hardware, furniture, plans).
**Structure:** large visual canvas; options rail; persistent price/summary with financing, delivery; shareable configuration URL.
**Seen at:** polestar.com, porsche.com, apple.com/shop/buy-mac.
**Slop guard:** low; needs real data. Never fake options to fill the rail.

### Manifesto / long-letter
**Use when:** founder-led launch, point of view, category argued into existence.
**Structure:** signed letter or essay, large readable type; product enters as evidence partway; one CTA at the end.
**Seen at:** basecamp.com/hey-style launch letters, studio and lab announcements.
**Slop guard:** forced-contrast copy ("Not a tool. A movement."), em-dash cadence. A person's voice, not a deck.

### Index / directory homepage
**Use when:** many products, integrations, templates; finding beats persuading.
**Structure:** search or filter on top; dense scannable index (name, one-line description, category), no feature-card fluff; detail pages persuade.
**Seen at:** developers.google.com product directory, aws.amazon.com/products, zapier.com/apps.
**Slop guard:** index of icon tiles in rounded squares. Text-first rows; icons optional.

### Comparison-first page
**Use when:** buyers choose between known options (plans, models, competitors).
**Structure:** comparison first (sticky-header table or side-by-side columns, honest differences); explanation after.
**Seen at:** apple.com/iphone/compare, Tesla model compare pages.
**Slop guard:** three-tier pricing cards with a "most popular" ring (`rules/anti-slop.md` → Soft tells). Real comparisons: rows that matter, admitted trade-offs.

### Campaign / poster page
**Use when:** short-lived launch, event, drop or announcement; one message.
**Structure:** one oversized type or image composition per screen; few sections; countdown or date only if real; art-directed per campaign.
**Seen at:** nike.com campaign pages, Spotify Wrapped landing pages.
**Slop guard:** oversized headline with crushed negative tracking as the only idea. Needs an art-direction concept from the campaign's subject.

### Section-level alternatives to the stock sequence

Form from content, not habit (stock sequence: `rules/anti-slop.md` → Soft tells):

- **Proof:** one deep case study with real numbers beats logo strip plus three testimonials; own public numbers (status page, open-source stars, docs traffic) beat invented ones.
- **Features:** show it working (annotated screenshot, short real clip), not icon cards; group by job, not in threes.
- **Pricing:** calculator for usage-based; one plan stated plainly; comparison table for many.
- **Footer:** sitemap only for that many pages; else contact, legal, one secondary path.
