# Markets

Settles the **target market** and turns it into visible decisions, never a costume. The market changes more than language: density, type and line height per script, color meaning, sign-in and payment, the legal floor.

Starter notes: `extras/markets/ja-jp.md`, `extras/markets/zh-cn.md`, `extras/markets/ko-kr.md`, `extras/markets/de-de.md`, `extras/markets/en-gb.md`, `extras/markets/vi-vn.md`. `extras/markets/research.md` is lazy (`SKILL.md` → Load batches).

## Choose

Detected, suggested, confirmed by the user. Never locked: the user can reject the suggestion and change the market any time.

1. **Detect:** `intake/request.md` → Market signals; product outranks environment. A designer in Hanoi may build for Germany. The request's language isn't product copy. "Japanese calm" is a mood (`extras/markets/research.md` → Costume).
2. **Suggest one**, **Recommended**:
   - product signals point to one market: that market;
   - product signals conflict: the one with the most evidence; the others become localization scope (`extras/direction/option-lists.md` → Localization and direction (gated));
   - only an environment signal: that country for local delivery, booking, payments, clinics, government, local commerce and community services; global for SaaS, developer tools and B2B platforms, the country next;
   - no signal: global (`en-US`, LTR, `en-US` formats, WCAG 2.2 AA, no regional color meanings).
   A confirmed market habit in memory can break a tie, never decide the audience.
3. **One Market line in routing**, when `intake/request.md` → Turns calls for it, with the basis: `Market: Vietnam (vi-VN, from time zone Asia/Ho_Chi_Minh) — Recommended · global (en-US) · other`. Global always listed, never applied in silence. The basis names the signal, never where the user lives. A reply that skips the line keeps the suggestion `[suggested]` (`rules/base.md` → Origin tags).
4. **The user decides.** A pick is `[user]`. A rejection is recorded with the pick: `market: global · rejected vi-VN`; never suggested again from the same signal, but a new product signal may bring it back once, named.
5. **Until answered:** `[detected: <basis>]`. Options and previews may show it; nothing market-bound is built on it.
6. **Unattended:** `rules/base.md` → Unattended. The market never stops a run.
7. **Never locked.** A confirmed library states its market with its origin; the user changes it with `tune · market` (`modes/tune.md`). Detection disagreeing with the library: mentioned once in the inventory (`intake/request.md` → Inventory), never applied on its own.

## Market line

The brief's Market line, stated, not asked:

```text
Market   <locale(s) · script and direction · density range · color meanings · sign-in and payment norms · legal floor> — <origin: [user] | [detected: basis] | [suggested]> · note: extras/markets/<locale>.md | <user store>/markets/<locale>.md | researched now | global
```

Example: `Market   ja-JP · Japanese, LTR, no vertical text · regular to compact · red up / green down for prices · LINE login, konbini and PayPay · APPI, reasonable accommodation — [user] · note: extras/markets/ja-jp.md`

It feeds: bundle density range (intersected with posture) · type and line height for the script · color meanings no bundle may break · copy formats (dates, numbers, currency, names, addresses) · culture-bound icon checks · a legal accessibility floor above WCAG 2.2 AA, never lowered · the alignment reviewer's market check. Stored as `settings.market`.

## Precedence

Rank: `rules/base.md` → Precedence. A note's finding, stated as a reason in the brief, may lift a Soft rule; never a Floor or a Hard rule, and its legal floor is never lowered. Example: zh-CN commerce carries many calls to action (`extras/markets/zh-cn.md` → Density and layout); with that reason in the brief, one dominant action (`UX-S1`, Soft) gives way, and hierarchy still reads (`UX-S2`).
