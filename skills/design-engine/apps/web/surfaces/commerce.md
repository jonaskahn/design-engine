# Commerce surface

Also real estate, job boards, general directories: same listing-and-facet decisions, even with no cart.

## Required context

Collect only what is missing: surface (listing, detail, cart, checkout, account, search results) · catalog scope, typical item count · audience, purchase or inquiry intent · primary action (add to cart, buy now, book, apply, contact) · real product data (prices, variants, images, stock, shipping, reviews) · payment, fulfillment, booking constraints.

Never invent prices, stock levels, shipping times, return windows, review counts, ratings or payment methods.

Top three tasks: brief's Tasks line (`direction/brief.md` → Line sources). False persuasion hides in price, stock, urgency: totals before the last step, stock and deadlines from real data only, consent never pre-checked (`UX-F3`), cancellation as easy as sign-up (`UX-H9`). Checkout forms: `craft/forms.md`.

## Decisions

Structure open: pick an archetype first (below; `apps/web/archetypes.md`), then fill it in.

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
- Checkout asks only what the order needs (`craft/forms.md` → Ask less).

## Archetypes

### Price-first dense grid
**Use when:** mass retail, many SKUs; price, availability decide.
**Structure:** filter rail with counts, square tiles, price as largest type, offer badges, compare tray.
**Seen at:** ikea.com, amazon.com, Uniqlo.
**Slop guard:** low; the AI default is too airy. Risk: decorative whitespace, four products per screen.

### Masonry discovery feed
**Use when:** inspiration catalogs whose images really vary in aspect ratio.
**Structure:** column masonry; save/add on hover and focus, always visible on touch; closeup transitions from the tile; related feed below.
**Seen at:** pinterest.com, Etsy discovery surfaces.
**Slop guard:** masonry for same-ratio content.

### Editorial commerce (slow retail)
**Use when:** luxury, considered purchases; story precedes product.
**Structure:** story modules (essay, ingredient, place) alternating with few products; literary copy; detail pages read like a book page.
**Seen at:** aesop.com, Hermès, Kinfolk shop.
**Slop guard:** "candle store" beige (the second-wave default) without real writing or photography.

### Configurator / build-your-own
**Use when:** option-driven price and look.
**Structure:** dominant visual, options rail, persistent summary (total, delivery, financing), shareable config link.
**Seen at:** polestar.com, porsche.com, apple.com/shop/buy-mac, Nike By You.
**Slop guard:** low; needs real data.

### Single-product store
**Use when:** a brand selling one hero product (device, mattress, book).
**Structure:** product page *is* the homepage: gallery, buy box on first screen, objection answers, reviews, FAQ, sticky buy bar.
**Seen at:** many DTC hardware sites; teenage.engineering product pages.
**Slop guard:** invented reviews, counters ("1,284 bought today"). Only real social proof.

### Shoppable lookbook / room set
**Use when:** products sell in combination (outfits, furnished rooms).
**Structure:** large scene photos, hotspot per item; side panel lists items and prices; "shop the look" adds the set.
**Seen at:** ikea.com room sets, COS and Zara lookbooks.
**Slop guard:** hotspots on stock imagery; scenes are the brand's own photos.

### Listing + map split
**Use when:** location matters: real estate, rentals, local services, travel.
**Structure:** list and map panes in sync (hover highlights pin, pan filters list); filters in top bar; mobile toggles list/map.
**Seen at:** airbnb.com, Zillow, Booking.com.
**Slop guard:** decorative map with no sync.

### Marketplace search results with facets
**Use when:** mixed listings from many sellers (jobs, used goods, B2B parts).
**Structure:** context-keeping query bar, facets as removable tokens, rows with comparison fields aligned, saved searches and alerts.
**Seen at:** eBay, LinkedIn Jobs, Mouser/Digi-Key for parts.
**Slop guard:** row data turned into cards hiding the comparable fields.
