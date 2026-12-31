# Icon sets for the web

For a web target whose set is still open. What counts as one set: `elements/icons.md` → Set.

Each bundle names one, matched to its type and shape:
- **stroke** near the body text's stem weight at icon size: pairing in `ICONS` (`rules/numbers.md`); heavier type wants a heavier stroke or the filled style;
- **corners and terminals** follow the shape scale: rounded joins with rounded radii, mitred with square;
- **filled companion** exists when selected states need one.

Open sets (confirm license before shipping):
- Material Symbols (Apache 2.0): variable fill, weight, grade, optical size; broadest coverage.
- Phosphor (MIT): six weights incl. duotone; friendly.
- Tabler (MIT): 2 px stroke, technical.
- Heroicons (MIT): outline, solid, mini; small and tight.
- Fluent UI System Icons (MIT), Carbon icons (Apache 2.0), Iconoir (MIT), Remix Icon (Apache 2.0), Radix Icons (MIT, 15 px grid, small).
- Lucide (ISC): good, and the shadcn default. Needs a reason (`elements/icons.md` → Per target).

A lock, or a reference with its own set (Carbon, Polaris, Primer Octicons, Spectrum, Atlassian, Gestalt), uses that set. Never copy a brand's proprietary set into another product.
