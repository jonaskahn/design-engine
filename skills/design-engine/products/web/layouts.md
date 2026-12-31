# Web layouts

Example layouts per surface. Read one surface's heading, only with the page structure open. How to choose: `products/web/page-structures.md` → Choose.

Contents: Application · Marketing · Commerce · Content · AI chat · Personal

## Application

### List + detail (master–detail)
**Use when:** triaging many items of one type: issues, tickets, messages, orders.
**Structure:** resizable list pane with keyboard navigation (j/k, arrows), detail pane, optional inspector pane; detail opens in place, not as a modal; URL reflects selection. In each row the value that decides between them (`products/comparison.md`, Side by side) stands at the end edge. The detail pane ends where its content ends (`direction/first-view.md` → Empty space).
**Seen at:** linear.app, Gmail, GitHub notifications.
**Slop guard:** cards in the list. Rows stay rows: dense, aligned, scannable.

### Command-palette-first app
**Use when:** power users, keyboard workflows; actions outnumber screens.
**Structure:** minimal chrome; ⌘K is primary navigation and action surface; every command shows its shortcut; menus mirror the palette.
**Seen at:** linear.app, raycast.com, superhuman.com.
**Slop guard:** ⌘K pill with no command system. The palette reaches real actions, not just pages.

### Record / object page
**Use when:** CRM, ERP, case management, admin of one entity with many relations.
**Structure:** header with identity and key fields, snapping to a compact title on scroll; tabs or anchored sections; related lists inline; primary actions in header.
**Seen at:** SAP Fiori object page, Salesforce record page, Stripe dashboard customer page.
**Slop guard:** nested cards. Separate sections by spacing or a tonal step (not one-sided rules); one surface level per region.

### Dense terminal / ops console
**Use when:** experts watching live data: trading, monitoring, observability, logistics.
**Structure:** tiled resizable panes; tabular, monospace numerals; color only for state; density toggle; saved layouts.
**Seen at:** Bloomberg Terminal, Grafana, AWS consoles in compact density.
**Slop guard:** mono strings as decoration (`rules/anti-slop.md` → Soft tells). Real density needs real data and units.

### Canvas / spatial workspace
**Use when:** creation, whiteboarding, diagramming, node-based workflows.
**Structure:** infinite canvas; floating tool palette; inspector on selection; minimap and zoom; multiplayer cursors if collaborative.
**Seen at:** figma.com, tldraw.com, miro.com, n8n.io editor.
**Slop guard:** decorative grid background on non-canvas pages (a third-wave tell).

### Table-first workspace
**Use when:** data is the product: records sorted, filtered, edited in bulk.
**Structure:** full-width table, sticky header and first column, inline edit, saved views as tabs, active filters as editable tokens in a filter bar, bulk actions on selection.
**Seen at:** airtable.com, AWS Cloudscape tables, Notion databases.
**Slop guard:** KPI-card row on top by reflex (`checks/app-tells.md` → Web); show counts in view tabs.

### Inbox / queue
**Use when:** arriving work must be cleared: approvals, moderation, support.
**Structure:** prioritized queue, clear states; one-key actions (approve, reject, snooze); undo toast; quiet zero-state saying what is done and offering the next action (`elements/copy.md`).
**Seen at:** Superhuman, Front, GitHub pull request review queue.
**Slop guard:** decorative empty-state illustration instead of a real next action.

### Settings as a document
**Use when:** many settings across areas.
**Structure:** left index plus one long page of grouped settings, anchored headings, search. Apply model: `platforms/web/basics.md` → UX conventions; grouped fields share one Save bar that stays in view (`elements/forms.md`).
**Seen at:** GitHub settings, macOS System Settings (web analogue), Vercel project settings.
**Slop guard:** each setting in its own bordered card.

### Home as a briefing
**Use when:** the dashboard's job is "what needs me today".
**Structure:** short ordered list of items needing action, then recent activity, shortcuts. Charts only where a trend changes a decision.
**Seen at:** GitHub home feed, Linear's "My issues", Stripe dashboard home.
**Slop guard:** invented-metrics KPI row (`checks/app-tells.md` → Web).

## Marketing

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
**Slop guard:** three-tier pricing cards with a "most popular" ring (`rules/website-tells.md` → Soft tells). Real comparisons: rows that matter, admitted trade-offs.

### Campaign / poster page
**Use when:** short-lived launch, event, drop or announcement; one message.
**Structure:** one oversized type or image composition per screen; few sections; countdown or date only if real; art-directed per campaign.
**Seen at:** nike.com campaign pages, Spotify Wrapped landing pages.
**Slop guard:** oversized headline with crushed negative tracking as the only idea. Needs an art-direction concept from the campaign's subject.

## Commerce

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

## Content

### Front-page container grid
**Use when:** real news volume with editorial ranking.
**Structure:** column grid of "containers" (lead story, secondaries, lists), section color coding, headline size as ranking signal.
**Seen at:** theguardian.com, ft.com, nytimes.com.
**Slop guard:** broadsheet styling (`rules/anti-slop.md` → Soft tells) on a five-post blog.

### Scrollytelling feature
**Use when:** data journalism, annual reports, explainers; a chart or map evolves with the argument.
**Structure:** pinned graphic; text steps scroll over or beside it, each changing its state; static fallback tells the same story.
**Seen at:** NYT and Pudding interactives, the-pudding.com.
**Slop guard:** charts animating in without a data story.

### Long-form essay
**Use when:** single-author writing read start to finish.
**Structure:** one column at a real measure (`UX-S7`), generous leading, margin sidenotes or footnotes on wide screens, progress cue only for long pieces.
**Seen at:** gwern.net (sidenotes), Stripe Press, Craig Mod's essays.
**Slop guard:** italic-serif-word headline and decorative drop caps by reflex.

### Three-pane docs
**Use when:** reference documentation.
**Structure:** nav tree, content, on-page TOC; search-first header (⌘K); code samples with language tabs; version switcher; "edit this page".
**Seen at:** docs.stripe.com, developer.mozilla.org, docs.github.com.
**Slop guard:** low; watch for marketing heroes on doc landing pages.

### Task-first help center
**Use when:** support content for non-technical users.
**Structure:** big search with suggested tasks, top tasks as plain links, articles answering in line one, contact path never hidden.
**Seen at:** gov.uk guidance pages, support.apple.com.
**Slop guard:** icon category tiles instead of task links.

### Timeline changelog
**Use when:** product updates; users scan for changes.
**Structure:** dated entries: version, type labels (new, improved, fixed), media for visible changes; area filters; RSS/email subscribe.
**Seen at:** linear.app/changelog, github.blog/changelog.
**Slop guard:** invented entries; every item real.

### Magazine issue
**Use when:** periodical publishing, art direction per story.
**Structure:** issue cover, contents page, each story its own layout in a shared grid and type system.
**Seen at:** Bloomberg Businessweek features, It's Nice That, Readymag-built magazines.
**Slop guard:** one layout for every story; per-story art direction is the point.

## AI chat

### Chat + artifact pane
**Use when:** generative output users edit or keep (documents, code, designs).
**Structure:** conversation one side; versioned artifact, canvas or document the other, with own toolbar, history, export; conversation collapses.
**Seen at:** Claude artifacts, ChatGPT canvas, Gemini Canvas.
**Slop guard:** sparkle avatar and gradient "AI" borders (`rules/anti-slop.md` → Soft tells, `checks/app-tells.md` → Web).

### Agent task queue / workspace
**Use when:** long-running agents doing multi-step work.
**Structure:** task list with explicit states (queued, running, needs approval, done, failed); per-task logs, diffs, artifacts; first-class approval gates; chat secondary.
**Seen at:** Devin, Cursor background agents, GitHub Copilot coding agent.
**Slop guard:** fake streaming terminal logs as theater; pulsing "thinking" dot instead of real progress.

### Copilot sidebar in an existing app
**Use when:** AI assists inside a host product, not as the product.
**Structure:** resizable side panel reading current selection or record; actions write back to the host with preview and undo; host stays primary.
**Seen at:** Microsoft 365 Copilot, Notion AI, Figma AI.
**Slop guard:** floating corner chat bubble knowing nothing about the page.

### Search-answer page
**Use when:** answering questions over the web or a corpus.
**Structure:** query on top; answer with inline source markers; sources list or cards; follow-ups drawn from the answer; raw results reachable.
**Seen at:** perplexity.ai, Google AI Mode, Kagi Assistant.
**Slop guard:** generic suggestion chips not drawn from the answer.

### Inline / ambient AI
**Use when:** AI should feel like an editor feature, not a conversation.
**Structure:** ghost-text suggestions, slash commands, selection toolbars with transforms, diff previews accepted by key.
**Seen at:** Cursor and Copilot tab completion, Notion "/ai", Google Docs "Help me write".
**Slop guard:** an "AI" badge on every control.

### Voice / live session
**Use when:** real-time voice or camera interaction.
**Structure:** one dominant state indicator (listening, thinking, speaking) driven by audio; live transcript; interrupt and mute always reachable.
**Seen at:** ChatGPT voice mode, Gemini Live.
**Slop guard:** decorative glowing orb unrelated to the real audio.

## Personal

### Index / list-first portfolio
**Use when:** designers and engineers with many projects.
**Structure:** homepage is a typographic project list (year, client, role, discipline); sort, filter; rows link to case studies.
**Seen at:** many studio sites (Pentagram's work index at large scale).
**Slop guard:** cursor-following hover image preview, now a reflex. Prefer static thumbnails, or reveal on focus too.

### Swiss grid portfolio
**Use when:** type-led practitioners whose craft is layout.
**Structure:** visible modular grid doing real alignment, one type family, scale contrast as sole hierarchy.
**Seen at:** Swiss-style studio sites; Experimental Jetset-style indexes.
**Slop guard:** decorative background grid lines content doesn't follow.

### Single-page CV
**Use when:** job seekers, consultants; reader wants facts fast.
**Structure:** name, role, location, contact on line one; experience, selected work, writing, skills as plain sections; printable stylesheet.
**Seen at:** many engineers' personal pages.
**Slop guard:** skill bars and percentage rings.

### Digital garden / notebook
**Use when:** writers and researchers publishing evolving notes.
**Structure:** notes with growth stages (seedling → evergreen), backlinks, topic index, last-tended dates; no feed pressure.
**Seen at:** maggieappleton.com, Andy Matuschak's notes (stacked panes).
**Slop guard:** fake graph view without real link data.

### Desktop / OS metaphor
**Use when:** playful personal brands where exploration is the point.
**Structure:** windows, icons, dock opening projects; real keyboard and focus support; plain-list fallback for screen readers and small screens.
**Seen at:** various creative coders' sites; poolsuite.net.
**Slop guard:** fake window dots (`rules/website-tells.md` → Soft tells) decorating an otherwise normal site. Commit fully or not at all.

### Now page + writing hub
**Use when:** people who mostly write, wanting a home that changes.
**Structure:** dated "what I'm doing now" paragraph, latest writing, project list; RSS prominent.
**Seen at:** nownownow.com members, many indie-web sites.
**Slop guard:** hero headline about "crafting digital experiences".
