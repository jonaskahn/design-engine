# Mobile kinds

Contents: Messaging · Shopping · On-demand: delivery, rides, local services · Money: wallets, banking, payments · Health and fitness · Media player: audio, video, podcasts · Camera and photo · Maps, navigation and travel · News and reading · Learning · Productivity: notes, tasks, calendar · Smart home and devices · Games · AI assistant · Kids · Social feed and dating · Field and driver work · Widgets, live updates and companion surfaces

Verified as of: 2026-12-13. Sources: https://developer.apple.com/design/human-interface-guidelines/designing-for-games · https://developer.android.com/docs/quality-guidelines/adaptive-app-quality

How a kind works, Look up adding to 3–5 apps of the same category: `products/index.md` → Kind. Base: `platforms/ios/look.md`, `platforms/android/look.md`.

## Messaging

- **Ask:** One-to-one, groups, channels? Media (voice notes, photos, files, calls)? End-to-end encrypted? Standalone or inside a product?
- **Look up:** platform pages on notifications, share sheets, keyboard handling; messaging apps used in the market (`intake/market.md`).
- **Watch for:** sending, sent, failed states not by color alone (`UX-F2`) · reading position kept as messages arrive (`elements/motion.md` → Eye comfort) · drafts kept (`UX-H8`) · block and report in reach.
- **Borrow:** Community flow; ai-chat for the conversation view.

## Shopping

- **Ask:** One brand or marketplace? Finding: search, categories, feeds, scanning? Real payment and delivery options in the market?
- **Look up:** platform in-app purchase and payment sheet rules.
- **Watch for:** stock, price and urgency claims from real data only (`UX-F3`) · full cost before the last step · account deletion and cancellation reachable in the app.
- **Borrow:** web commerce Required context.

## On-demand: delivery, rides, local services

- **Ask:** Which of three sides (customer, provider, business) is this app? What shows while people wait? Cash, wallet or card?
- **Look up:** platform pages on location permission, live updates, background tasks; same-service apps in the same city.
- **Watch for:** location asked when needed, with reason · arrival times and prices from real data, with what changes them (`UX-F3`) · a person reachable when things go wrong.
- **Borrow:** Booking flow; web commerce for checkout.

## Money: wallets, banking, payments

- **Ask:** Accounts, cards, currencies? Actions needing a second check (sending, changing limits, adding a payee)? Market regulator?
- **Look up:** platform pages on biometrics, secure text fields, screen capture; market payment and banking rules; same-kind providers' apps.
- **Watch for:** amounts and recipients in full before sending (`UX-H7`) · session timeout with warning · balances hidden on request in public · market color meanings for gains and losses.
- **Borrow:** web application Required context, with `elements/forms.md`.

## Health and fitness

- **Ask:** Tracking, coaching, care or records? Data sources (sensors, watch, manual entry, clinic)? Medical device in the market?
- **Look up:** platform health data and permission pages; market rules on health data and medical claims.
- **Watch for:** health permissions with a clear reason · no medical claims the product can't back · care with body, weight, food content · goals and streaks never shaming (`UX-S12`; shaming copy is `UX-H9`).
- **Borrow:** the app's Required context only.

## Media player: audio, video, podcasts

- **Ask:** Media, session length? Downloads, offline? Background audio, casting, car?
- **Look up:** platform media controls, lock screen, background audio, picture in picture.
- **Watch for:** controls on lock screen and with assistive tech · captions, transcripts · position kept across devices · autoplay rules (`elements/motion.md` → Eye comfort).
- **Borrow:** web content for detail pages.

## Camera and photo

- **Ask:** Capture, edit, share or organize? Who sees the result? Must-have tools?
- **Look up:** platform camera and photo library permission, limited access, system pickers.
- **Watch for:** system photo picker before full library access · photo location data and who sees it · undoable edits (`UX-H7`) · one-hand controls.
- **Borrow:** the app's Required context only.

## Maps, navigation and travel

- **Ask:** Planning, on the move, both? Walking, driving, transit? Offline areas? In-app bookings?
- **Look up:** platform map, location and live update pages; map providers that work well in the market.
- **Watch for:** location permission with reason and precise-or-approximate choice · glanceable while moving: few words, large targets (`UX-F1`) · times in local time zone.
- **Borrow:** Booking flow when people book.

## News and reading

- **Ask:** Articles, feeds, newsletters, long reads? Paywall or ads? Save for later, offline?
- **Look up:** platform text size and reader guidance; readers in the same language.
- **Watch for:** text scaling (`rules/base.md` → Floors) · reading position kept · script reading values (`intake/market.md`) · ads never look like content.
- **Borrow:** web content.

## Learning

- **Ask:** Language, school subjects, skills? Short daily or long sessions? Children?
- **Look up:** platform rules for children's apps.
- **Watch for:** pressuring streaks and reminders (`UX-S12`) · audio with text · market rules on children's data and ads.
- **Borrow:** Ask part of `products/kinds/web.md` → Learning and courses.

## Productivity: notes, tasks, calendar

- **Ask:** Personal or shared? Items (notes, tasks, events), linked how? Sync, offline, widgets, shortcuts?
- **Look up:** platform widgets, shortcuts, share extensions, tablet drag and drop.
- **Watch for:** never lose work (`UX-H8`) · undo for deletes (`UX-H7`) · time zones on events · large screens and keyboards (Android adaptive quality tiers).
- **Borrow:** web application Required context.

## Smart home and devices

- **Ask:** Devices; shared standard? Who controls what? Device offline: then what?
- **Look up:** platform home and device-pairing pages.
- **Watch for:** device state never by color alone (`UX-F2`) · offline and slow states per control · physical-world actions confirmed or undoable (`UX-H7`).
- **Borrow:** the app's Required context only.

## Games

- **Ask:** Genre; touch, controller, both? Session length? Free with purchases, ads or paid?
- **Look up:** Apple's "Designing for games" (above) and its per-platform default input table; Android game and controller guidance.
- **Watch for:** menus and settings follow the platform even when the game world doesn't · remappable controls, text size · purchases and loot within market rules · no buying pressure (`UX-H9`).
- **Borrow:** `products/game.md` holds text sizes, menus, input and subtitles.

## AI assistant

- **Ask:** Acts on what (chat only, or phone data and other apps)? Voice, text or both? Consequential actions?
- **Look up:** platform assistant and intents integration, privacy prompts.
- **Watch for:** what it can see, said plainly · actions confirmed first (`UX-H7`) · streaming keeps reading position.
- **Borrow:** web ai-chat Required context.

## Kids

- **Ask:** Which ages? Used alone or with a parent? Who pays? In a store's kids category?
- **Look up:** store rules for children, the market's law on children's data and ads.
- **Watch for:** links out and purchases only behind a check for parents ✓ (Apple 1.3) · no ads or analytics from others in Apple's kids category ✓; Google allows only its certified ad kits, no location, no advertising ID for a children's app ✓ · a mixed audience: a neutral age question ✓ · no streak, guilt or timer that pulls a child back (`UX-F3`) · works without reading, with large targets and spoken words.
- **Borrow:** Learning.

## Social feed and dating

- **Ask:** Who may post, see and write to whom? Real names? Age limit? Who moderates?
- **Look up:** store rules for user content, social and dating apps; the market's age and safety law.
- **Watch for:** report a post and a person, block, filter, and a way to reach you, all inside the app ✓ (Apple 1.2, Google Play) · terms accepted before the first post ✓ · report and block one step from every post, profile and chat, and the other side isn't told · exact place never shown · an end to the feed, no invented likes or visitors (`UX-F3`) · for dating: leaving a match is as easy as making one.
- **Borrow:** Messaging; flow Community and social.

## Field and driver work

- **Ask:** Gloves, sun, rain, a vehicle? Own phone or company device with a scanner? How long without network? What proves the job is done?
- **Look up:** the scanner maker's guide, platform pages for offline work, background location and use while driving.
- **Watch for:** today's list and its details work without a network, and show what isn't sent yet (`UX-H8`) · one next step, large, at the bottom · a wrong scan says what was expected · proof (photo, signature, code) is kept until it is sent · couldn't deliver is a normal way out, with a reason · nothing to type while moving.
- **Borrow:** Maps, navigation and travel.

## Widgets, live updates and companion surfaces

- **Ask:** Which surface: home screen widget, lock screen, live update, car, watch (`products/unknown-device.md`)? One thing shown at a glance? Change rate?
- **Look up:** platform pages for that surface, size and update limits; apps using it well.
- **Watch for:** one task per surface, not a small copy of a screen · data age shown when it can go stale · taps open the right place · iPhone widgets have no scrolling list and no text field ✓ · a Live Activity ends after 8 hours ✓ · Android takes no ads, chat or parcel tracking as a Live Update ✓.
- **Borrow:** the host app's tokens.
