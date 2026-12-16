# Trend research

Lazy: load when a trend check researches on the web: the `direction/trends.md` snapshot or a store snapshot is older than about 3 months, or a named style is missing from `references/styles.md`. Budget: `core/research.md` → Budget.

## Sources

| tier | what | may change a decision? |
|---|---|---|
| A · standards | official platform docs and release notes, W3C and WHATWG specs, MDN and web.dev Baseline, design-system changelogs | yes, on one source |
| B · shipped products | 3–5 shipped products in the same category and market, observed directly | yes, when two independent products agree |
| C · trend articles | roundups, agency and vendor blogs, galleries | **never as a style source**; only as the default-look warning |

- A finding needs two independent sources (one Tier A counts as both).
- Build Notes per finding: `trend: <finding> · <URL> · <date> · <used as: rejected | current form | evidence>`.
- Every finding then passes `direction/trends.md` → Filter.

## Where results live

- Per run: Build Notes, plus Rejected items added to the stub.
- User store: a new finding used in a confirmed direction goes to the store's `trends/<YYYY-MM>.md` (`library/user-store.md` → Write).
