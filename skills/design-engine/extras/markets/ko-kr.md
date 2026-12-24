# South Korea · ko-KR

Verified as of: 2026-12-12 · Starter note (`extras/markets/research.md` → Notes). Refresh when older than ~3 months and web tools are available.
Sources: https://www.w3.org/TR/klreq/ · https://www.w3.org/WAI/policies/republic-of-korea · https://www.deque.com/accessibility-compliance/apac/south-korea/

## Script and type
- Hangul, with occasional Latin. System faces: Apple SD Gothic Neo (Apple), Malgun Gothic (Windows); open faces Pretendard (very common in Korean products), Noto Sans KR, Spoqa Han Sans Neo.
- Korean uses spaces between words: `word-break: keep-all` so lines break at spaces, not inside words. Body line height: `SCRIPT.ko-kr` in the scanner tables. No true italics.

## Density and layout
- Portals (search, news, commerce) are dense. Fintech and newer consumer apps set the opposite benchmark: one question per screen, very large type, plain words. Pick by posture and task, not by "Korean style".
- Character mascots and illustration are a mainstream brand practice, not decoration: use one only when the brand has one.

## Color and symbols
- Prices and charts: rising red, falling blue. Never color alone (`UX-F2`).

## Sign-in, payment, messaging
- Kakao and Naver login are expected alongside Apple and Google. Payment: KakaoPay, Naver Pay, Toss, cards. Identity verification by phone (본인인증) appears in many sign-ups: design it as its own step.

## Behavior
- When a sign-up switches to a phone verification app, test whether returning restores the form. Check completion and retry rates by device before shortening the flow.

## Formats and forms
- Dates `2026. 12. 12.` or `2026년 12월 12일`; currency `₩1,234` or `1,234원`, no decimals; names family name first, often one field; addresses from road-name address search.

## Tone
- Polite endings: 해요체 for consumer apps, 합니다체 for formal and financial notices. Keep one register per product.

## Legal floor
- Korean Web Content Accessibility Guidelines (KWCAG, based on WCAG) under the Act on the Prohibition of Discrimination against Persons with Disabilities; personal data under PIPA. Design to WCAG 2.2 AA, which covers it.

## Costume to avoid
Taegeuk symbols, dancheong patterns, hanbok illustrations, and brush-style hangul as decoration (`extras/markets/research.md` → Costume).

## Observe
Shipped products in the same category, for example: a portal, a messenger, a fintech app, a delivery app, and a commerce app.
