# AWS Cloudscape
Source: https://cloudscape.design/foundation/visual-foundation/design-tokens/ (official; tokens in `@cloudscape-design/design-tokens`)
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`extras/references/lock-in.md` → Lock-in) before relying on values
Character: Console-grade enterprise density. White and grayscale surfaces; color is kept for calls to action and status. Built to carry hundreds of AWS service consoles.
Poor fit for: consumer marketing, lifestyle ecommerce, personal sites, anything that sells emotion
Palette roles: background `#ffffff`, text `#0f141a`, link/primary `#0972d3`, panel `#f9f9fa`-range grays; every color token ships a `{light, dark}` pair (observed values, official token structure)
Typography: Open Sans (open source; no fallback needed). Compact, regular weight body; bold only for headers.
Shape & space: themeable radius tokens; spacing tokens in two densities, `{comfortable, compact}` — the density switch is the signature
Motion: short, functional transitions; no decorative motion
Signature moves: table + split-panel detail, breadcrumb → page header → action button group, user density toggle, status indicators carrying the color, collection preferences (columns, page size)
Slop overlap: blue link on white with gray panels is every admin template's look. Earn it with compact density and real table behavior (sort, filter, preferences), and only for ops / cloud consoles.
