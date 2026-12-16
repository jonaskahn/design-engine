# Shopify Polaris
Lesson: calm dense merchant admin
Fit: application, commerce, marketing · Poor fit: developer documentation, editorial
Register: quiet · Theme: both (dark is experimental)
Source: https://polaris.shopify.com/ ; `@shopify/polaris-tokens` 9.4.2 on npm (published) · Verified: 2026-12-16
Colour, light: page `#f1f1f1` · surface `#ffffff` · ink `#303030` · secondary text `#616161` · border `#e3e3e3` · primary action fill `#303030` (hover `#1a1a1a`) · link and focus `#005bd3` · success `#047b5d` · warning `#ffb800` · critical `#c70a24`
Colour, dark: page `#1a1a1a` · surface `#303030` · ink `#e3e3e3` · secondary `#b5b5b5` · primary fill `#ffffff`
Type: Inter, then system faces (published). Shopify Sans (proprietary) is the marketing face; open fallback Public Sans. Sentence case; compact headings.
Shape: radius scale 2–30 (`050` to `750`, published); 4px base, 16px component rhythm
Depth: buttons bevelled with inset hairlines (`0 -1px 0 0 #b5b5b5 inset` plus a 10% black ring); cards `0 3px 1px -1px rgba(26,26,26,0.07)` (published)
Motion: 150ms with `cubic-bezier(0.25, 0.1, 0.25, 1)` (published); expand and collapse for bulk detail
Signature: white cards on a grey page; bevelled near-black primary buttons; status badges; index tables with bulk selection and filter chips
Do: one dark primary per view · badges for status · bulk actions on tables
Don't: green primary buttons · flat buttons with no edge · marketing neon inside the admin
Slop overlap: rounded cards, pill badges
Licensing: Shopify Sans is proprietary.
Conflicts: shopify.com marketing is a separate dark site with neon green `#36f4a4` and pills (observed); the older snapshot's `#008060` green and `#e51c00` critical are stale.
