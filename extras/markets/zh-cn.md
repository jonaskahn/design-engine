# China (mainland) · zh-CN

Verified as of: 2026-12-12 · Starter note (`extras/markets/research.md` → Notes). Refresh when older than ~3 months and web tools are available.
Sources: https://www.w3.org/TR/clreq/ · https://www.thoughtworks.com/en-us/insights/blog/why-do-chinese-websites-and-apps-look-so-busy · https://mfg.fhstp.ac.at/?p=11747 · https://www.benzinga.com/general/education/21/10/23258001/did-you-know-you-dont-want-to-be-in-the-green-if-youre-trading-in-china-japan-or-taiwan

## Script and type
- Simplified Chinese. System faces first: PingFang SC (Apple), Microsoft YaHei (Windows); open faces Noto Sans SC and Source Han Sans; HarmonyOS Sans on Huawei devices (check its license before bundling). CJK web fonts are very large: subset them or use the system stack.
- Body line height: `SCRIPT.zh-cn` in the scanner tables. No true italics: emphasis is weight or color. Full-width punctuation; follow `clreq` for spacing between Chinese and Latin text.

## Density and layout
- Super apps and commerce (marketplaces, delivery, travel) bundle many services and entry points per screen, with saturated color and many calls to action. Users read it as efficient, not cluttered. Busy layouts are also partly commercial competition, not only taste. Many calls to action lift `UX-S1` only as a reason in the brief (`intake/market.md` → Precedence).
- Many large apps ship an elder-friendly mode (larger text, fewer entry points, simpler flows). Consider one when the audience includes older users.
- Mini programs inside WeChat, Alipay, or Douyin follow their host's own design rules and components.

## Color and symbols
- Prices and charts: rising red, falling green. Red and gold carry luck and celebration; white has funeral associations. Never color alone (`UX-F2`).

## Sign-in, payment, messaging
- Phone number plus SMS code is the default sign-in; WeChat login is expected. Payment: WeChat Pay and Alipay first; QR codes everywhere.

## Behavior
- If people arrive from a shared mini-program link, test a cold start, a wallet handoff and a return to the same order. Compare slow-network completion with the standalone app before adding imagery.

## Formats and forms
- Dates `2026年12月12日` or `2026-12-12`; currency `¥` / `CN¥`; names family name first, usually without a split field; addresses run from province down.

## Hosting and services
- Google services (Fonts, Maps, reCAPTCHA, Analytics) are not reliably reachable in mainland China: self-host fonts and assets, and use local equivalents. A site hosted in the mainland needs ICP filing.

## Legal floor
- Personal Information Protection Law (PIPL): explicit, separate consent for sensitive data. National web accessibility standard GB/T 37668; design to WCAG 2.2 AA, which covers it.

## Costume to avoid
Dragons, lanterns, pagodas, cloud motifs, red-and-gold "festival" skins, and faux brush type as decoration (`extras/markets/research.md` → Costume). Seasonal festival skins are a real local practice: use one only when the user asks, for that season.

## Observe
Shipped products in the same category, for example: a large marketplace, a delivery super app, a short-video app, a bank's app, and a mini program.
