# Markets

Who the product is for changes more than its language: how dense a screen may be, which type and line height a script needs, what a color means, how people sign in and pay, and which laws set the floor. This file settles the **target market** and turns it into visible decisions without turning it into a costume.

## 1. Choose the target market

1. **Product signals decide.** Use the audience named by the user, a confirmed library, content or strings, currency, payment methods, tax and legal terms, address formats, domain and store listings. A designer in Hanoi may build for Germany. The language of the request isn't product copy, and “Japanese calm” describes a mood (§5). If signals conflict, ask which market leads; for multiple markets, track the rest as localization scope (`shared-intake.md`).
2. **User location is an option, never a decision.** Use only a country clearly suggested by an already available time zone, OS locale or stated environment location. A language or shared UTC offset alone is ambiguous. Don't geolocate, look up an IP, or save the signal. Whenever a distinct local option exists, show the market line in routing, even when global is Recommended. Name the basis, not a claim about residence. For a settled market, state it and show the alternative without requiring reconfirmation; don't reopen a locked library.
3. **Global default.** With neither product nor location signal, state global (US English, LTR, `en-US` formats, WCAG 2.2 AA, no regional color meanings) as `[default]` without a question.

For an open choice, offer local, global and another market. **Recommended:** product evidence first; otherwise the detected country for local delivery, booking, payments, clinics, government, local commerce and community services; global for SaaS, developer tools and B2B platforms. A confirmed market habit can guide a tie, never decide the audience. When the detected country is **Recommended**, an unanswered market is open intent, including unattended: deliver the question and don't apply regional assumptions until chosen. When global is **Recommended**, global is the `[default]` and the local option stays listed as a correction the user can make later; an unattended run continues on global and lists the alternative in Build Notes.

Example for local delivery: `Market: Vietnam (vi-VN, detected from your time zone) — Recommended · global (US English) · other`. For B2B SaaS with the same signal, mark global instead.

## 2. The Market line

The brief stub gains one line, stated, not asked:

```text
Market   <locale(s) · script and direction · density range · color meanings that apply · sign-in and payment norms · legal floor> — <origin tag> · note: markets/<locale>.md | ~/.design-engine/markets/<locale>.md | researched now | global default
```

Example: `Market   ja-JP · Japanese, LTR, vertical text not needed · comfortable-to-dense · red up / green down for prices · LINE login, konbini and PayPay · APPI, reasonable accommodation — [user] · note: markets/ja-jp.md`

The line feeds:

- **Direction pick:** the density range intersects the posture's range (`direction.md` §1); type and line height follow the script; bundles never break a color meaning that applies.
- **Copy and formats:** dates, numbers, currency, names, addresses (`copy.md`).
- **Icons:** culture-bound glyphs checked (`iconography.md` §7).
- **Accessibility target:** a legal floor above WCAG 2.2 AA is applied, never lowered.
- **Review:** the context-alignment reviewer checks the market line and cultural costume (`review-agents.md` §3).

## 3. What a market changes

| dimension | what to decide | example |
|---|---|---|
| **Density and information scent** | how much belongs on one screen; whether dense means trustworthy or cluttered | East Asian commerce and portal apps often carry more per screen, and in Japan more information can read as more trust; a banking app and a meditation app still differ inside one market |
| **Script and type** | faces with full coverage, line height, emphasis without italics, line breaking | Vietnamese stacks diacritics and needs taller line height and fonts with full Vietnamese coverage; CJK has no true italics, so emphasis is weight or color; Thai needs room above and below |
| **Direction** | LTR or RTL, mirrored layout and icons | Arabic, Hebrew, Persian, Urdu (`shared-intake.md` → Localization, `iconography.md` §7) |
| **Text length** | expansion tolerance | German strings run long and compound words don't break; plan hyphenation and wrapping |
| **Color meaning** | meanings that change data reading | in Chinese, Japanese, Korean, and Taiwanese markets rising prices are red and falling ones green or blue, the reverse of the West; white has mourning associations in parts of East Asia |
| **Sign-in, payment, messaging** | which local platforms are expected | LINE (JP, TH, TW), Kakao and Naver (KR), WeChat and Alipay (CN), Zalo, MoMo, VietQR (VN), PayPal and SEPA (DE) |
| **Behavior and routines** | peak hours and session length; mobile vs desktop share, data costs, network quality and low-end devices; messaging, sign-in, calls vs chat; QR, COD and wallets; seasonal peaks (Tết, Golden Week, Black Friday) | choose offline and slow-network states, image weight, payment placement, notification timing and copy, and density |
| **Legal floor** | accessibility and disclosure rules | the EU's EAA, Germany's BFSG and Impressum, the UK's public sector regulations |
| **Formats and names** | date, time, number, currency, name order, address, phone | `2026/12/12`, `12.12.2026`, `12/12/2026`; family name first in CJK and Vietnamese |
| **Tone** | formality of address, directness, humor | German *Sie* vs *du*, Japanese keigo levels, Korean honorific endings |

These are tendencies to check, never stereotypes. Each behavior finding needs two independent, dated sources for the relevant audience. Otherwise keep it a question to test, not a regional default. Inside a market, posture and product type still decide (`ux-principles.md` §5): density follows the task first.

## 4. Market notes

Starter notes ship for six markets: Japan, China, South Korea, Germany, the UK and Vietnam (`markets/vi-vn.md`). They live in `markets/<locale>.md`, each dated with sources.

For any other market:

1. Check the user store (`~/.design-engine/markets/<locale>.md`, `user-store.md`). A note younger than ~3 months is used as is.
2. Otherwise, with web tools, research it **at the time it is needed**, within the shared `SKILL.md` Research budget (after platform facts, before reference refresh and trends): Tier A sources first (the national accessibility law or standard, W3C language requirements such as `jlreq`, `clreq`, `klreq`, the platform's localization guides), then 3–5 shipped products from that market in the same category. Two independent sources per finding.
3. Write the note in the same shape as the starter notes and save it to the user store (`user-store.md` §5, `status: draft` until a direction built on it is confirmed).
4. Without web tools: apply only what the request states plus the global default, and list "market research not run" in Build Notes.

For a starter note older than ~3 months, follow the same steps, preferring a fresher user-store note. If the budget runs out, list the skipped checks as `not refreshed (budget)` in Build Notes. Never present an unchecked finding as current.

## 5. Mood is not costume

A place named as a mood ("Japanese calm", "Nordic light", "Mediterranean warmth") becomes a reading of the subject (`anti-slop.md` → Brief stub): restraint, materials, light, pacing. It never becomes decoration that stands for the place:

- lanterns, dragons, cherry blossoms, torii, pagodas, flags, or national colors used as ornament;
- faux brush, faux Gothic, or faux "ethnic" display faces;
- patterns lifted from textiles or ceremonial art as backgrounds;
- greetings or words in a language the product doesn't use, as decoration.

This is the Soft tell **cultural costume** (`anti-slop.md` → Catalog). It lifts only when the subject itself is that culture's artifact (a tea-ceremony school, a museum collection, a festival) and the brief says so, or the user asks. Sacred or ceremonial symbols are never used as decoration at all.
