# Japan · ja-JP

Verified as of: 2026-12-12 · Starter note (`extras/markets/research.md` → Notes). Refresh when older than ~3 months and web tools are available.
Sources: https://www.w3.org/TR/jlreq/ · https://www.w3.org/WAI/policies/japan · https://www.boia.org/blog/japans-digital-accessibility-laws-an-overview · https://www.benzinga.com/general/education/21/10/23258001/did-you-know-you-dont-want-to-be-in-the-green-if-youre-trading-in-china-japan-or-taiwan · https://global.fujitsu/en-benelux/local/blog/2025/when-clutter-got-purpose-understanding-the-role-of-cultural-context-in-ux-ui

## Script and type
- Mixed kanji, kana, and Latin. System faces first: Hiragino Sans (Apple), Yu Gothic UI and Meiryo (Windows); open faces Noto Sans JP and BIZ UDGothic (universal-design forms). Web fonts are large: subset them or use the system stack.
- Body line height and body size on reading surfaces: `SCRIPT.ja-jp` in the scanner tables (`node <skill-dir>/scripts/slop-scan.mjs --tables`). No true italics: emphasis is weight or color.
- Line breaking follows kinsoku rules: `line-break: strict`; `word-break: auto-phrase` (Chromium) for headings so phrases don't split.
- Vertical text only for editorial or literary products that ask for it.

## Density and layout
- Portals and commerce (marketplaces, travel, retail) carry much more per screen, and more detail often reads as more trust: full specs, FAQs, explicit steps. Newer consumer and fintech apps run cleaner. Posture and task still decide (`direction/brief.md` → Line sources).
- Explicit guidance and confirmation steps are expected in forms and checkout; hiding information behind disclosure costs trust.

## Color and symbols
- Prices and charts: rising red, falling green (reverse of the West). Never color alone (`UX-F2`).
- ○ means correct and × means wrong (the reverse habit of a Western check and cross): use the word with the mark.

## Sign-in, payment, messaging
- LINE Login is widely expected alongside Apple and Google. Payment: cards, convenience-store (konbini) payment, PayPay and other QR wallets, carrier billing, bank transfer.

## Behavior
- If konbini payment is supported, test retrieving the reference and deadline on a phone with poor reception. Check Golden Week delivery cutoffs with the actual carrier before changing checkout copy.

## Formats and forms
- Dates `2026年12月12日` or `2026/12/12`; some government and insurance forms use era years (令和). Currency `¥1,234`, no decimals.
- Names family name first, with a separate reading field (furigana, katakana) on most forms.
- Postal code `〒123-4567` fills the address; addresses run from prefecture down. Accept both full-width and half-width digits and letters, and normalize them.

## Tone
- Polite form (です・ます); business products use keigo. Exclamation marks and casual imperatives read as pushy in transactional copy.

## Legal floor
- Act for Eliminating Discrimination against Persons with Disabilities: reasonable accommodation became mandatory for private businesses in April 2024. The national web standard is JIS X 8341-3:2016 (aligned with WCAG 2.0); design to WCAG 2.2 AA, which covers it.
- E-commerce shows a disclosure page under the Act on Specified Commercial Transactions (特定商取引法に基づく表記). Personal data under APPI.

## Costume to avoid
Cherry blossoms, torii, waves in the ukiyo-e style, red hanko seals, faux brush type, and "zen" stones as decoration (`extras/markets/research.md` → Costume).

## Observe
Shipped products in the same category, for example: a major marketplace, a flea-market app, a news app, a transit app, and a bank's app.
