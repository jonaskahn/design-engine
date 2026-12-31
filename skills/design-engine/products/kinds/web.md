# Web kinds

Verified as of: 2026-12-13. Sources: https://design-system.service.gov.uk/patterns/ · https://www.w3.org/TR/WCAG22/

Contents: Learning and courses · Public service and government forms · Local business · Media and streaming · Public community or forum site · Status page · Sign-in and account pages · Pricing page · Crowdfunding and auctions · Developer portal and API docs · Help center · Clinical and care

How a kind works: `products/index.md` → Kind. Look up adds to 3–5 shipped products of the same category and market.

## Learning and courses

- **Ask:** Self-paced, cohort, or assigned by school or employer? Session content (video, reading, exercise, quiz, live class)? Progress display, certificates? Teacher or admin side?
- **Look up:** a named school standard (LTI, SCORM).
- **Watch for:** media captions and transcripts (WCAG 2.2, 1.2) · progress, completion from real data only (`UX-F3`) · pressuring streaks and reminders (`UX-S12`) · learners under 18: market consent and data rules.
- **Borrow:** content (lessons), application (learner dashboard).

## Public service and government forms

- **Ask:** Which service, for whom (citizens, businesses, staff)? One sitting or save-and-return? Proof or documents? Offline or assisted route?
- **Look up:** the country's service design system first (UK: GOV.UK patterns above); legal accessibility floor; 2–3 live same-kind services.
- **Watch for:** the country's legal floor (the market note) · one thing per page versus long forms: the service decides, not taste · plain words, errors saying what and how (`UX-H5`) · never lose work (`UX-H8`) · no time limit without a way to extend.
- **Borrow:** application, with `elements/forms.md`.

## Local business

- **Ask:** Which place (restaurant, clinic, salon, hotel, shop)? Visitor's first act: call, book, order, find the way, see prices? What is real today (hours, menu, price list, booking system)?
- **Look up:** same-kind places in the city; local platforms for maps, reviews, booking, messaging (`intake/market.md`).
- **Watch for:** hours, prices, reviews, photos only from the owner, never invented (`UX-F3`) · phone and address as tappable text · menus and prices as text, not images · clinic health or legal claims.
- **Borrow:** marketing; Booking flow if people book.

## Media and streaming

- **Ask:** Which media (video, music, podcasts, live)? Free, ad-supported or paid? One person, household profiles, children? Devices beyond browser?
- **Look up:** media session and picture-in-picture support.
- **Watch for:** player controls by keyboard and screen reader · captions and audio description · autoplay with sound (`elements/motion.md` → Eye comfort) · content ratings, child profiles where required · cancellation no harder than sign-up (`UX-H9`).
- **Borrow:** content (detail pages), commerce (plans, checkout).

## Public community or forum site

- **Ask:** Read-mostly or posting-heavy? Who moderates, with which tools? Real names, handles or anonymous? Search traffic?
- **Look up:** communities of same topic and size; market rules on user content, reporting, age.
- **Watch for:** report and block from every post · activity and member counts from real data (`UX-F3`) · long threads readable, linkable · personal data in profiles.
- **Borrow:** Community flow, on content or application.

## Status page

- **Ask:** Components and regions? Who writes incidents, how fast? Subscriptions, which channel? Past uptime?
- **Look up:** how same-field status pages word incidents.
- **Watch for:** status never by color alone (`UX-F2`) · times with time zone · works while the product is down (no shared login or heavy scripts) · plain incident wording, no blame or guesswork.
- **Borrow:** content.

## Sign-in and account pages

- **Ask:** Sign-in ways (password, passkey, email link, social, company single sign-on)? Sign-up or invitation only? Account settings: profile, security, billing, data export, delete?
- **Look up:** platform and browser passkey and password-manager guidance; the market's expected sign-in methods (`intake/market.md`).
- **Watch for:** fields that work with password managers and autofill · errors never revealing whether an account exists · account deletion no harder than sign-up (`UX-H9`) · consent never pre-checked (`UX-F3`).
- **Borrow:** application, with `elements/forms.md`.

## Pricing page

- **Ask:** How many plans; what really differs? Monthly, yearly, usage-based or seats? Taxes, currencies? Free plan or trial; what happens at its end?
- **Look up:** market rules on prices with tax and on renewals.
- **Watch for:** the full plan price on this page: tax, renewal, fees (`UX-F3`) · plain trial-to-paid terms · no pre-selected add-ons · comparison working without hover and on a phone.
- **Borrow:** marketing, with commerce for checkout.

## Crowdfunding and auctions

- **Ask:** Donations, rewards, equity or auction? Goal missed or bid beaten: then what? Who vets those asking for money?
- **Look up:** same-model platforms; market rules on fundraising, auctions, payment holds.
- **Watch for:** totals, backers and bids from real data only (`UX-F3`) · deadlines from real end times, with time zone · fees and refund rules before payment · no pressure wording (`UX-H9`).
- **Borrow:** commerce; Donation flow for donations.

## Developer portal and API docs

- **Ask:** First-time evaluators or daily users? Reference only, or guides and tutorials? Code-sample languages? API key or console flow?
- **Look up:** how same-field portals handle versioning, search, copyable samples.
- **Watch for:** code readable and copyable without a mouse · version on every page · secrets never in samples · endpoints findable by name.
- **Borrow:** content; application for the console.

## Help center

- **Ask:** Who comes, from where (product, search, error)? Articles only, or contact, chat, tickets? Languages?
- **Look up:** support channels the market expects.
- **Watch for:** search first, results clear out of context · contact never hidden behind articles (`UX-H9`) · dates on articles that can go stale · screenshots with text alternatives.
- **Borrow:** content.

## Clinical and care

- **Ask:** Who uses it: doctor, nurse, carer, patient? At a desk, on a ward cart, on a phone? Which decisions rest on this screen?
- **Look up:** the hospital's or market's rules for patient identity, medicine names and health data; official safety guidance.
- **Watch for:** two facts name the person (name, date of birth, number) on every screen and before every order, never the room number ✓ · amounts with unit, "0.5 mg" not ".5 mg", no shortened medicine names · allergies always in view · normal, abnormal and critical differ in words, not only in color · a missing value never looks like a normal one · locks fast on a shared computer and opens at the same place · an alert that is always clicked away is a fault.
- **Borrow:** Work tools (`products/web/line-of-business.md`).
