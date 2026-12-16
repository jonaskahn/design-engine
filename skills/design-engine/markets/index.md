# Markets

Who the product is for changes more than its language: how dense a screen may be, what type and line height a script needs, what a color means, how people sign in and pay, which laws set the floor. This file settles the **target market** and turns it into visible decisions, without turning it into a costume.

Starter notes: `markets/ja-jp.md`, `markets/zh-cn.md`, `markets/ko-kr.md`, `markets/de-de.md`, `markets/en-gb.md`, `markets/vi-vn.md`. load `markets/details.md` only when a market has no starter note, when a note is written or refreshed, when the product uses a Nastaliq script (Urdu), or when a place is named as a mood (Costume).

## Choose

The market is detected, suggested and confirmed by the user. It never locks: the user can reject the suggestion now and change the market at any time.

1. **Detect.** `core/ask.md` → Market signals. Product signals outrank environment signals. A designer in Hanoi may build for Germany. The request's language isn't product copy. "Japanese calm" is a mood (Costume).
2. **Suggest one**, marked **Recommended**:
   - product signals point to one market: that market;
   - product signals conflict: the one with the most evidence; the others become localization scope (`direction/intake.md` → Localization and direction (gated));
   - only an environment signal: that country for local delivery, booking, payments, clinics, government, local commerce and community services; global for SaaS, developer tools and B2B platforms, with the country as the next option;
   - no signal: global (`en-US`, LTR, `en-US` formats, WCAG 2.2 AA, no regional color meanings).
   A confirmed market habit in memory can break a tie, never decide the audience.
3. **Show one Market line in routing, every time**, with the basis: `Market: Vietnam (vi-VN, from time zone Asia/Ho_Chi_Minh) — Recommended · global (en-US) · other`. Global is always a listed option, never applied in silence. The basis names the signal, never a claim about where the user lives. It takes a line of the routing question. A reply that skips the line keeps the suggestion as `[suggested]` (`core/rules.md` → Origin tags), and Build Notes list it as open.
4. **The user decides.** A pick is `[user]`. A rejection is recorded with the pick: `market: global · rejected vi-VN`. A rejected market is not suggested again from the same signal. A new product signal may bring it back once, named.
5. **Until answered** the suggestion is `[detected: <basis>]`: options and previews may show it, nothing market-bound is built on it.
6. **Unattended:** apply the suggestion as `[suggested]`, build on it, and list it in Build Notes as open with the alternatives. The market never stops a run.
7. **Never locked.** A confirmed library states its market with its origin. The user changes it with `tune · market` (`modes/tune.md`). Detection that disagrees with the library is mentioned once in the inventory (`core/ask.md` → Inventory), never applied on its own.

## Market line

The brief's Market line, stated, not asked:

```text
Market   <locale(s) · script and direction · density range · color meanings · sign-in and payment norms · legal floor> — <origin: [user] | [detected: basis] | [suggested]> · note: markets/<locale>.md | <user store>/markets/<locale>.md | researched now | global
```

Example: `Market   ja-JP · Japanese, LTR, no vertical text · regular to compact · red up / green down for prices · LINE login, konbini and PayPay · APPI, reasonable accommodation — [user] · note: markets/ja-jp.md`

It feeds: the density range bundles may use (intersected with posture) · type and line height for the script · color meanings no bundle may break · copy formats (dates, numbers, currency, names, addresses) · culture-bound icon checks · a legal accessibility floor above WCAG 2.2 AA, never lowered · the alignment reviewer's market check. Recorded in DESIGN.md as `settings.market`.

## Precedence

A market note ranks as set in `core/rules.md` → Precedence. A note's finding, stated as a reason in the brief, may lift a Soft rule. It never lifts a Floor or a Hard rule, and its legal floor is never lowered. Example: zh-CN commerce carries many calls to action (`markets/zh-cn.md` → Density and layout); the brief records that reason, and one dominant action (`UX-S1`, Soft) gives way to it. Hierarchy still reads (`UX-S2`).
