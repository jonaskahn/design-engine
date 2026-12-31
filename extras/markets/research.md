# Markets: details

Loaded on demand from `intake/market.md`: a market with no starter note, a note being written or refreshed, or a place named as a mood.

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

### Nastaliq script (Urdu)

Verified as of: 2026-12-16. Sources: https://www.w3.org/TR/arab-ur-lreq/ · https://www.w3.org/TR/arab-ur-gap · https://fonts.googleblog.com/2023/03/why-are-there-so-few-digital-nastaliq.html · https://fontsource.org/fonts/noto-nastaliq-urdu/about (both W3C Urdu documents are retired notes; the facts used here still hold)

Not a starter note: script facts only, for any Urdu or other Nastaliq product. Market facts still come from Notes, below.
- Direction: right to left, and the page layout mirrors when Urdu is the main script. Numbers run left to right inside it. Mirror directional icons (`elements/icons.md` → Direction).
- Face: Nastaliq, not Naskh. A Naskh fallback distorts Urdu letterforms. Browsers have no generic Nastaliq fallback yet (CSS Fonts 4 `generic(nastaliq)` is unsupported), so name the face in the stack. Open face: Noto Nastaliq Urdu (OFL-1.1, variable weight 400–700).
- Vertical space: Nastaliq cascades diagonally and needs more height than Naskh or Latin. No source gives one number: set line height on rendered text and check that marks are not clipped in inputs, buttons and single-line rows.
- Emphasis: changing weight, size or style mid-word can break the cursive joins in some engines. Emphasize whole words, or use color or underline.
- Latin is the secondary script: check baselines where the two scripts share a line.

## Notes

For a market with no starter note:
1. Check the user store (`<user store>/markets/<locale>.md`, `extras/delivery/user-store.md`). Younger than about 3 months: use it.
2. Else, with web tools, research it **when needed**, inside the shared budget (after platform facts, before references and trends). Tier A first (the national accessibility law or standard, W3C `jlreq`, `clreq`, `klreq`, the platform's localization guides), then 3–5 shipped products from that market in the same category. Two independent sources per finding.
3. Write the note in the starter shape (below). Save it to the store, `status: draft` until a direction built on it is confirmed.
4. No web tools: apply only what the request states. Everything else the note would settle (formats, color meanings, sign-in and payment, legal floor) keeps global values, and Build Notes list it as open: "market research not run".

A starter note older than about 3 months: same steps, preferring a fresher store note. Budget runs out: `not refreshed (budget)`. Never present an unchecked finding as current.

### Starter shape

- Title `# <Country> · <locale>`, then `Verified as of: <date>` and a `Sources:` line.
- Sections in this order: Script and type · Density and layout · Color and symbols · Sign-in, payment, messaging · Behavior · Formats and forms · Tone · Legal floor · Costume to avoid · Observe.
- Leave out a section with nothing sourced. Add one only for what the order has no place for, after Formats and forms (as `extras/markets/zh-cn.md` → Hosting and services).
- Reading values that `rules/numbers.md` already holds are cited, never restated (`rules/build.md` → Limits).

## Costume

A place named as a mood ("Japanese calm", "Nordic light") becomes a reading of the subject: restraint, materials, light, pacing. It never becomes decoration that stands for the place:
- lanterns, dragons, cherry blossoms, torii, pagodas, flags or national colors as ornament;
- faux brush, faux Gothic or faux "ethnic" display faces;
- patterns lifted from textiles or ceremonial art as backgrounds;
- greetings or words in a language the product doesn't use.

Soft tell **cultural costume**. It lifts only when the subject itself is that culture's artifact (a tea-ceremony school, a museum collection, a festival) and the brief says so, or the user asks. Sacred or ceremonial symbols are never decoration.
