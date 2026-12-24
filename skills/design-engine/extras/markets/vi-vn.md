# Vietnam · vi-VN

Verified as of: 2026-12-13 · Starter note (`extras/markets/research.md` → Notes). All source links checked on this date. Refresh after ~3 months; check behavior against the actual audience before using it.

## Script and type
- Vietnamese uses Latin script, LTR. Stacked marks need room above and below: test `Nguyễn`, `Ắ`, `Ộ`, `Ỹ` in headings, fields and multiline buttons. Increase line height until accents clear both adjacent lines and clipping bounds. Ship the Vietnamese subset, not Latin alone. [Vietnamese Typography](https://vietnamesetypography.com/design-challenges/) · [Be Vietnam Pro](https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/METADATA.pb) · [Noto Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/notosans/METADATA.pb)

## Density and layout
- Test local services mobile-first, including a low-end Android phone. Android accounted for about 61% of mobile web traffic in Statcounter’s November 2026 Vietnam sample, not 61% of all customers or devices. Keep text and prices usable before images arrive; test variable networks and interrupted sessions. [Statcounter](https://gs.statcounter.com/os-market-share/mobile/viet-nam) · [Digital 2026: Vietnam](https://datareportal.com/reports/digital-2026-vietnam)

## Sign-in, payment, messaging
- Check whether the product supports [Zalo](https://developers.zalo.me/) or [Facebook Login](https://developers.facebook.com/docs/facebook-login/). Don’t assume a sign-in preference from messaging reach. For support, compare Zalo and Facebook Messenger with calls: [Ninja Van Vietnam](https://www.ninjavan.co/vi-vn) offers both chat channels; [DataReportal](https://datareportal.com/reports/digital-2026-vietnam) describes their reach.
- Verify each merchant’s methods before showing them: [MoMo](https://www.momo.vn/) and [ZaloPay](https://docs.zalopay.vn/) wallets, [NAPAS VietQR](https://napas.com.vn/) bank transfers, or cash on delivery (COD) where the courier supports collection ([GHN order API](https://api.ghn.vn/en/docs/order/create)). Show the amount due and distinguish pending from paid.

## Behavior
- Can buyers return from a [wallet](https://docs.zalopay.vn/) or [bank app](https://www.vietqr.io/) and recover the order after losing connectivity? Test a same-phone alternative to scanning a QR code. Verify Tết cutoffs with the merchant and courier before promising delivery or scheduling reminders.

## Formats and forms
- `13/12/2026`, `125.000 ₫` (symbol after the number). Vietnamese names generally put the family name first. Prefer one full-name field; preserve spaces, accents and entered order. [Unicode CLDR](https://raw.githubusercontent.com/unicode-org/cldr/main/common/main/vi.xml) · [W3C name field guidance](https://www.w3.org/International/questions/qa-personal-names)

## Legal floor
- From 1 January 2026, use the [Personal Data Protection Law 91/2025/QH15](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/91-2025-qh15.pdf) and [Decree 356/2025/NĐ-CP](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/356-nd.signed.pdf), which replaced Decree 13/2023/NĐ-CP. Check applicable notice, consent and withdrawal requirements before designing data collection. [DLA Piper overview](https://www.dlapiperdataprotection.com/index.html?t=law&c=VN)

## Costume to avoid
Don’t use flags, conical hats or lotus motifs as shortcuts for the market (`extras/markets/research.md` → Costume).

## Observe
Compare a delivery checkout, courier tracker and wallet handoff in the target category, not just the providers’ home pages.
