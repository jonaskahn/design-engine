# Trends

Verified as of: 2026-12-12. Refresh when older than about 3 months and web tools are available. A newer snapshot in the user store (`trends/`, `core/ask.md` → User store) only sets which allowed option is **Recommended** (`core/rules.md` → Precedence). It never lifts a reject here or skips the Filter.

Trends are evidence of **what is becoming default**. Not a menu of looks.

## When

- **No style given** (new design, open visual slots): after the brief stub, before the pick. Findings shape the bundles and the Rejected line.
- **A style named** by the user or a reference ("glass", "brutalist", "in the spirit of Stripe"): look up that style's **current form**, never replace it. "Glass" on iOS 27 is the system's Liquid Glass with its slider. On the web it is a solid, legible surface unless the user insists. The style stays `[user]`.
- **Reshape on a confirmed library:** reopened slots only.
- Skip on: confirmed libraries otherwise, `tune` without a new foundation, `continue`, a request not to research. A locked design outranks every trend.
- **No web tools:** use this file and the store as they are. Build Notes: "trend snapshot from <date>, not refreshed".

## Sources

| tier | what | may change a decision? |
|---|---|---|
| A · standards | official platform docs and release notes, W3C and WHATWG specs, MDN and web.dev Baseline, design-system changelogs | yes, on one source |
| B · shipped products | 3–5 shipped products in the same category and market, observed directly | yes, when two independent products agree |
| C · trend articles | roundups, agency and vendor blogs, galleries | **never as a style source**; only as the default-look warning |

- A finding needs two independent sources (one Tier A counts as both).
- Budget: `core/research.md` → Budget.
- Record each finding in Build Notes: `trend: <finding> · <URL> · <date> · <used as: rejected | current form | evidence>`.

## Filter

Every candidate trend passes this before it reaches a bundle:

1. **Wave check.** Matches a wave, the catalog, Next defaults or the Watch list (`craft/anti-slop.md`)? Not a trend to follow: evidence the look is spreading. Add it to Rejected.
2. **Default-look warning.** Most Tier C lists push the same look: it is becoming the median. Add it to Rejected, even if not in the catalog yet.
3. **Standards pass.** A Tier A capability (a CSS feature, a platform material, an API) is not a look. It changes *how* something is built, never *what* it looks like.
4. **Subject pass.** A trend survives only when it serves a reading of the subject. "It's popular" is never a reason.
5. **Floor pass.** Nothing that breaks a floor or Hard rule survives: scroll-jacking, low-contrast glass, motion on reading text.

A Tier C trend that passes all five is listed in the bundle's lesson with its source. The plan check runs on it like any choice.

## Snapshot

Taken December 2026.

**Holding up (Tier A, changes how things are built):**
- Web: view transitions (same- and cross-document), scroll-driven animations, container queries, `:has()`, anchor positioning, `popover` and `<dialog>`, customizable `<select>`, OKLCH and `color-mix()` tokens, `light-dark()`, `text-wrap: balance | pretty`, variable fonts. Support: `apps/web/profile.md`.
- Apple 27: Liquid Glass with the user's transparency slider; SF Symbols 27 (draw animations, variable rendering, gradients).
- Material Symbols variable axes; M3 Expressive shape and motion.
- Accessibility as baseline: WCAG 2.2 AA. EU: EN 301 549 v4.1.1 (published 2026-09-02, includes WCAG 2.2 AA) expected to become the EAA's presumed standard. Source: https://www.levelaccess.com/blog/eaa-compliance-in-2026-how-enforcement-has-evolved-and-what-to-expect-next/
- Compact, information-dense tool screens return for sovereign work.

**Becoming the default look (Tier C, Rejected evidence only):**
- claymorphism, soft 3D blobs; chrome and liquid-metal type; neo-brutalism, sticker and scrapbook collage (wave 3); Y2K gloss and gradients (wave 1 returning); heavy web glassmorphism; grain overlays as "human touch"; long hero animations, cursor-following effects, scroll-jacked storytelling; decorative 3D on every section.
- Sources (vendor lists, no data): https://trends.daisyui.com/ui-design-trends-2026/ · https://www.lovart.ai/blog/web-design-trends-2027

## Where results live

- Per run: Build Notes, plus Rejected items added to the stub.
- User store: a new finding used in a confirmed direction is saved to the store's `trends/<YYYY-MM>.md` (`library/user-store.md` → Write).
- This file changes only on a release. Promoting a new wave into `craft/anti-slop.md` is the maintainer's call, never a run's.
