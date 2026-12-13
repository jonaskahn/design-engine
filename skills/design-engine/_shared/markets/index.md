# Markets

Who the product is for changes more than its language: how dense a screen may be, what type and line height a script needs, what a color means, how people sign in and pay, which laws set the floor. This file settles the **target market** and turns it into visible decisions, without turning it into a costume.

Starter notes: `ja-jp.md`, `zh-cn.md`, `ko-kr.md`, `de-de.md`, `en-gb.md`, `vi-vn.md` in this folder.

## Choose

1. **Product signals decide.** The audience the user names, a confirmed library, content or strings, currency, payment methods, tax and legal terms, address formats, domain and store listings. A designer in Hanoi may build for Germany. The request's language isn't product copy. "Japanese calm" is a mood (Costume). Conflicting signals: ask which market leads; extra markets become localization scope (`_shared/direction/intake.md` → Localization).
2. **User location is an option, never a decision.** Only a country clearly suggested by an available time zone, OS locale or stated location. A language or shared UTC offset alone is ambiguous. Never geolocate, look up an IP or save the signal. A distinct local option exists: show the market line in routing, even when global is Recommended. Name the basis, never a claim about residence. Settled market: state it, show the alternative, don't ask again. Never reopen a locked library.
3. **Global default.** No product or location signal: global (US English, LTR, `en-US` formats, WCAG 2.2 AA, no regional color meanings) as `[default]`, no question.

Open choice: offer local, global and another market.

- **Recommended:** product evidence first. Otherwise the detected country for local delivery, booking, payments, clinics, government, local commerce and community services. Global for SaaS, developer tools and B2B platforms.
- A confirmed market habit in memory can break a tie, never decide the audience.
- Detected country **Recommended**: an unanswered market is open intent, also unattended. Deliver the question; apply no regional assumptions until chosen.
- Global **Recommended**: global is the `[default]`; the local option stays listed as a later correction. Unattended runs continue on global and list the alternative in Build Notes.

Example, local delivery: `Market: Vietnam (vi-VN, detected from your time zone) — Recommended · global (US English) · other`. For B2B SaaS with the same signal, mark global.

## Market line

The brief's Market line, stated, not asked:

```text
Market   <locale(s) · script and direction · density range · color meanings · sign-in and payment norms · legal floor> — <origin> · note: _shared/markets/<locale>.md | ~/.design-engine/markets/<locale>.md | researched now | global default
```

Example: `Market   ja-JP · Japanese, LTR, no vertical text · comfortable-to-dense · red up / green down for prices · LINE login, konbini and PayPay · APPI, reasonable accommodation — [user] · note: _shared/markets/ja-jp.md`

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
1. Check the store (`~/.design-engine/markets/<locale>.md`). Younger than about 3 months: use it.
2. Else, with web tools, research it **when needed**, inside the shared budget (after platform facts, before references and trends). Tier A first (the national accessibility law or standard, W3C `jlreq`, `clreq`, `klreq`, the platform's localization guides), then 3–5 shipped products from that market in the same category. Two independent sources per finding.
3. Write the note in the starter shape. Save it to the store, `status: draft` until a direction built on it is confirmed.
4. No web tools: apply only what the request states plus the global default. Build Notes: "market research not run".

A starter note older than about 3 months: same steps, preferring a fresher store note. Budget runs out: `not refreshed (budget)`. Never present an unchecked finding as current.

## Costume

A place named as a mood ("Japanese calm", "Nordic light") becomes a reading of the subject: restraint, materials, light, pacing. It never becomes decoration that stands for the place:
- lanterns, dragons, cherry blossoms, torii, pagodas, flags or national colors as ornament;
- faux brush, faux Gothic or faux "ethnic" display faces;
- patterns lifted from textiles or ceremonial art as backgrounds;
- greetings or words in a language the product doesn't use.

Soft tell **cultural costume**. It lifts only when the subject itself is that culture's artifact (a tea-ceremony school, a museum collection, a festival) and the brief says so, or the user asks. Sacred or ceremonial symbols are never decoration.
