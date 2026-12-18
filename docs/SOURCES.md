# Sources

Where ideas and facts in the skill come from. Borrowed ideas are rewritten in our own words. Facts (hex values, sizes, font names) are checked against the owner's source and cited in the file that uses them.

- Idea sources
- Review sources
- Brand and system sources
- Checks

## Idea sources

No text is copied from these. They shaped which entries, styles and default looks exist and how they are grouped. Values from the default-look sources are cited in `docs/sources/web.md` and `docs/sources/email.md`.

| source | licence | what we took |
|---|---|---|
| [open-design](https://github.com/nexu-io/open-design) design-systems catalog | Apache-2.0 | the list of brands and styles worth covering; observed marketing-site values, marked `(observed)` and `Verified: never` until checked |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | MIT | the idea of a per-brand design file read from a live site; the origin of most open-design brand pages |
| [tw93/kami](https://github.com/tw93/kami) | MIT | the Kami entry: print-grade document typesetting, parchment canvas, one ink-blue accent |
| tom-modern, shipped in open-design | Apache-2.0 (as part of open-design) | the editorial-technical style row in `references/styles.md` |
| [cloudflare/kumo](https://github.com/cloudflare/kumo) | MIT | the Kumo entry and tokens: semantic tokens only, `light-dark()` themes |
| [Radix Themes](https://www.radix-ui.com/themes/docs), [Pico CSS](https://picocss.com/docs) | docs read, no code used | the web default look (`platforms/web.md`): type, space and radius steps; a close-to-native stance |
| [GOV.UK Design System](https://design-system.service.gov.uk/), [USWDS](https://designsystem.digital.gov/) | docs read, no code used | the web default look: focus rigour, the spacing unit |
| [Good Email Code](https://www.goodemailcode.com/), [Litmus](https://www.litmus.com/blog/the-ultimate-guide-to-dark-mode-for-email-marketers), [caniemail](https://www.caniemail.com/) | docs read, no code used | the email default look (`platforms/email.md`): template shape, link button, dark-mode behaviour, client support |

## Review sources

Books behind the page reviewers. Ideas are rewritten as screen tests; no text, list or table is copied.

| source | what we took | used in |
|---|---|---|
| Steve Krug, *Don't Make Me Think, Revisited* (New Riders, 2014) | the trunk test, self-evident pages, mindless choices | `skills/design-engine/craft/ux-rules.md` (UX-H1, UX-H2) |
| Jon Yablonski, *Laws of UX* (O'Reilly) and [lawsofux.com](https://lawsofux.com) | the named laws as predictions of where users slip | `skills/design-engine/craft/ux-laws.md` |
| Susan Weinschenk, *100 Things Every Designer Needs to Know About People* (New Riders, 2nd ed. 2020) | how people see, read, remember, focus and decide | `skills/design-engine/craft/ux-people.md` |
| Steve Krug, *Rocket Surgery Made Easy* (New Riders, 2010) | scenario tasks in the user's words, think-aloud, worst problems first, tweak over redesign | `skills/design-engine/quality/review/prompts/page-usability.md` |
| Erika Hall, *Just Enough Research* (A Book Apart, 2nd ed. 2019) | assumptions sorted by evidence and risk; the smallest research that settles a guess | `skills/design-engine/quality/review/prompts/page-research.md` |

## Brand and system sources

Values marked `published` in `references/brands/` come from these, checked on 2026-12-16.

| entry | source |
|---|---|
| `wise` | `@transferwise/neptune-tokens` 8.27.2 (npm); https://wise.design |
| `ibm-carbon` | `@carbon/themes` 11.87.0, `@carbon/colors`, `@carbon/styles` 1.121.0, `@carbon/motion` (npm); https://carbondesignsystem.com |
| `github-primer` | `@primer/primitives` 11.10.1 (npm); https://primer.style |
| `shopify-polaris` | `@shopify/polaris-tokens` 9.4.2 (npm); https://polaris.shopify.com |
| `uber-base` | `baseui` 18.2.0 (npm); https://baseweb.design |
| `pinterest-gestalt` | `gestalt-design-tokens` 177.0.12 (npm); https://gestalt.pinterest.systems |
| `supabase` | theme and font files in https://github.com/supabase/supabase |
| `vercel-geist` | `geist` 1.10.0 (npm, OFL-1.1) |
| `cloudflare-kumo` | `@cloudflare/kumo` 2.21.0 (npm); https://github.com/cloudflare/kumo |
| `ant-design` | `antd` 6.7.4 (npm); https://ant.design |
| `shadcn-ui` | `apps/v4/registry/themes.ts` and `globals.css` in https://github.com/shadcn-ui/ui |
| `wechat` | `weui` 2.6.26 (npm); https://github.com/weui/weui |
| `perplexity` | https://www.perplexity.ai/hub/brand |
| `discord` | https://discord.com/branding |
| `openai` | https://openai.com/brand/ ; https://developers.openai.com/plugins/concepts/ui-guidelines |
| `starbucks` | https://creative.starbucks.com/color (colour names only) |
| `the-verge` | https://fontsinuse.com/uses/48536/the-verge-2022-rebranding (type only, a secondary source) |
| `kami` | https://github.com/tw93/kami README |

Every other value in an entry is `observed`: read off the brand's live site or an extraction, and unverified until Lock-in checks it (`references/index.md` → Lock-in).

## Checks

- Packages were read as data from the npm registry and GitHub raw files. No package code was run.
- A value that two sources disagree on stays in the entry's Conflicts line until a check settles it.
