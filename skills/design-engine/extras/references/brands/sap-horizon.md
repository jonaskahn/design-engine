# SAP Fiori — Horizon
Source: https://www.sap.com/design-system/fiori-design-web/ (official); theme parameters at https://github.com/SAP/theming-base-content (official)
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`extras/references/lock-in.md` → Lock-in) before relying on values
Character: "Bold yet friendly" enterprise. Morning Horizon (light), Evening Horizon (dark), plus high-contrast black and white themes.
Poor fit for: startup marketing sites, creative portfolios, playful consumer apps
Palette roles: brand/primary `#0070f2` (`sapBrandColor`, official), base `#ffffff` (`sapBaseColor`, official), shell background `#f5f6f7`, text `#1d2d3e`, label/muted `#556b82` (observed); Evening Horizon background `#14171a`, dark-theme accent `#4db1ff`
Typography: SAP "72" (proprietary to SAP products). Headlines 72 Bold, main titles 72 Black. Open fallback: Public Sans or IBM Plex Sans, using their heaviest weight for main titles.
Shape & space: ~4px radius on controls, 8px base rhythm (observed); softer shapes than the older Quartz theme
Motion: restrained, state-driven
Signature moves: shell bar; object page whose heavy header snaps to a compact title on scroll; dynamic page header; tonal accent palette (11 tones × 9 hues) for charts and tags
Licensing: the 72 typeface is licensed for SAP products only.
Slop overlap: `#0070f2` on white is generic SaaS blue — what makes it Horizon is the 72-Black titles and the snapping object-page header, not the color.
