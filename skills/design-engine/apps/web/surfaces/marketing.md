# Marketing surface

Contents: Required context · Decisions · Emphasis · Archetypes

## Required context

Collect only what is missing:

- product or offer and its real capabilities;
- target audience and problem being addressed;
- value proposition or a labeled copy placeholder;
- primary conversion action;
- essential features, process, pricing, FAQ, or other required sections;
- available product visuals and brand assets;
- real proof that may be used, such as approved metrics, logos, testimonials, or case studies.

Never invent: claims, outcomes, customers, testimonials, prices, guarantees, or integrations.

The top three visitor tasks go on the brief's Tasks line (`direction/brief.md` → Line sources). Pricing pages show the real total and terms up front; no fake countdowns or invented demand (`UX-F3`).

## Decisions

Page structure open: pick an archetype first (Archetypes below, procedure in `apps/web/archetypes.md`). The decisions below fill it in.

### Hero format

- Full-screen image or visual background
- Large headline with a product visual
- Minimal oversized headline
- Split product story and product visual
- Motion- or video-led hero

### Hero emphasis

- Value proposition
- Product name
- Brand name
- Product visual or interface preview

### Navigation

- Very simple top navigation
- Transparent floating navigation
- Solid fixed navigation
- Minimal navigation in the hero

### Feature narrative

- Large visual blocks
- Card grid
- Vertical section-by-section explanation
- Alternating left-right sections
- Timeline or process story

### Trust evidence

- Verified metrics or outcomes
- Approved customer-logo strip (only logos the user has approved)
- Real testimonial cards
- Case-study section
- No social proof available; use a clearly labeled placeholder or omit the section

### Final conversion action

- One primary button
- Lead-capture form
- Direct contact details
- Demo or introductory-call booking
- Continue exploring content before committing

For forms, define the minimum necessary fields and a clear success state. Do not request sensitive information without a product need.

## Emphasis

Visual prominence must support the primary conversion action.

## Archetypes

### 1. Cinematic product storytelling
- **Use when:** a hero product with a real visual story and high-quality media (renders, film, photography).
- **Structure:** full-viewport chapters, each one claim with one visual; pinned media that changes with scroll; a compare/specs block and the buy action at the end; a sticky local nav with product name and buy button.
- **Seen at:** apple.com product pages, polestar.com model pages.
- **Slop guard:** native scroll-driven animation makes this cheap, so it becomes the new fade-up. Animate the product, never the headings. Every chapter has to work with motion off.

### 2. Product-as-hero (live functional hero)
- **Use when:** the first action *is* the pitch: search, booking, quoting, converting, editing.
- **Structure:** the hero is a working input or a live embedded product with real defaults; proof and explanation sit underneath; the nav stays minimal so the input owns the fold.
- **Seen at:** uber.com ("Where to?"), wise.com (live quote calculator), google.com.
- **Slop guard:** a *fake* interactive mockup (window dots, typing cursor, looping screen recording) is the slop version. It must be the real thing or a clearly marked static screenshot.

### 3. Document-style landing
- **Use when:** developer or technical audiences, open-source projects, research, standards.
- **Structure:** one readable column at a real measure (`UX-S7`), actual headings, code blocks, tables, inline links; no cards, no hero art; install or quickstart within the first screen.
- **Seen at:** htmx.org, sqlite.org, many RFC-style project pages.
- **Slop guard:** "plain brutalist" worn as an affectation on a consumer product. It only works when the audience reads docs for pleasure.

### 4. Changelog-as-homepage
- **Use when:** fast-shipping tools where velocity is the argument and the release history is real.
- **Structure:** dated entries, newest first, each with media and a one-line claim; the positioning statement lives in a compact header; signup is persistent but secondary.
- **Seen at:** linear.app/changelog, raycast.com/changelog.
- **Slop guard:** invented cadence or empty entries. Never fabricate releases; with fewer than ~6 real entries, pick another archetype.

### 5. Split-screen sticky narrative
- **Use when:** explaining a process or a multi-part feature where text and visual must stay paired.
- **Structure:** one column stays pinned with the visual; the other scrolls through short steps, each swapping the visual state. Collapses to visual-above-text on narrow screens.
- **Seen at:** stripe.com feature pages, apple.com privacy and feature explainers.
- **Slop guard:** combined with 01/02/03 step numbering it becomes the stock "how it works". Label steps with verbs from the domain, not numbers.

### 6. Configurator-led page
- **Use when:** products with options that change the price, look, or delivery (cars, hardware, furniture, plans).
- **Structure:** large visual canvas; options rail; persistent price/summary with financing and delivery; shareable configuration URL.
- **Seen at:** polestar.com, porsche.com, apple.com/shop/buy-mac.
- **Slop guard:** low, because it needs real data. Don't fake options to fill the rail.

### 7. Manifesto / long-letter
- **Use when:** a founder-led launch, a point of view, a category being argued into existence.
- **Structure:** a signed letter or essay in large readable type; the product appears as evidence partway through; one CTA at the end.
- **Seen at:** basecamp.com/hey-style launch letters, many studio and lab announcement pages.
- **Slop guard:** forced-contrast copy ("Not a tool. A movement.") and em-dash cadence. It must sound like a person, not a deck.

### 8. Index / directory homepage
- **Use when:** a company with many products, integrations, or templates, where finding beats persuading.
- **Structure:** search or filter at the top, then a dense, scannable index (name, one-line description, category) with no feature-card fluff; detail pages carry the persuasion.
- **Seen at:** developers.google.com product directory, aws.amazon.com/products, zapier.com/apps.
- **Slop guard:** an index of icon tiles in rounded squares. Prefer text-first rows; icons are optional.

### 9. Comparison-first page
- **Use when:** buyers arrive deciding between known options (plans, models, competitors).
- **Structure:** opens with the comparison: a sticky-header table or side-by-side columns with honest differences; explanation after.
- **Seen at:** apple.com/iphone/compare, Tesla model compare pages.
- **Slop guard:** the three-tier pricing card with a "most popular" ring (Soft tell, `craft/anti-slop.md` → Soft tells). A real comparison table has rows that matter and admits trade-offs.

### 10. Campaign / poster page
- **Use when:** a short-lived launch, event, drop, or announcement with one message.
- **Structure:** one oversized typographic or image composition per screen, few sections, a countdown or date only if real, art-directed per campaign.
- **Seen at:** nike.com campaign pages, Spotify Wrapped landing pages.
- **Slop guard:** oversized headline with crushed negative tracking as the only idea. The composition needs an art-direction concept from the campaign's subject.

### Section-level alternatives to the stock sequence

When a section is needed, pick its form from the content, not from habit:

- **Proof:** one deep case study with real numbers beats a logo strip and three testimonials. A product's own public numbers (status page, open-source stars, docs traffic) beat invented ones.
- **Features:** show the feature working (an annotated screenshot, a short real clip) instead of an icon card; group by job, not by count of three.
- **Pricing:** a calculator for usage-based pricing; a single plan stated plainly when there's one; a comparison table when there are many.
- **Footer:** a sitemap only if the site has that many pages; otherwise contact, legal, and one secondary path.
