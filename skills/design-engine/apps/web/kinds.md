# Web kinds

Verified as of: 2026-12-13. Sources: https://design-system.service.gov.uk/patterns/ · https://www.w3.org/TR/WCAG22/

## How a kind works

A kind adds open points to the routed surface or app file. It never picks a layout, a pattern or a look: those come from the user's answers, the research and the direction pick. The novelty budget still holds (`UX-H12`). The platform profile stays the base: a kind never overrides a platform convention. Load only the matching heading (`SKILL.md` → Kind). No heading matches: no kind, nothing else changes.

| part | rule |
|---|---|
| **Ask** | Questions that change the result. They join the routing or pick turn and count toward its limit; they overflow first (`core/ask.md` → Turns). Skip what the request, code, library or market already answers. |
| **Look up** | Research inside the shared budget (`core/research.md` → Budget). Official platform pages first, then 3–5 shipped products in the same category and market. A finding is an option with its source, never a rule. No web tools: ask instead, and Build Notes say "kind research not run". |
| **Watch for** | Floors, laws and failure modes. Each points to the rule that owns it. |
| **Borrow** | Whose Required context the kind reuses. |

## Learning and courses

- **Ask:** Who learns: self-paced, cohort or assigned by a school or employer? What does one session hold (video, reading, exercise, quiz, live class)? How is progress shown, and do certificates exist? Is the teacher or admin side in scope?
- **Look up:** 3–5 course products in the same subject and market; caption and transcript needs (WCAG 2.2, 1.2); any school standard the product must plug into (LTI, SCORM) when the user names one.
- **Watch for:** captions and transcripts for media · progress and completion from real data only (`UX-F3`) · streaks and reminders that pressure (`UX-S12`) · learners under 18: the market's consent and data rules.
- **Borrow:** content (lessons) and application (learner dashboard).

## Public service and government forms

- **Ask:** Which service, and who uses it (citizens, businesses, staff)? Can it be done in one sitting, or does it need saving and returning? What proof or documents does it ask for? Is there an offline or assisted route?
- **Look up:** the country's own service design system or standard first (for the UK, the GOV.UK patterns above); the legal accessibility floor of the market; 2–3 live services of the same kind.
- **Watch for:** the market's legal floor (`markets/details.md` → What a market changes) · one thing per page versus long forms: an open question, decided by the service, not by taste · plain words, errors that say what and how (`UX-H5`) · never lose work (`UX-H8`) · no time limit without a way to extend.
- **Borrow:** application, with `craft/forms.md`.

## Local business

- **Ask:** What kind of place (restaurant, clinic, salon, hotel, shop)? What should a visitor do first: call, book, order, find the way, see prices? Which of these are real today (opening hours, menu, price list, booking system)?
- **Look up:** 3–5 places of the same kind in the same city or market; the local platforms people already use there for maps, reviews, booking and messaging (`markets/index.md`).
- **Watch for:** hours, prices, reviews and photos from the owner only, never invented (`UX-F3`) · phone and address in text, tappable · menus and price lists as text, not images · health or legal claims for clinics.
- **Borrow:** marketing; the booking variant when people book.

## Media and streaming

- **Ask:** What media (video, music, podcasts, live)? Free, ad-supported or paid? Who browses: one person, a household with profiles, children? Which devices matter beyond the browser?
- **Look up:** 3–5 services in the same medium and market; the platform's media session and picture-in-picture support; caption and audio description needs.
- **Watch for:** player controls by keyboard and screen reader · captions and audio description · autoplay with sound (`craft/motion.md` → Eye comfort) · content ratings and child profiles where the market requires them · cancellation no harder than sign-up (`UX-H9`).
- **Borrow:** content (detail pages) and commerce (plans and checkout).

## Public community or forum site

- **Ask:** Read-mostly or posting-heavy? Who moderates, and what tools do they need? Real names, handles or anonymous? Is search engine traffic important?
- **Look up:** 3–5 communities of the same topic and size; the market's rules on user content, reporting and age.
- **Watch for:** reporting and blocking reachable from every post · activity and member counts from real data (`UX-F3`) · long threads that stay readable and linkable · personal data in profiles.
- **Borrow:** the community-social variant on content or application.

## Status page

- **Ask:** Which components and regions are listed? Who writes incidents, and how fast? Can people subscribe, and by which channel? Is past uptime shown?
- **Look up:** 3–5 status pages of products in the same field; how incidents are worded there.
- **Watch for:** status never by color alone (`UX-F2`) · times with time zone · the page must work when the main product is down: no shared login or heavy scripts · plain incident wording, no blame and no guesswork.
- **Borrow:** content.

## Sign-in and account pages

- **Ask:** Which ways to sign in (password, passkey, email link, social, company single sign-on)? Is there sign-up, or invitation only? What lives in account settings: profile, security, billing, data export, delete?
- **Look up:** the platform and browser guidance for passkeys and password managers; the sign-in methods people expect in the market (`markets/index.md`); 3–5 products in the same category.
- **Watch for:** fields that work with password managers and autofill · errors that don't reveal whether an account exists · account deletion no harder than sign-up (`UX-H9`) · consent never pre-checked (`UX-F3`).
- **Borrow:** application, with `craft/forms.md`.

## Pricing page

- **Ask:** How many plans, and what really differs between them? Monthly, yearly, usage-based or seats? Which taxes and currencies? Is there a free plan or a trial, and what happens when it ends?
- **Look up:** 3–5 products in the same category and market; the market's rules on showing prices with tax and on renewals.
- **Watch for:** the full price before checkout (`UX-F3`) · trial-to-paid terms in plain words · no pre-selected add-ons · a comparison that works without hover and on a phone.
- **Borrow:** marketing, with commerce for checkout.

## Crowdfunding and auctions

- **Ask:** Donations, rewards, equity or auction? What happens when a goal is missed or a bid is beaten? Who checks the people asking for money?
- **Look up:** 3–5 platforms of the same model in the market; the market's rules on fundraising, auctions and payment holds.
- **Watch for:** totals, backers and bids from real data only (`UX-F3`) · deadlines from real end times, with time zone · fees and refund rules before payment · no pressure wording (`UX-H9`).
- **Borrow:** commerce; the nonprofit-donation variant for donations.

## Developer portal and API docs

- **Ask:** Who reads: first-time evaluators or daily users? Reference only, or guides and tutorials too? Which languages need code samples? Is there an API key or console flow in scope?
- **Look up:** 3–5 developer portals in the same field; how they handle versioning, search and copyable samples.
- **Watch for:** code readable and copyable without a mouse · version shown on every page · secrets never in samples · search that finds endpoints by name.
- **Borrow:** content; application for the console.

## Help center

- **Ask:** Who comes here, and from where (inside the product, from search, from an error)? Articles only, or contact, chat and tickets too? How many languages?
- **Look up:** 3–5 help centers in the same category; the support channels people expect in the market.
- **Watch for:** search first, with results that make sense out of context · contact options never hidden behind articles (`UX-H9`) · dates on articles that can go stale · screenshots with text alternatives.
- **Borrow:** content.
