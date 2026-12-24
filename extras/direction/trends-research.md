# Trend research

Lazy: load when a trend check researches on the web: the `extras/direction/trends.md` snapshot or a store snapshot is older than about 3 months, or a named style is missing from `extras/references/styles.md`. Budget: `extras/intake/research.md` → Budget.

## Sources

| tier | what | may change a decision? |
|---|---|---|
| A · standards | official platform docs and release notes, W3C and WHATWG specs, MDN and web.dev Baseline, design-system changelogs | yes, on one source |
| B · shipped products | 3–5 shipped products in the same category and market, observed directly | yes, when two independent products agree |
| C · trend articles | roundups, agency and vendor blogs, galleries | **never as a style source**; only as the default-look warning |

- A finding needs two independent sources (one Tier A counts as both).
- Build Notes per finding: `trend: <finding> · <URL> · <date> · <used as: rejected | current form | evidence>`.
- Every finding then passes `extras/direction/trends.md` → Filter.

## Tier A snapshot

Taken December 2026, with `extras/direction/trends.md` → Snapshot. Changes how things are built, never the look.

- Web: view transitions (same- and cross-document), scroll-driven animations, container queries, `:has()`, anchor positioning, `popover` and `<dialog>`, customizable `<select>`, OKLCH and `color-mix()` tokens, `light-dark()`, `text-wrap: balance | pretty`, variable fonts. Support: `platforms/web/basics.md`.
- Apple 27: Liquid Glass with the user's transparency slider; SF Symbols 27 (draw animations, variable rendering, gradients).
- Material Symbols variable axes; M3 Expressive shape and motion.
- Accessibility baseline: WCAG 2.2 AA. EU: EN 301 549 v4.1.1 (published 2026-09-02, includes WCAG 2.2 AA) expected to become the EAA's presumed standard. Source: https://www.levelaccess.com/blog/eaa-compliance-in-2026-how-enforcement-has-evolved-and-what-to-expect-next/

## Where results live

- Per run: `extras/direction/trends.md` → Snapshot, last line.
- User store: a new finding used in a confirmed direction goes to the store's `trends/<YYYY-MM>.md` (`extras/delivery/user-store.md` → Write).
