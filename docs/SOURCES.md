# Sources

Where ideas and facts in the skill come from. Borrowed ideas are rewritten in our own words. Facts (hex values, sizes, font names) are checked against the owner's source and cited in the file that uses them.

- Idea sources
- Review sources
- Native review sources
- Review levels, use and duties
- Brand and system sources
- Checks

## Idea sources

No text is copied from these. They shaped which entries, styles and default looks exist and how they are grouped. Values from the default-look sources are cited in `docs/sources/web.md` and `docs/sources/email.md`.

| source | licence | what we took |
|---|---|---|
| [open-design](https://github.com/nexu-io/open-design) design-systems catalog | Apache-2.0 | the list of brands and styles worth covering; observed marketing-site values, marked `(observed)` and `Verified: never` until checked |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | MIT | the idea of a per-brand design file read from a live site; the origin of most open-design brand pages |
| [tw93/kami](https://github.com/tw93/kami) | MIT | the Kami entry: print-grade document typesetting, parchment canvas, one ink-blue accent |
| tom-modern, shipped in open-design | Apache-2.0 (as part of open-design) | the editorial-technical style row in `extras/references/styles.md` |
| [cloudflare/kumo](https://github.com/cloudflare/kumo) | MIT | the Kumo entry and tokens: semantic tokens only, `light-dark()` themes |
| [Radix Themes](https://www.radix-ui.com/themes/docs), [Pico CSS](https://picocss.com/docs) | docs read, no code used | the web default look (`platforms/web/look.md`): type, space and radius steps; a close-to-native stance |
| [GOV.UK Design System](https://design-system.service.gov.uk/), [USWDS](https://designsystem.digital.gov/) | docs read, no code used | the web default look: focus rigour, the spacing unit |
| [Good Email Code](https://www.goodemailcode.com/), [Litmus](https://www.litmus.com/blog/the-ultimate-guide-to-dark-mode-for-email-marketers), [caniemail](https://www.caniemail.com/) | docs read, no code used | the email default look (`extras/platforms/email/look.md`): template shape, link button, dark-mode behaviour, client support |
| [Impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | the goal of a light path for small fixes, size limits per job held by a build check, trigger words first in the description, the goal of a pass with hard data, scopes for the words people type (louder, quieter, simpler, finish, unify), a review that knows its last round, comparing versions of a part before the code changes, and an automatic check that speaks once and never blocks; design, cases and wording are our own |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | MIT | the idea that zero, missing and old data are designed apart, that a move shows both sides, a list of what people do on a screen with a hard case for each, one thing that leads the first view, and noting the first idea to see sameness; its random draw and ready-made directions are left out; rules and wording are our own |
| [shadcn skill](https://ui.shadcn.com/docs/skills) | docs read, no code used | the idea of reading a project's real components with a command before designing (`skills/design-engine/scripts/project.mjs`) |
| [Android skills](https://developer.android.com/tools/agents/android-skills), [Expo Skills](https://docs.expo.dev/skills/), Xcode 27's agent skills *(secondary: [avanderlee.com](https://www.avanderlee.com/ai-development/using-xcode-27s-agent-skills-in-claude-codex-and-cursor/))* | no text used | pointers only, in the handoff and the native build files: they write the code, this skill decides the design. Read 2026-12-31; Apple's own page was not found |
| [caveman](https://github.com/JuliusBrussee/caveman) skill | Apache-2.0 | wording rules in `docs/STYLE.md`: the check before saving, what stays in full sentences; rewritten |

## Review sources

Books behind the page reviewers. Ideas are rewritten as screen tests; no text, list or table is copied.

| source | what we took | used in |
|---|---|---|
| Steve Krug, *Don't Make Me Think, Revisited* (New Riders, 2014) | the trunk test, self-evident pages, mindless choices | `skills/design-engine/rules/usability.md` (UX-H1, UX-H2) |
| Jon Yablonski, *Laws of UX* (O'Reilly) and [lawsofux.com](https://lawsofux.com) | the named laws as predictions of where users slip | `extras/rules/psychology.md` |
| Susan Weinschenk, *100 Things Every Designer Needs to Know About People* (New Riders, 2nd ed. 2020) | how people see, read, remember, focus and decide | `extras/rules/perception.md` |
| Steve Krug, *Rocket Surgery Made Easy* (New Riders, 2010) | scenario tasks in the user's words, think-aloud, worst problems first, tweak over redesign | `extras/checks/review/prompts/page-usability.md` |
| Erika Hall, *Just Enough Research* (A Book Apart, 2nd ed. 2019) | assumptions sorted by evidence and risk; the smallest research that settles a guess | `extras/checks/review/prompts/page-research.md` |

## Native review sources

Official guides behind the native review (3.3.0), read on 2026-12-18. Rules are rewritten in our own words; values stay cited in `docs/sources/<platform>.md`.

| source | what we took | used in |
|---|---|---|
| Apple HIG [Branding](https://developer.apple.com/design/human-interface-guidelines/branding), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility); [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/); [Accessibility Nutrition Labels](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels) | own look allowed, system behavior kept; settings an app must honor | `skills/design-engine/platforms/duties/mobile.md`, `skills/design-engine/platforms/ios/look.md` |
| Android [Core app quality](https://developer.android.com/docs/quality-guidelines/core-app-quality), [Adaptive app quality](https://developer.android.com/docs/quality-guidelines/adaptive-app-quality/tier-2), [Custom design systems in Compose](https://developer.android.com/develop/ui/compose/designsystems/custom), [Predictive back](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture) | quality checks as a contract; a custom system as a valid choice | `skills/design-engine/platforms/duties/mobile.md`, `skills/design-engine/platforms/android/look.md` |
| Microsoft [Title bar](https://learn.microsoft.com/windows/apps/develop/title-bar), [Text scaling](https://learn.microsoft.com/windows/uwp/design/input/text-scaling), [Contrast themes](https://learn.microsoft.com/windows/apps/design/accessibility/high-contrast-themes), [Store policies](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies), [Accessibility Insights FastPass](https://accessibilityinsights.io/docs/windows/getstarted/fastpass/) | caption buttons, 225% text, contrast themes, capture checks | `skills/design-engine/platforms/duties/desktop.md`, `extras/checks/capture-native.md` |
| GNOME HIG [Accessibility](https://developer.gnome.org/hig/guidelines/accessibility.html), [Keyboard](https://developer.gnome.org/hig/guidelines/keyboard.html); [XDG Settings portal](https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.Settings.html); Flathub [quality guidelines](https://docs.flathub.org/docs/for-app-authors/metainfo-guidelines/quality-guidelines) | keyboard and settings rules for every look; Flathub's page covers the store listing only | `extras/platforms/gnome/look.md`, `skills/design-engine/platforms/duties/desktop.md` |
| KDE HIG [Accessibility](https://develop.kde.org/hig/accessibility/); Qt [Accessibility](https://doc.qt.io/qt-6/accessible.html), [High DPI](https://doc.qt.io/qt-6/highdpi.html), [Quick Controls styles](https://doc.qt.io/qt-6/qtquickcontrols-styles.html) | accessible names, DPI, styles as the own-system path | `extras/platforms/kde/look.md`, `extras/platforms/qt/look.md` |
| [EN 301 549](https://accessible.canada.ca/en-301-549-accessibility-requirements-ict-products-and-services-11-software) §11.7 | software must follow the user's platform settings | `skills/design-engine/platforms/duties/all.md` |

## Review levels, use and duties

Read on 2026-12-22 for the review levels, the Use line and walkers, the contract files, the look questions and the research rules. The walkers, the four look questions and the level table are this skill's own grouping of these sources; none of them tests it as a set.

| source | what we took | used in |
|---|---|---|
| NIST [SP 800-63B-4, customer experience](https://pages.nist.gov/800-63-4/sp800-63b/customer/) (quotes ISO 9241-11); GOV.UK [Start by learning user needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs); NN/g [Synthetic users](https://www.nngroup.com/articles/synthetic-users/) | usability depends on users, goals and context; start from data that exists; a simulated user proves nothing | `extras/checks/review/context.md` |
| NN/g [Flexibility and efficiency](https://www.nngroup.com/articles/flexibility-efficiency-heuristic/), [Severity ratings](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/), [Lower-literacy users](https://www.nngroup.com/articles/writing-for-lower-literacy-users/), [Older adults](https://www.nngroup.com/articles/usability-for-senior-citizens/); [Leiva and others, 2012](https://interruptions.net/literature/Leiva-MobileHCI12.pdf) | the four walkers; how often a problem hurts | `extras/checks/review/context.md`, `extras/checks/gate.md` |
| Baymard [Cart abandonment](https://baymard.com/blog/cart-abandonment-rate); NN/g [Mobile checkout](https://www.nngroup.com/articles/mobile-checkout-ux/) | Watch for: shops | `skills/design-engine/products/web/commerce.md` |
| SAP Fiori [element states](https://www.sap.com/design-system/fiori-design-web/v1-154/foundations/best-practices/ui-elements/ui-element-states), [multiple items](https://www.sap.com/design-system/fiori-design-web/v1-148/foundations/best-practices/global-patterns/messaging/processing-multiple-items), [drafts](https://www.sap.com/design-system/fiori-design-web/v1-84/foundations/best-practices/global-patterns/object-handling/draft-handling); Cloudscape [Disabled and read-only states](https://cloudscape.design/patterns/general/disabled-and-read-only-states/); [NIST IR 7804-1](https://nvlpubs.nist.gov/nistpubs/ir/2015/nist.ir.7804-1.pdf); SAFER guides [4](https://healthit.gov/wp-content/uploads/2025/06/SAFER-Guide-4.-High-Priorities-Final.pdf), [6](https://healthit.gov/wp-content/uploads/2025/01/Safer-Guide-6.-Patient-Identification-Final.pdf) | Watch for: work apps | `skills/design-engine/products/web/application.md` |
| Carbon [Data table](https://carbondesignsystem.com/components/data-table/usage/), read 2026-12-31; Salesforce [inline edit](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-inline-edit) and Power Apps [grid](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/the-power-apps-grid-control), from a research summary | row heights, row buttons resting during a bulk action; drafts until one Save; select-all and paging | `skills/design-engine/products/web/line-of-business.md` |
| Microsoft [Guidelines for human-AI interaction](https://www.microsoft.com/en-us/research/blog/guidelines-for-human-ai-interaction-design); NN/g [Generative-AI diary study](https://www.nngroup.com/articles/generative-ai-diary/) | Watch for: AI chat | `skills/design-engine/products/web/ai-chat.md` |
| Apple HIG [Launching](https://developer.apple.com/design/human-interface-guidelines/launching), [Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy), [Managing notifications](https://developer.apple.com/design/human-interface-guidelines/managing-notifications), [Settings](https://developer.apple.com/design/human-interface-guidelines/settings); Android [Core app quality](https://developer.android.com/docs/quality-guidelines/core-app-quality), [Permission vitals](https://developer.android.com/topic/performance/vitals/permissions), [Offline-first](https://developer.android.com/topic/architecture/data-layer/offline-first) | coming back, start, waiting, permissions, notifications, offline | `skills/design-engine/platforms/duties/mobile.md`, `skills/design-engine/platforms/duties/desktop.md` |
| Microsoft [Responsiveness](https://github.com/MicrosoftDocs/windows-dev-docs/blob/docs/hub/apps/develop/performance/responsive.md), [Targeting](https://github.com/MicrosoftDocs/windows-dev-docs/blob/docs/hub/apps/develop/input/guidelines-for-targeting.md), [App settings](https://github.com/MicrosoftDocs/windows-dev-docs/blob/docs/hub/apps/design/app-settings/guidelines-for-app-settings.md), [Best practices](https://github.com/MicrosoftDocs/windows-dev-docs/blob/docs/hub/apps/get-started/best-practices.md); GNOME [Save state](https://developer.gnome.org/documentation/tutorials/save-state.html), [Notifications](https://developer.gnome.org/hig/patterns/feedback/notifications.html); KDE [Status changes](https://develop.kde.org/hig/status_changes/) | the same rows on desktop | `skills/design-engine/platforms/duties/desktop.md` |
| W3C [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and its Understanding pages; web.dev [Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds), [Back/forward cache](https://web.dev/articles/bfcache), [PWA checklist](https://web.dev/articles/pwa-checklist) | web duties | `skills/design-engine/platforms/duties/web.md` |
| Google [Email sender guidelines](https://support.google.com/mail/answer/81126); Email Markup Consortium [2026 accessibility report](https://emailmarkup.org/en/reports/accessibility/2026/) | email duties | `extras/platforms/duties/email.md` |
| Apple HIG Branding and [WWDC26 session 251](https://developer.apple.com/videos/play/wwdc2026/251/); Material [Cross-platform adaptation](https://m2.material.io/design/platform-guidance/cross-platform-adaptation.html); [Fluent 2 principles](https://fluent2.microsoft.design/design-principles); [KDE HIG](https://develop.kde.org/hig/); GNOME HIG [UI styling](https://developer.gnome.org/hig/guidelines/ui-styling.html); NN/g [Consistency and standards](https://www.nngroup.com/articles/consistency-and-standards/) | an own style is allowed while familiar behavior stays | `extras/checks/review/look.md` |
| Studies of AI design review: [Duan and others, 2024](https://arxiv.org/abs/2403.13139), [Guerino and others, 2025](https://arxiv.org/abs/2506.16345), [Zhong and others, 2025](https://arxiv.org/abs/2507.02306); NN/g [Theory behind heuristic evaluations](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/theory-heuristic-evaluations/) | AI reviewers report problems that are not there, so a serious claim is checked at its source; several reviewers find more than one | `extras/intake/research.md`, `extras/checks/review/page.md` |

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

Every other value in an entry is `observed`: read off the brand's live site or an extraction, and unverified until Lock-in checks it (`extras/references/index.md` → Lock-in).

## Checks

- Packages were read as data from the npm registry and GitHub raw files. No package code was run.
- A value that two sources disagree on stays in the entry's Conflicts line until a check settles it.
