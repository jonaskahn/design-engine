# Sources

Where ideas and facts in the skill come from. Borrowed ideas are rewritten in our own words. Facts (hex values, sizes, font names) are checked against the owner's source and cited in the file that uses them.

- Idea sources
- Review sources
- Native review sources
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
| [OpenPencil](https://github.com/open-pencil/open-pencil) and its agent skill (`skills/open-pencil`) | MIT | docs and source read, no text copied: CLI commands, MCP tools, install and MCP setup steps, checked on 2026-12-21, used in `skills/design-engine/library/openpencil.md`; the HTML import flags, `data-op-*` component marks and font status that `skills/design-engine/scripts/fig-convert.mjs` relies on; the node fields the `.fig` scan reads (`skills/design-engine/scripts/fig-tree.mjs`) |

## Review sources

Books behind the page reviewers. Ideas are rewritten as screen tests; no text, list or table is copied.

| source | what we took | used in |
|---|---|---|
| Steve Krug, *Don't Make Me Think, Revisited* (New Riders, 2014) | the trunk test, self-evident pages, mindless choices | `skills/design-engine/craft/ux-rules.md` (UX-H1, UX-H2) |
| Jon Yablonski, *Laws of UX* (O'Reilly) and [lawsofux.com](https://lawsofux.com) | the named laws as predictions of where users slip | `skills/design-engine/craft/ux-laws.md` |
| Susan Weinschenk, *100 Things Every Designer Needs to Know About People* (New Riders, 2nd ed. 2020) | how people see, read, remember, focus and decide | `skills/design-engine/craft/ux-people.md` |
| Steve Krug, *Rocket Surgery Made Easy* (New Riders, 2010) | scenario tasks in the user's words, think-aloud, worst problems first, tweak over redesign | `skills/design-engine/quality/review/prompts/page-usability.md` |
| Erika Hall, *Just Enough Research* (A Book Apart, 2nd ed. 2019) | assumptions sorted by evidence and risk; the smallest research that settles a guess | `skills/design-engine/quality/review/prompts/page-research.md` |

## Native review sources

Official guides behind the native review (3.3.0), read on 2026-12-18. Rules are rewritten in our own words; values stay cited in `docs/sources/<platform>.md`.

| source | what we took | used in |
|---|---|---|
| Apple HIG [Branding](https://developer.apple.com/design/human-interface-guidelines/branding), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility); [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/); [Accessibility Nutrition Labels](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels) | own look allowed, system behavior kept; settings an app must honor | `skills/design-engine/platforms/contract.md`, `skills/design-engine/platforms/ios.md` |
| Android [Core app quality](https://developer.android.com/docs/quality-guidelines/core-app-quality), [Adaptive app quality](https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-2), [Custom design systems in Compose](https://developer.android.com/develop/ui/compose/designsystems/custom), [Predictive back](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture) | quality checks as a contract; a custom system as a valid choice | `skills/design-engine/platforms/contract.md`, `skills/design-engine/platforms/android.md` |
| Microsoft [Title bar](https://learn.microsoft.com/windows/apps/develop/title-bar), [Text scaling](https://learn.microsoft.com/windows/uwp/design/input/text-scaling), [Contrast themes](https://learn.microsoft.com/windows/apps/design/accessibility/high-contrast-themes), [Store policies](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies), [Accessibility Insights FastPass](https://accessibilityinsights.io/docs/windows/getstarted/fastpass/) | caption buttons, 225% text, contrast themes, capture checks | `skills/design-engine/platforms/contract.md`, `skills/design-engine/quality/capture-native.md` |
| GNOME HIG [Accessibility](https://developer.gnome.org/hig/guidelines/accessibility.html), [Keyboard](https://developer.gnome.org/hig/guidelines/keyboard.html); [XDG Settings portal](https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.Settings.html); Flathub [quality guidelines](https://docs.flathub.org/docs/for-app-authors/metainfo-guidelines/quality-guidelines) | keyboard and settings rules for every look | `skills/design-engine/platforms/gnome.md`, `skills/design-engine/platforms/contract.md` |
| KDE HIG [Accessibility](https://develop.kde.org/hig/accessibility/); Qt [Accessibility](https://doc.qt.io/qt-6/accessible.html), [High DPI](https://doc.qt.io/qt-6/highdpi.html), [Quick Controls styles](https://doc.qt.io/qt-6/qtquickcontrols-styles.html) | accessible names, DPI, styles as the own-system path | `skills/design-engine/platforms/kde.md`, `skills/design-engine/platforms/qt.md` |
| [EN 301 549](https://accessible.canada.ca/en-301-549-accessibility-requirements-ict-products-and-services-11-software) §11.7 | software must follow the user's platform settings | `skills/design-engine/platforms/contract.md` |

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
