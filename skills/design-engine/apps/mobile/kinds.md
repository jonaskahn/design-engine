# Mobile kinds

Verified as of: 2026-12-13. Sources: https://developer.apple.com/design/human-interface-guidelines/designing-for-games · https://developer.android.com/docs/quality-guidelines/adaptive-app-quality

A kind adds open points to the routed surface or app file: questions to ask, things to look up, risks to watch. It never picks a layout, a pattern or a look. Those come from the user's answers, the research and the direction pick, and the novelty budget still holds (`UX-H12`).

Load only the matching heading (`kernel/router.md` → Kind). No heading matches: no kind, nothing else changes.

Each kind has four parts:
- **Ask:** questions that change the result. They join the routing or pick turn (`kernel/questions.md` → Turns). Skip what the request, code, library or market already answers.
- **Look up:** research inside the shared budget (`kernel/rules.md` → Research). Official platform pages first, then 3–5 shipped products in the same category and market. A finding is an option with its source, never a rule. No web tools: ask instead, and Build Notes say "kind research not run".
- **Watch for:** floors, laws and failure modes. Each points to the rule that owns it.
- **Borrow:** whose Required context the kind reuses.

The platform profile (`apps/mobile/ios.md`, `apps/mobile/android.md`) stays the base. A kind adds questions; it never overrides a platform convention.

## Messaging

- **Ask:** One-to-one, groups, channels or all three? Which media (voice notes, photos, files, calls)? Is it end-to-end encrypted? Does it live alone or inside another product?
- **Look up:** the platform pages on notifications, share sheets and keyboard handling; 3–5 messaging apps people use in the market (`_shared/markets/index.md` → What a market changes).
- **Watch for:** sending, sent and failed states that don't rely on color (`UX-F2`) · reading position kept while new messages arrive (`_shared/motion.md` → Eye comfort) · drafts kept (`UX-H8`) · block and report within reach.
- **Borrow:** the community-social variant; ai-chat for the conversation view.

## Shopping

- **Ask:** One brand or a marketplace? How do people find things: search, categories, feeds, scanning? Which payment and delivery options are real in the market?
- **Look up:** the platform's in-app purchase and payment sheet rules; 3–5 shopping apps in the same category and market.
- **Watch for:** stock, price and urgency claims from real data only (`UX-F3`) · the full cost before the last step · account deletion and cancellation reachable in the app.
- **Borrow:** web commerce Required context.

## On-demand: delivery, rides, local services

- **Ask:** Who are the three sides (customer, provider, business), and which app is this? What must people see while they wait? Cash, wallet or card?
- **Look up:** the platform pages on location permission, live updates and background tasks; 3–5 apps of the same service in the same city or market.
- **Watch for:** location asked when it's needed, with the reason · arrival times and prices from real data, with what changes them (`UX-F3`) · a way to reach a person when something goes wrong.
- **Borrow:** the booking variant; web commerce for checkout.

## Money: wallets, banking, payments

- **Ask:** Which accounts, cards or currencies? Which actions need a second check (sending, changing limits, adding a payee)? Who regulates it in the market?
- **Look up:** the platform pages on biometrics, secure text fields and screen capture; the market's payment and banking rules; 3–5 apps from the same kind of provider.
- **Watch for:** amounts and recipients shown in full before sending (`UX-H7`) · sessions that time out with warning · balances hidden on request in public · color meanings for gains and losses in the market.
- **Borrow:** web application Required context, with `_shared/craft/forms.md`.

## Health and fitness

- **Ask:** Tracking, coaching, care or records? Which data sources (sensors, watch, manual entry, a clinic)? Is it a medical device in the market?
- **Look up:** the platform health data and permission pages; the market's rules on health data and medical claims; 3–5 apps with the same purpose.
- **Watch for:** health data permissions with a clear reason · no medical claims the product can't back · body, weight and food content handled with care · goals and streaks that don't shame (`UX-H9`).
- **Borrow:** the app's Required context only.

## Media player: audio, video, podcasts

- **Ask:** Which media, and how long is a typical session? Downloads and offline? Background audio, casting, car?
- **Look up:** the platform pages on media controls, lock screen, background audio and picture in picture; 3–5 players in the same medium.
- **Watch for:** controls on the lock screen and with assistive tech · captions and transcripts · position kept across devices · autoplay rules (`_shared/motion.md` → Eye comfort).
- **Borrow:** web content for detail pages.

## Camera and photo

- **Ask:** Capture, edit, share or organize? Who sees the result? Which tools are must-haves?
- **Look up:** the platform pages on camera and photo library permission, limited photo access and system pickers; 3–5 apps with the same focus.
- **Watch for:** the system photo picker before full library access · location in photo data, and who sees it · edits that can be undone (`UX-H7`) · controls reachable with one hand.
- **Borrow:** the app's Required context only.

## Maps, navigation and travel

- **Ask:** Planning, on the move, or both? Walking, driving, transit? Offline areas? Bookings inside the app?
- **Look up:** the platform map, location and live update pages; the map providers that work well in the market; 3–5 apps of the same kind.
- **Watch for:** location permission with a reason, and the precise or approximate choice · glanceable while moving: few words, large targets (`UX-F1`) · times with the local time zone.
- **Borrow:** the booking variant when people book.

## News and reading

- **Ask:** Articles, feeds, newsletters, long reads? Paywall or ads? Saved for later and offline?
- **Look up:** the platform text size and reader guidance; 3–5 readers in the same market and language.
- **Watch for:** text scaling (`kernel/rules.md` → Floors) · reading position kept · the script's reading values (`_shared/markets/index.md`) · ads that never look like content.
- **Borrow:** web content.

## Learning

- **Ask:** Language, school subjects, skills? Short daily sessions or long ones? Children?
- **Look up:** 3–5 learning apps in the same subject and market; the platform rules for apps for children.
- **Watch for:** streaks and reminders that pressure (`UX-H9`) · audio with text · children's data and ads rules in the market.
- **Borrow:** the web kinds file → Learning and courses, its Ask part.

## Productivity: notes, tasks, calendar

- **Ask:** Personal or shared? Which items (notes, tasks, events), and how do they link? Sync, offline, widgets, shortcuts?
- **Look up:** the platform pages on widgets, shortcuts, share extensions and drag and drop on tablets; 3–5 apps with the same items.
- **Watch for:** never lose work (`UX-H8`) · undo for deletes (`UX-H7`) · time zones on events · large screens and keyboards (Android adaptive quality tiers).
- **Borrow:** web application Required context.

## Smart home and devices

- **Ask:** Which devices, and does it use a shared standard? Who in the home controls what? What happens when a device is offline?
- **Look up:** the platform home and device-pairing pages; 3–5 control apps for the same devices.
- **Watch for:** device state never by color alone (`UX-F2`) · offline and slow states on every control · actions that change the physical world confirmed or undoable (`UX-H7`).
- **Borrow:** the app's Required context only.

## Games

- **Ask:** Which genre, and touch, controller or both? Short or long sessions? Free with purchases, ads or paid?
- **Look up:** Apple's "Designing for games" (above) and its table of each platform's default input; the Android game and controller guidance; 3–5 games in the same genre.
- **Watch for:** menus and settings that follow the platform even when the game world doesn't · remappable controls and text size · purchases and loot that respect the market's rules · no pressure to buy (`UX-H9`).
- **Borrow:** nothing from web; the platform profile carries menus and settings.

## AI assistant

- **Ask:** What does it act on (only chat, or the phone's data and other apps)? Voice, text or both? Can it take actions with consequences?
- **Look up:** the platform pages on assistant and intents integration and on privacy prompts; 3–5 assistant apps in the market.
- **Watch for:** what the assistant can see, said plainly · actions confirmed before they happen (`UX-H7`) · streaming text that keeps the reading position.
- **Borrow:** web ai-chat Required context.

## Widgets, live updates and companion surfaces

- **Ask:** Which surface: home screen widget, lock screen, live update, watch, car? What one thing must it show at a glance? How often does it change?
- **Look up:** the platform pages for that surface and their size and update limits; 3–5 apps that use the same surface well.
- **Watch for:** one task per surface · data age shown when it can go stale · tap targets that open the right place in the app.
- **Borrow:** the host app's tokens; watch is a placeholder (`apps/_template/README.md` → Placeholders).
