# Markets

Who the product is for changes more than its language: how dense a screen may be, which type and line height a script needs, what a color means, how people sign in and pay, and which laws set the floor. This file settles the **target market** and turns it into visible decisions without turning it into a costume.

**Global default.** With no market signal, design for a global, US-English audience: left-to-right, `en-US` formats, WCAG 2.2 AA, no regional color meanings. That is the `[default]`, stated in one line, never a question.

## 1. Detect the target market, not the user's location

Where the user lives, the language they write in, or their time zone says nothing reliable about who the product is for: a designer in Hanoi may build for Germany. Use only signals about the product:

- the market or users named in the request ("for Japanese clinics", "German freelancers", "our Korean launch");
- the product's own content language (copy, strings files, i18n locales in the codebase);
- currency, payment methods, tax or legal terms (VAT, Impressum, MwSt, ¥, ₩), phone and address formats;
- domain and store listings (`.de`, a Japan App Store link), the locked design's existing locale;
- tone words that name a place ("Japanese-calm", "Nordic") — these describe a **mood** (§3), not a market, until the request says the users are there.

One signal clear → state the market with its origin tag. Signals conflict or point nowhere specific → ask once in the routing question, with **Recommended: global (US English)** unless the product clearly serves one place. Several markets → the one the launch leads with, plus the others as localization scope (`shared-intake.md` → Localization).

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
| **Legal floor** | accessibility and disclosure rules | the EU's EAA, Germany's BFSG and Impressum, the UK's public sector regulations |
| **Formats and names** | date, time, number, currency, name order, address, phone | `2026/12/12`, `12.12.2026`, `12/12/2026`; family name first in CJK and Vietnamese |
| **Tone** | formality of address, directness, humor | German *Sie* vs *du*, Japanese keigo levels, Korean honorific endings |

Use a market's tendencies as defaults to check, never as stereotypes to apply. Inside a market, posture and product type still decide (`ux-principles.md` §5): density follows the task first.

## 4. Market notes

Starter notes ship for the five markets with the most influence on product design today, besides the global default: Japan, China, South Korea, Germany, and the UK. They live in `markets/<locale>.md`, each dated with sources.

For any other market:

1. Check the user store (`~/.design-engine/markets/<locale>.md`, `user-store.md`). A note younger than ~3 months is used as is.
2. Otherwise, with web tools, research it **at the time it is needed**, within the trends budget (`trends.md` §2): Tier A sources first (the national accessibility law or standard, W3C language requirements such as `jlreq`, `clreq`, `klreq`, the platform's localization guides), then 3–5 shipped products from that market in the same category. Two independent sources per finding.
3. Write the note in the same shape as the starter notes and save it to the user store (`user-store.md` §5, `status: draft` until a direction built on it is confirmed).
4. Without web tools: apply only what the request states plus the global default, and list "market research not run" in Build Notes.

A starter note older than ~3 months is refreshed the same way when web tools are available.

## 5. Mood is not costume

A place named as a mood ("Japanese calm", "Nordic light", "Mediterranean warmth") becomes a reading of the subject (`anti-slop.md` → Brief stub): restraint, materials, light, pacing. It never becomes decoration that stands for the place:

- lanterns, dragons, cherry blossoms, torii, pagodas, flags, or national colors used as ornament;
- faux brush, faux Gothic, or faux "ethnic" display faces;
- patterns lifted from textiles or ceremonial art as backgrounds;
- greetings or words in a language the product doesn't use, as decoration.

This is the Soft tell **cultural costume** (`anti-slop.md` → Catalog). It lifts only when the subject itself is that culture's artifact (a tea-ceremony school, a museum collection, a festival) and the brief says so, or the user asks. Sacred or ceremonial symbols are never used as decoration at all.
