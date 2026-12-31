# Commerce surface

Also real estate, job boards, general directories: same listing-and-facet decisions, even with no cart.

## Required context

Collect only what is missing: surface (listing, detail, cart, checkout, account, search results) · catalog scope, typical item count · audience, purchase or inquiry intent · primary action (add to cart, buy now, book, apply, contact) · real product data (prices, variants, images, stock, shipping, reviews) · payment, fulfillment, booking constraints.

Never invent prices, stock levels, shipping times, return windows, review counts, ratings or payment methods.

Top three tasks: brief's Tasks line (`direction/brief.md` → Line sources). False persuasion hides in price, stock, urgency: stock and deadlines from real data only, consent never pre-checked (`UX-F3`), cancellation as easy as sign-up (`UX-H9`). Checkout forms: `elements/forms.md`.

## Decisions

- **Listing layout:** dense grid · spacious grid, larger images · list + side-by-side detail · map-paired list (real estate, local) · mixed grid, featured items
- **Facets and filters:** left rail · top bar · drawer · minimal · custom. Specify applied-filter chips, clearing, result count. Filtering separate from item detail.
- **Product detail:** large gallery + sticky buy box · gallery and description stacked · split gallery and spec table · minimal detail + linked full spec sheet
- **Variants and price:** simple selector (size, color, plan) · configurator, dependent options · single fixed price · range driven by variant · promotional or strikethrough
- **Cart:** dedicated page · side drawer · mini preview only
- **Checkout structure (choose one):** single page · multi-step · accordion
- **Checkout options (combine):** guest checkout · express wallets (Apple Pay, Google Pay, etc.) only if really available

Minimum fields; no unnecessary personal data.

## Required states

Out of stock, back in stock · variant combination unavailable · low-stock urgency (only with real inventory signals) · empty cart · zero search or filter results · payment failure and retry · address or form validation · order or application success.

## Watch for

- Full cost, delivery date and return rules known before card details (`UX-F3`).
- Buying without an account offered, and as easy to see as signing in.
- Cart edited in place: quantity and remove apply at once. Still there on the next visit, and on another device once signed in (`UX-H8`).
- Checkout asks only what the order needs (`elements/forms.md` → Ask less).

## Archetypes

Page structure open: pick first, `products/web/layouts.md` → Commerce. Price-first dense grid · Masonry discovery feed · Editorial commerce · Configurator / build-your-own · Single-product store · Shoppable lookbook / room set · Listing + map split · Marketplace search results with facets.
