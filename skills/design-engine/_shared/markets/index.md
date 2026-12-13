# Markets

Who the product is for changes more than its language: how dense a screen may be, what type and line height a script needs, what a color means, how people sign in and pay, which laws set the floor. This file settles the **target market** and turns it into visible decisions, without turning it into a costume.

Starter notes: `ja-jp.md`, `zh-cn.md`, `ko-kr.md`, `de-de.md`, `en-gb.md`, `vi-vn.md` in this folder.

## Choose

The market is detected, suggested and confirmed by the user. It never locks: the user can reject the suggestion now and change the market at any time.

1. **Detect.** `kernel/detect.md` → Market signals. Product signals outrank environment signals. A designer in Hanoi may build for Germany. The request's language isn't product copy. "Japanese calm" is a mood (Costume).
2. **Suggest one**, marked **Recommended**:
   - product signals point to one market: that market;
   - product signals conflict: the one with the most evidence; the others become localization scope (`_shared/direction/intake.md` → Localization);
   - only an environment signal: that country for local delivery, booking, payments, clinics, government, local commerce and community services; global for SaaS, developer tools and B2B platforms, with the country as the next option;
   - no signal: global (`en-US`, LTR, `en-US` formats, WCAG 2.2 AA, no regional color meanings).
   A confirmed market habit in memory can break a tie, never decide the audience.
3. **Show one Market line in routing, every time**, with the basis: `Market: Vietnam (vi-VN, from time zone Asia/Ho_Chi_Minh) — Recommended · global (en-US) · other`. Global is always a listed option, never applied in silence. The basis names the signal, never a claim about where the user lives. It takes a line of the routing question. A reply that skips the line keeps the suggestion as `[suggested]`, and Build Notes list it as open.
4. **The user decides.** A pick is `[user]`. A rejection is recorded with the pick: `market: global · rejected vi-VN`. A rejected market is not suggested again from the same signal. A new product signal may bring it back once, named.
5. **Until answered** the suggestion is `[detected: <basis>]`: options and previews may show it, nothing market-bound is built on it.
6. **Unattended:** apply the suggestion as `[suggested]`, build on it, and list it in Build Notes as open with the alternatives. The market never stops a run.
7. **Never locked.** A confirmed library states its market with its origin. The user changes it with `tune · market` (`modes/tune.md`). Detection that disagrees with the library is mentioned once in the inventory (`kernel/detect.md` → Inventory), never applied on its own.

## Market line

The brief's Market line, stated, not asked:

```text
Market   <locale(s) · script and direction · density range · color meanings · sign-in and payment norms · legal floor> — <origin: [user] | [detected: basis] | [suggested]> · note: _shared/markets/<locale>.md | <user store>/markets/<locale>.md | researched now | global
```

Example: `Market   ja-JP · Japanese, LTR, no vertical text · regular to compact · red up / green down for prices · LINE login, konbini and PayPay · APPI, reasonable accommodation — [user] · note: _shared/markets/ja-jp.md`

It feeds: the density range bundles may use (intersected with posture) · type and line height for the script · color meanings no bundle may break · copy formats (dates, numbers, currency, names, addresses) · culture-bound icon checks · a legal accessibility floor above WCAG 2.2 AA, never lowered · the alignment reviewer's market check. Recorded in DESIGN.md as `settings.market`.

## What a market changes

| dimension | decide | example |
|---|---|---|
| density and scent | how much belongs on one screen; whether dense reads as trustworthy or cluttered | East Asian commerce and portals often carry more per screen; a banking app and a meditation app still differ inside one market |
| script and type | faces with full coverage, line height, emphasis without italics, line breaking | Vietnamese stacks diacritics: taller line height, full coverage; CJK has no true italics; Thai needs room above and below |
| direction | LTR or RTL, mirrored layout and icons | Arabic, Hebrew, Persian, Urdu |
| text length | expansion tolerance | German runs long, compounds don't break |
| color meaning | meanings that change data reading | CN, JP, KR, TW: rising prices red, falling green or blue; white has mourning associations in parts of East Asia |
| sign-in, payment, messaging | local platforms to check, never assumed | LINE (JP, TH, TW), Kakao and Naver (KR), WeChat and Alipay (CN), Zalo, MoMo, VietQR (VN), PayPal and SEPA (DE) |
| behavior and routines | peak hours, session length, mobile share, data costs, network and device quality, calls vs chat, QR, COD and wallets, seasonal peaks (Tết, Golden Week, Black Friday) | offline and slow-network states, image weight, payment placement, notification timing, density |
| legal floor | accessibility and disclosure rules | EU EAA, Germany's BFSG and Impressum, UK public sector regulations |
| formats and names | date, time, number, currency, name order, address, phone | `2026/12/12`, `12.12.2026`, `12/12/2026`; family name first in CJK and Vietnamese |
| tone | formality, directness, humor | German *Sie* vs *du*, Japanese keigo, Korean honorifics |

Tendencies to check, never stereotypes. Each behavior finding needs two independent, dated sources for that audience; otherwise it stays a question to test. Inside a market, posture and product type still decide: density follows the task first.

## Notes

For a market with no starter note:
1. Check the user store (`markets/<locale>.md`, `_shared/library/user-store.md`). Younger than about 3 months: use it.
2. Else, with web tools, research it **when needed**, inside the shared budget (after platform facts, before references and trends). Tier A first (the national accessibility law or standard, W3C `jlreq`, `clreq`, `klreq`, the platform's localization guides), then 3–5 shipped products from that market in the same category. Two independent sources per finding.
3. Write the note in the starter shape (below). Save it to the store, `status: draft` until a direction built on it is confirmed.
4. No web tools: apply only what the request states. Everything else the note would settle (formats, color meanings, sign-in and payment, legal floor) keeps global values, and Build Notes list it as open: "market research not run".

A starter note older than about 3 months: same steps, preferring a fresher store note. Budget runs out: `not refreshed (budget)`. Never present an unchecked finding as current.

### Starter shape

- Title `# <Country> · <locale>`, then `Verified as of: <date>` and a `Sources:` line.
- Sections in this order: Script and type · Density and layout · Color and symbols · Sign-in, payment, messaging · Behavior · Formats and forms · Tone · Legal floor · Costume to avoid · Observe.
- Leave out a section with nothing sourced. Add one only for what the order has no place for, after Formats and forms (as `_shared/markets/zh-cn.md` → Hosting and services).
- Reading values a scanner table already holds are cited, never restated (`kernel/rules.md` → Limits).

## Costume

A place named as a mood ("Japanese calm", "Nordic light") becomes a reading of the subject: restraint, materials, light, pacing. It never becomes decoration that stands for the place:
- lanterns, dragons, cherry blossoms, torii, pagodas, flags or national colors as ornament;
- faux brush, faux Gothic or faux "ethnic" display faces;
- patterns lifted from textiles or ceremonial art as backgrounds;
- greetings or words in a language the product doesn't use.

Soft tell **cultural costume**. It lifts only when the subject itself is that culture's artifact (a tea-ceremony school, a museum collection, a festival) and the brief says so, or the user asks. Sacred or ceremonial symbols are never decoration.
