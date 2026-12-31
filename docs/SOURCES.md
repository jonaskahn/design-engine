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
| [Impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | the starting point of several ideas, worked out again in 5.4.5: next table; no text, code or file of theirs is in this repository |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | MIT | the same; its random draw and ready-made directions were never taken |
| [shadcn skill](https://ui.shadcn.com/docs/skills) | docs read, no code used | the idea of reading a project's real components with a command before designing (`skills/design-engine/scripts/project.mjs`) |
| [Android skills](https://developer.android.com/tools/agents/android-skills), [Expo Skills](https://docs.expo.dev/skills/), Xcode 27's agent skills *(secondary: [avanderlee.com](https://www.avanderlee.com/ai-development/using-xcode-27s-agent-skills-in-claude-codex-and-cursor/))* | no text used | pointers only, in the handoff and the native build files: they write the code, this skill decides the design. Read 2026-12-31; Apple's own page was not found |
| [caveman](https://github.com/JuliusBrussee/caveman) skill | Apache-2.0 | wording rules in `docs/STYLE.md`: the check before saving, what stays in full sentences; rewritten |

### Where an idea began, and what it is now

Read in both repositories on 2027-01-01 (Impeccable `98b3a9d`, Taste Skill `033b4aa`). A row stays for as long as somebody who knows the other project would see the relation. **Ours** in the last column means that the mechanism is another one; the aim may still be the same.

| began with | idea there | here since 5.4.5 | built on | now |
|---|---|---|---|---|
| Impeccable | a light path for small fixes | who else notices decides, read from the code: `project.mjs reach`, `modes/part.md` | our own test cases | ours |
| Impeccable | a budget for what a job loads, held by a check | the size of every job stands in `tests/loads.json`, so growth shows in each diff; limits stay | [performance budgets](https://web.dev/articles/performance-budgets-101) | related |
| Impeccable | what starts the skill comes first in the description | kept | [the host's own page](https://code.claude.com/docs/en/skills) | public practice |
| Impeccable | bolder, quieter, distill | one scope, `order`: what is seen first against what is needed first | none, our own | ours |
| Impeccable | polish before shipping | sorted by "can we still fix it tomorrow?" | none, our own | ours |
| Impeccable | hardening with difficult input | promises made untrue; edges read from the project's own data (`project.mjs edges`) | none, our own | related |
| Impeccable | variants of a part | bets on how people use it; the kind of bet says what may change | none, our own | related |
| Impeccable | extract and unify | a difference stays only as a true sentence | [interface inventory](https://bradfrost.com/blog/post/interface-inventory/) | related |
| Impeccable | a review that knows the last one | no second review at all: a finding becomes a test that belongs to the screen, and whoever works there later tries it (`modes/review.md` → Kept tests) | [NN/g, independent evaluators](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/theory-heuristic-evaluations/) | related |
| Impeccable | a design file that drifts from the code; the scanner's off-token findings | both ways; the count decides which side looks behind, and an old name with one likely new one is told as moved (`agree`, `design-behind`). The nearest relation left: both look for names in the file that the code no longer has | none, our own | related |
| Impeccable | a broken screenshot stops the review | a proof named before: one thing only this screen shows | none, our own | related |
| Impeccable | first minutes of an app | a ledger: no ask above its gift | [Apple, Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding) | related |
| Impeccable | light or dark from the scene | the person's own setting; fixed only where nobody can choose | [NN/g, dark mode](https://www.nngroup.com/articles/dark-mode/) | ours |
| Impeccable | a check after each edit | gone; `--changed` once after a round of edits | none, our own | gone |
| Impeccable | style rules of its detector: nested cards, grid ground, hairline with shadow, cream page and others | eleven notes left the scanner; the one-sided stripe, off-token values and general tells stay | our accuracy readings | related |
| Impeccable | readings of the subject's world; the obvious one refused | people who make the same comparison without reading; what the category word gave is struck out of each reading, and only a fact fills the gap. Both allow one familiar option | none, our own | related |
| Impeccable | users of a fixed kind walk through a screen | no kinds: one fact of the project, set at the step it changes; at the end the task is told back and compared with what is true (`extras/checks/review/context.md` → Occasions) | [AHRQ, teach-back](https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html), [NN/g, two gulfs](https://www.nngroup.com/articles/two-ux-gulfs-evaluation-execution/) | related |
| Taste Skill | tasks of a dashboard with a hard case for each | seven comparisons, found by finishing one sentence | our twelve example apps: nearly every signature drew one | related |
| Taste Skill | one thing leads the first screen; options differ in it | an option answers another question first, tried by covering the rest | none, our own | related |
| Taste Skill | note the first ideas, refuse sameness | the category test, and our own habits counted (`evals/variety/habits.mjs`) | our twelve example apps | related |
| Taste Skill | zero, missing, old and pending kept apart | eight states of knowledge, and what may rest on each | [UK Analysis Function, symbols](https://analysisfunction.civilservice.gov.uk/policy-store/symbols-in-tables-definitions-and-help/) | related |
| Taste Skill | both sides of a move, the neighbours of a change | what is true after the tap, and who notices | [feedforward, 2013](https://documentserver.uhasselt.be/handle/1942/14759) | related |
| Taste Skill | chart and rate rules | the comparison picks the chart; a rate the reader can work out again | [UK Analysis Function, charts](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/), [natural frequencies, 2000](https://pubmed.ncbi.nlm.nih.gov/11188724/) | related |
| Taste Skill | words for unknown and partly failed | certain, open, safe; the code says if a second try does harm | [idempotency key, IETF draft](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header-05) | related |
| Taste Skill | text on a picture at its worst place | word by word, from the pixels next to the letters (`extras/scripts/probe/words.mjs`) | [WCAG technique G18](https://www.w3.org/WAI/WCAG22/Techniques/general/G18.html) | ours |
| Taste Skill | covered controls, script errors, large text on a small screen | the checks stay as they were | [Playwright, receives events](https://playwright.dev/docs/actionability), WCAG 1.4.4, 1.4.10, [F110](https://www.w3.org/WAI/WCAG22/Techniques/failures/F110) | related |
| Taste Skill | a rule against one habit breeds the next | the place stays empty until somebody needs it, and then what is already there takes over (`rules/anti-slop.md` → Empty places) | none, our own | related |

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

Read on 2026-12-22 for the review levels, the Use line and the occasions of the task walk (walkers until 5.4.4), the contract files, the look questions and the research rules. The occasions, the four look questions and the level table are this skill's own grouping of these sources; none of them tests it as a set.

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
