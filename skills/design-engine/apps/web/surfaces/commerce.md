# Commerce surface

Contents: Required context · Decisions · Required states · Archetypes

Real estate listings, job boards, and general directory listings use this branch too: they share the same listing-and-facet decisions even when there is no cart.

## Required context

Collect only what is missing:

- the surface being designed: listing, detail, cart, checkout, account, or search results;
- category or catalog scope and typical item count;
- target audience and purchase or inquiry intent;
- primary action, such as add to cart, buy now, book, apply, or contact;
- real product data available: prices, variants, images, stock, shipping, reviews;
- payment, fulfillment, or booking constraints that affect checkout.

Never invent: prices, stock levels, shipping times, return windows, review counts, ratings, or payment methods.

The top three tasks go on the brief's Tasks line (`direction/brief.md` → Line sources). Pricing, stock, and urgency are where false persuasion hides: totals shown before the last step, stock and deadlines only from real data, consent never pre-checked (`UX-F3`), and cancellation as easy as sign-up (`UX-H9`). Checkout forms follow `craft/forms.md`.

## Decisions

Page structure open: pick an archetype first (Archetypes below, procedure in `apps/web/archetypes.md`). The decisions below fill it in.

### Listing layout

- Dense grid
- Spacious grid with larger imagery
- List view with side-by-side detail
- Map-paired list (real estate, local listings)
- Mixed grid with featured items

### Facet and filter model

- Left filter rail
- Top filter bar
- Drawer-based filters
- Minimal filtering
- Custom filter model

Specify applied-filter chip visibility, clearing behavior, and result count. Keep filtering separate from item detail.

### Product detail structure

- Large gallery with sticky buy box
- Gallery and description stacked
- Split gallery and specification table
- Minimal detail with linked full spec sheet

### Variant and price presentation

- Simple variant selector (size, color, plan)
- Complex configurator with dependent options
- Single fixed price
- Price range with variant-driven changes
- Promotional or strikethrough pricing

### Cart model

- Dedicated cart page
- Side drawer cart
- Mini cart preview only

### Checkout structure (choose one)

- Single-page checkout
- Multi-step checkout
- Accordion-style checkout

### Checkout options (combine as needed)

- Guest checkout allowed
- Express wallet options (Apple Pay, Google Pay, etc.), only if genuinely available

Define the minimum necessary fields. Do not request unnecessary personal data.

## Required states

- Out of stock and back-in-stock
- Variant unavailable in combination
- Low stock urgency (only with real inventory signals)
- Empty cart
- Zero search or filter results
- Payment failure and retry
- Address or form validation
- Order or application success

## Archetypes

### 1. Price-first dense grid
- **Use when:** mass retail with many SKUs, where price and availability decide.
- **Structure:** a filter rail with counts, square product tiles, price as the largest type on the tile, offer badges, a compare tray.
- **Seen at:** ikea.com, amazon.com, Uniqlo.
- **Slop guard:** low; the AI default is too airy for this. The risk is decorative whitespace that shows four products per screen.

### 2. Masonry discovery feed
- **Use when:** visual inspiration catalogs whose images really vary in aspect ratio.
- **Structure:** column masonry, save/add on hover, on focus, and always visible on touch, closeup view that transitions from the tile, related feed below.
- **Seen at:** pinterest.com, Etsy discovery surfaces.
- **Slop guard:** masonry for same-ratio content.

### 3. Editorial commerce (slow retail)
- **Use when:** luxury and considered purchases where story precedes product.
- **Structure:** story modules (essay, ingredient, place) alternating with a few products; literary copy; product detail pages that read like a page from a book.
- **Seen at:** aesop.com, Hermès, Kinfolk shop.
- **Slop guard:** the "candle store" beige look (the second-wave default) without real writing or photography.

### 4. Configurator / build-your-own
- **Use when:** products with option-driven price and look.
- **Structure:** a dominant visual, an options rail, a persistent summary with total, delivery, and financing, a shareable config link.
- **Seen at:** polestar.com, porsche.com, apple.com/shop/buy-mac, Nike By You.
- **Slop guard:** low; needs real data.

### 5. Single-product store
- **Use when:** a brand selling one hero product (a device, a mattress, a book).
- **Structure:** the product page *is* the homepage: gallery, buy box on first screen, answers to objections, reviews, FAQ, sticky buy bar on scroll.
- **Seen at:** many DTC hardware sites; teenage.engineering product pages.
- **Slop guard:** invented reviews and counters ("1,284 bought today"). Use only real social proof.

### 6. Shoppable lookbook / room set
- **Use when:** products sell in combination (fashion outfits, furnished rooms).
- **Structure:** large scene photography with hotspots for each item; side panel lists the items with prices; "shop the look" adds the set.
- **Seen at:** ikea.com room sets, COS and Zara lookbooks.
- **Slop guard:** hotspots on stock imagery. Scenes must be the brand's own photography.

### 7. Listing + map split
- **Use when:** location matters: real estate, rentals, local services, travel.
- **Structure:** a list pane and a map pane that stay in sync (hover highlights pin, map pan filters list); filters in a top bar; mobile toggles list/map.
- **Seen at:** airbnb.com, Zillow, Booking.com.
- **Slop guard:** a decorative map with no sync.

### 8. Marketplace search results with facets
- **Use when:** heterogeneous listings from many sellers (jobs, used goods, B2B parts).
- **Structure:** a query bar that keeps context, facets as removable tokens, row-style results with the comparison fields aligned, saved searches and alerts.
- **Seen at:** eBay, LinkedIn Jobs, Mouser/Digi-Key for parts.
- **Slop guard:** turning row data into cards that hide the comparable fields.
