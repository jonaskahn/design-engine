# SAP Fiori — Horizon
Source: `@sap-theming/theming-base-content` 11.36.5 on npm, https://github.com/SAP/theming-base-content (official, published) ; https://github.com/SAP-docs/sapui5 (ObjectPageLayout) ; the guideline site could not be read
Verified as of: 2026-12-31
Character: Dense enterprise work, softer corners than the older Fiori 3 theme. Morning Horizon (light), Evening Horizon (dark), plus high-contrast black and white themes.
Poor fit for: startup marketing sites, creative portfolios
Palette roles, Morning: brand and primary button `#0070f2` (hover `#0064d9`), page `#f5f6f7`, surface `#ffffff`, shell background `#eff1f2`, text `#131e29`, label `#556b82`, link `#0064d9`, field border `#556b81`, success `#256f3a`, error `#aa0808`, focus `#0032a5`
Palette roles, Evening: page `#12171c`, surface `#1d232a`, text `#f5f6f7`, label `#8396a8`, primary button `#0070f2`, highlight `#4db1ff`, link `#008fff`
Typography: SAP "72" at 14px; headers 72 Bold, object page title 72 Black at 24px. Open fallback: Public Sans or IBM Plex Sans, heaviest weight for main titles.
Shape & space: radius 4px fields, 8px buttons and popovers, 12px groups, 16px tiles; controls 36px high, 26px compact
Depth: floating shadows pair with a 1px ring; 2px solid focus line
Signature moves: shell bar; object page whose header content scrolls away and leaves a compact title; ten numbered accent colours, also on avatars
Licensing: the theme package is Apache-2.0, but the 72 font files carry a Monotype licence notice: never ship them without your own licence.
Slop overlap: `#0070f2` on white is generic SaaS blue; Horizon is the 72 Black title and the collapsing header.
