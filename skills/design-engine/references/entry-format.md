# Entry format

How a reference entry is written. Read it when adding or updating an entry, not to pick one (`references/index.md`).

Tier 1 is `references/brands/<slug>.md`, 180–230 words, fields in this order. A value is `published` (the owner's tokens or docs) or `observed` (read off a live site or an extraction). Mark each unchecked observed value `(observed)`.

- **Lesson** (≤ 8 words) · **Fit** (targets) · **Poor fit**
- **Register** · **Theme**
- **Source** (URL, published or observed) · **Verified** (date or `never`)
- **Colour, light** and **Colour, dark**: canvas, surface, ink, muted, border, accent (hover, pressed), success, warning, danger, focus
- **Type**: face and licence, open fallback, weights, tracking, OpenType features, numerals
- **Shape**: radius scale, spacing base, density · **Depth**: shadow recipe or border steps · **Motion**: duration, easing, what moves
- **Signature**: 3–5 moves
- **Do** 3 · **Don't** 3
- **Slop overlap**: moves that are tells when this entry is not locked
- **Licensing** · **Conflicts**: values two sources disagree on, both kept until a check settles them

Platform entries keep Lesson, Fit, Source, a numbers pointer and the brand layer. Entries not yet migrated keep the older fields: read Character as Lesson plus Fit, Palette roles as Colour.

Tier 2 (`references/brands/<slug>.tokens.json`): `references/index.md` → Entry format. Index rows: `references/index.md` → Index.
