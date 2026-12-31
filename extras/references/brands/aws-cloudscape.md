# AWS Cloudscape
Source: https://cloudscape.design/foundation/visual-foundation/design-tokens/ (official; also colors, typography, visual style, motion, content density, table view) ; `@cloudscape-design/design-tokens` 3.0.121 on npm (published)
Verified as of: 2026-12-31
Character: Console-grade enterprise density. White and grayscale surfaces; color is kept for calls to action and status. Built for AWS service consoles.
Poor fit for: consumer marketing, lifestyle ecommerce, personal sites, anything that sells emotion
Palette roles, light: background `#ffffff`, text `#0f141a`, secondary text `#424650`, divider `#c6c6cd`, input border `#8c8c94`, link, primary and focus `#006ce0` (hover `#002b66`), success `#00802f`, warning `#855900`, error `#db0000`
Palette roles, dark: background `#161d26`, text `#c6c6cd`, headings `#ebebf0`, accent `#42b4ff`
Typography: Open Sans (open source; no fallback needed). Body 14/20px regular, headings 14–24px bold, nothing under 12px.
Shape & space: radius 8px inputs, 16px containers, 20px buttons; two densities, `{comfortable, compact}`, comfortable the default — the density switch is the signature
Depth: flat; 1px borders separate, shadows only on things that overlap
Motion: 115ms responsive, 165ms expressive, 250ms complex; off when the user disables motion
Signature moves: table + split-panel detail, breadcrumb → page header → actions, user density toggle, status indicators carrying the color, collection preferences (columns, page size)
Licensing: Apache-2.0 packages.
Slop overlap: blue link on white with gray panels is every admin template's look. Earn it with compact density and real table behavior (sort, filter, preferences), and only for ops / cloud consoles.
