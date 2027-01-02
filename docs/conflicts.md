# Rule conflicts settled

C1 to C24 were settled in 3.2.0, C25 to C46 in 3.3 and 3.4, C47 and C48 in 4.0.0, C49 to C52 in 4.0.1, C53 in 4.0.2, C54 in 4.0.3, C55 in 4.1.0, C56 in 4.1.1, C57 and C58 in 4.2.0, C59 to C62 in 4.3.0, C63 to C67 in 4.4.0, C68 to C72 in 5.0.0, C73 to C75 in 5.0.1, C76 and C77 in 5.1.0, C78 to C80 in 5.3.0, C81 to C85 in 5.4.3, C86 to C88 in 5.4.4, C89 to C93 in 5.4.5, C94 to C98 in 5.4.7, C99 and later after 5.4.7. Each row: what disagreed, the ruling, and the one file that now holds it. Other files cite that home and never restate it. Paths from the skill root of the full edition (`skills/design-engine/` with `extras/` inside).

| # | conflict | ruling | home |
|---|---|---|---|
| C1 | macOS target: 44 pt or 28/20 pt | 44 pt is a touch floor; pointer platforms use their own minimum | `rules/usability.md` → UX-F1 |
| C2 | iOS 44 pt floor vs "never below 28" | 44 × 44 pt touch floor wins | `rules/usability.md` → UX-F1 |
| C3 | web probe tested 24 px only | 24 CSS px fine pointer, 44 CSS px coarse pointer (`TARGET.coarse`); inline links exempt | `rules/usability.md` → UX-F1 |
| C4 | default accent fails 4.5:1 | contrast floor wins; accent as text takes a darker shade; system tint stays for fills with no text | `rules/base.md` → Floors |
| C5 | "large text" defined three ways | WCAG: 18 pt, or 14 pt bold (24 or 18.66 CSS px) | `rules/base.md` → Floors |
| C6 | iOS primary action count | at most one `.prominent` action per toolbar | `platforms/ios/look.md` rule 6 |
| C7 | macOS Empty Trash default vs UX-H7 | platform exception written into UX-H7 | `rules/usability.md` → UX-H7 |
| C8 | existing-logic conflict: P0 or P1 | P1; one severity table | `checks/quick-check.md` → Severity |
| C9 | pass rule vs reviewer P1 vs loop limit | one loop table, at most two loops; Floor, Hard, P0 fixed past it | `checks/quick-check.md` → Fix loop |
| C10 | stack threshold restated in the gate | one home | `rules/base.md` → Tiers |
| C11 | component sheet had no review owner | per-component review owns it (gate step 4b) | `extras/checks/review/component.md` |
| C12 | router lists missed files the modes call | load batches follow the mode files; tests check that every cited file loads and that no file is unreachable | `SKILL.md` → Load batches, later stages in each mode file → Load |
| C13 | routing-question cap vs kind Ask lines | every decision line counts toward four, Market and kind Ask lines included | `intake/request.md` → Turns |
| C14 | palette option count | always 2–3, one **Recommended** | `direction/palette.md` |
| C15 | look question asked three ways | one question | `intake/look.md` |
| C16 | user store "not a level" vs outranking files | memory and saved taste set **Recommended** only; a newer data file (trends, market, reference, fact) replaces the built-in one of its kind | `rules/base.md` → Precedence |
| C17 | `[suggested]` meaning, and silent defaults in a chat | applied without the user's answer: in a chat only after the skipped line came back once as a statement; silently only when unattended. "You choose" is `[delegated]` | `rules/base.md` → Origin tags |
| C18 | streaming granularity | whole words or lines | `elements/motion.md` |
| C19 | Bold motion ceiling (a usual level since C51) | one home | `elements/motion.md` |
| C20 | motion numbers outside the MOTION table | web durations live in the scanner tables (`MOTION.web`), written out for hosts without scripts by `scripts/numbers.mjs` | `rules/numbers.md` |
| C21 | platform icon leak: Hard or ◐ | Hard (idiom leakage) | `rules/anti-slop.md` → Hard tells |
| C22 | Notion reference: emoji in UI | a reference never lifts a Hard tell; entry names the compliant equivalent | `extras/references/index.md` → Choose |
| C23 | Raycast reference: window blur everywhere | same rule: system material on macOS and Windows, solid elsewhere | `extras/references/index.md` → Choose |
| C24 | brand files claimed OS tokens | look numbers live only in the platform files and their `.tokens.json`; duty numbers in `platforms/duties/*.md` | repo `docs/platform-defaults.md` |
| C25 | contract finding that blocks a task: P0 or P1 | contract findings rank by the contract's own line on every app type: blocks a task or breaks a Floor or Hard rule, P0; slows a top task, P1; else P2 | `platforms/duties/all.md` → Judging |
| C26 | `P1` to `P18` named principles as well as severities | P0 to P3 mean severity only; laws and perception rows cite `UX-*` ids | `checks/quick-check.md` → Severity |
| C27 | who judges at each review level told three ways | one table for what runs, one for who runs | `extras/checks/review/context.md` → Level, `extras/checks/review/page.md` → When |
| C28 | component review "web only", but run on email and native | web in both tiers, email in the context tier, native not at all | `extras/checks/review/component.md` |
| C29 | native previews failed the web padding, text and line-length numbers | a native part keeps its platform's metrics; only content on the edge is Hard | `rules/comfort.md` → Levels, `extras/scripts/probe/README.md` → Checks |
| C30 | pointer target on macOS, Windows, GNOME, KDE: the web's 24 or the platform's own | macOS 20; the others publish none, so WCAG's 24 | `platforms/duties/desktop.md`, `TARGET` |
| C31 | WCAG 2.5.8 spacing allowed by UX-F1, failed by the probe | the probe tests the spacing; web, fine pointer only | `rules/usability.md` → UX-F1 |
| C32 | a bare `slop-ok` hid a Hard rule | a Hard rule needs its reason in the comment | `checks/quick-check.md` → 1. Scan |
| C33 | scroll-tied rotation and parallax: banned in one file, offered in another | banned; a chart or pinned media may follow the scroll | `elements/motion.md` → Eye comfort |
| C34 | default web and email look, or a direction pick | the pick wins; the default look applies only when none runs | `intake/look.md` → Look question |
| C35 | email column and button: fixed 600 px or fluid, table button or styled link | fluid up to 600 px with a fixed table for classic Outlook; a link styled as a button | `extras/platforms/email/look.md` → Layout |
| C36 | `tune · color` could reopen the look | only `reshape`, or the user naming the look, reopens it | `intake/look.md` |
| C37 | Market line in every run, or only when unsettled | new design and unsettled reshape; in `tune` only for a market-bound part | `intake/request.md` → Turns |
| C38 | `planned`: no file yet, or an old screen after a reshape | both; a screen already in code keeps its content and flow | `delivery/design-md.md` → Status values, `modes/scopes.md` → New screen |
| C39 | primary button filled with `accent`, three sets of role names | `primary` with `on-primary`; one role list | `direction/palette.md` → Build |
| C40 | a review that "writes nothing" left probe files in the project | spec and output go in a temp folder | `extras/checks/verify.md` → Probe |
| C41 | OS files tagged as duties some rules that no contract row holds (GNOME easing, KDE shortcut form and line length, the Windows focus ring's drawing) | only the duty is tagged; the rest is idiom | `platforms/duties/all.md`, each OS file → Default rules |
| C42 | control metrics as floors under a custom look | no: contract floors stay, metrics belong to the native look | `platforms/duties/all.md` → Rule |
| C43 | taste in memory shifted the creative range, though the store only recommends | one step at most, never to Bold on its own, said in the Range line | `direction/brief.md` → Start from the surface |
| C44 | AI chat: confirm every outside action, or offer undo | as UX-H7: confirm what cannot be undone, undo for the rest | `rules/usability.md` → UX-H7 |
| C45 | skipped pilot: write the library or not | the handoff only; files when the user asks. The library of files is its own choice, never part of "docs" by itself | `modes/sketch.md` → Design-only |
| C46 | a reshape's pilot over a confirmed DESIGN.md | the confirmed file stays; brief and bundle wait in `previews/direction.md` | `modes/reshape.md` → Pilot and library |
| C47 | every run wrote a DESIGN.md, a library and a prompt, or only what was asked | only the chosen outputs; unclear: asked before the work, clear: offered once at the end; the HTML mockup is optional and last | `intake/host.md` → Output |
| C48 | core and extras: who owns a rule both need | core owns it, extras cite it; core names `extras/` in one line of `SKILL.md` only | `extras/index.md` |
| C49 | no subagents: fewer checks, or the same ones | the same reviewers and cross-check as passes in the main chat; the level is picked the same way as with subagents; heavy runs there too, and only a missing web makes it medium | `extras/checks/review/fallbacks.md` |
| C50 | a subagent that fails: no subagents, or a retry | what it found with evidence stays, the steps it left open run in this chat, and the report names them | `extras/checks/review/page.md` → Failed subagent |
| C51 | levels of range, density, icons, motion and review: fixed by a table, or by context | the tables are starting points; confident: picked and said; unsure: one question; heavy review waits for a yes; replaces the limits in C19 and C43; tiers, severity, precedence and evidence stay fixed | `intake/questions.md` → Levels |
| C52 | core said it has no review levels | short and complete, by context; light, medium and heavy stay in extras | `checks/quick-check.md` → Review level |
| C53 | email: core or extras | extras only; core names it as an extra and holds no rule for it; where a core step differs for email, the email file wins | `extras/products/email.md` → Changes to the core steps |
| C54 | called by another skill: unattended (nothing locks), or a user who answers | the user answers through the caller: questions go back, their confirmation locks, the outputs and places in the brief win; unattended stays for runs nobody can answer | `intake/host.md` → Called by another skill |
| C55 | heavy research: three agents with 4 pages each, or as many as needed | one agent per open question; 20 web searches at most in the whole run, checks included | `extras/intake/research.md` → Heavy research |
| C56 | iPad: "no hover", or pointer support | touch is the main input, so nothing is on hover alone; the system's pointer effects apply when a mouse or trackpad is connected | `platforms/ios/look.md` → UX conventions |
| C57 | a fix at the source also changes a neighbour: ask first, or go ahead | go ahead when the neighbour only gets back a style the project already wrote for it, and name it; ask when a look somebody chose would change | `modes/tune.md` → Fix the source first; short form in `modes/part.md` → Steps |
| C58 | a small fix follows the whole `tune` route, or a lighter one | its own route, `part`, as long as nobody else notices the change; the code says who does (`project.mjs reach`). Something is missing or the reach is wanted: `tune` | `modes/part.md` → Where it ends |
| C59 | the plugin has the full edition on disk, but is called core | a middle way: extra platforms, email and references load; reviews, probe, library, market notes and store stay with the full edition | `extras/index.md` → Plugin |
| C60 | kinds and flows: extras or core | core: what is designed for is core, how deeply it is checked is extras | `products/index.md` |
| C61 | a device with no profile: "not supported", or the closest profile | neither: six questions, rules borrowed only where the answers match, every number with a source | `products/unknown-device.md` |
| C62 | missing values: em dash (Data views), or a word | both are fine when the meaning is named; what nobody knows never looks known, and an action on it waits or names the gap | `elements/components.md` → Honest data |
| C63 | options for work tools: vary hue, type and shape only, or the screen itself | at least two of three answer a different question first; navigation, forms, tables and dialogs are the same in all (`UX-H12` stays) | `direction/first-view.md` → First answer |
| C64 | the obvious idea: banned, or fine | what the category word alone gives is written down; a fact of the brief replaces it. One option of three may keep it; never by lot | `direction/plan-check.md` → Category test |
| C65 | a review "writes nothing", or keeps a list for the next one | after a yes it keeps tests that somebody else can try again; whoever works on the screen later tries them in the failure walk | `modes/review.md` → 6. Kept tests |
| C66 | "score this": a review route that gave no score | no score, grade or percentage: it changes from run to run; open findings and kept tests that are not good | `modes/review.md` → 6. Kept tests |
| C67 | "make it bolder" or "too busy": a small change, or a redesign | one scope of `tune` for all of them, `order`: what is seen first against what is needed first, one part moves; `reshape · screen` when it leaves its sister screens, `reshape` for the product | `intake/request.md` → Plain words, `direction/order.md` |
| C68 | an automatic check after each edit: useful net, or noise | noise: a half-finished edit is judged, one alert in four is false. Gone in 5.4.5; `--changed` once after a round of edits, new lines apart from old ones | `checks/quick-check.md` → 1. Scan |
| C69 | the scanner in doubt: report, or stay quiet | quiet for list rows, joined boxes, drawn shapes and parts that may name themselves; the visual pass judges them, the rule text is unchanged | `docs/checks.md` |
| C70 | a page inside another app: the web profile, or the host's rules | the host draws frame, colors and depth; the web profile keeps its floors and duties only | `products/hosted-app.md` |
| C71 | TV focus: Apple avoids a pointer, Google asks for one | each its own; the arrows reach everything on both | `platforms/tv/look.md` → Where they differ |
| C72 | game art: free, or under the design rules | the world is the game's own; menus, text floors, input and subtitles are not | `products/game.md` → Two layers |
| C73 | a thin line on one side: Hard, or fine | Soft in a border color, because good products use it and nobody is harmed; a stripe over 1px or in the accent color stays Hard; `borders: strict` makes all of them Hard | `rules/anti-slop.md` → Hard tells 1 |
| C74 | one font family: a tell, or normal | a tell on marketing and personal sites only; tools and native apps read better with one | `rules/anti-slop.md` → Typography |
| C75 | noun titles: banned, or fine | fine as the title of a screen, where people look for a place; headings inside marketing, help and long pages say something | `elements/copy.md` → Headings and labels |
| C76 | buttons start with a verb, or follow the language | verb and object everywhere; the form is the one buttons have in the target language | `elements/copy.md` → Actions |
| C77 | a color that DESIGN.md does not list is an error, or DESIGN.md may be behind the code | the count decides: used 5 times in 3 files or more, DESIGN.md looks behind and is named once; less, a slip on its line. Never counted; the user says which side is right | `docs/checks.md`, `intake/project.md` → Facts first |
| C78 | the market: always asked on a new design, or only when it matters | asked when money, addresses, law, script or language depend on it; else stated in one line, tagged `[suggested]`, and the user can change it | `intake/request.md` → Market signals |
| C79 | direction cards: text only, or a picture | a new app's main screen: three gray first views, the recommended one in color too (since 5.4.3); else a small sample of the recommended one. Always with a line that color pulls the choice; full sample pages only when asked | `direction/first-view.md` → Drafts, `direction/pick.md` → Show and ask |
| C80 | a PRODUCT.md from another skill: follow it, or ignore it | read for facts about users and brand; DESIGN.md and the user win; never changed | `intake/project.md` → Someone else's PRODUCT.md |
| C81 | a web tool used all day: Safe skin, or its own face | starts at Distinct. Daily use lowers motion, not color, type or drawn data; navigation, forms and dialogs stay plain. Replaces the Safe skin of C51 for web apps; native, money, health and public offices stay Safe, because there the system or trust decides | `direction/brief.md` → Start from the surface |
| C82 | a list of banned hues (teal, cyan, emerald), or any hue | the fault is an accent nobody gave a job, not its name; gradients, neon, cream with clay and untouched kit palettes stay tells | `direction/palette.md` → Color jobs, `rules/anti-slop.md` → Color |
| C83 | the lead in one corner and the signature, tiny, in another; "visible in the first viewport" is enough | on a screen with a comparison they are one thing: the signature shows the deciding value, whole at every width, before the buttons | `direction/first-view.md` → Deciding value |
| C84 | the signature is an object from the subject, or the obvious object is everybody's idea | the signature draws the comparison, in shapes of the subject: cover the numbers, and the answer can still be seen. An object does it only when it compares by itself; the familiar one stays allowed in one of three options | `direction/brief.md` → Rules, `direction/plan-check.md` → Category test |
| C85 | a weak look is a P2 that gets listed, or a reason to repair | six written answers from the picture alone; one that doesn't match the brief is P1 at the pilot, two loops at most, then shown as open; P2 later; never against a locked look | `checks/quick-check.md` → Look check |
| C86 | the bar repeats the main button, or one main button per view | the bar is no region of its own: one filled button in view, the bar repeats the action as a text link or an outline; an Android FAB counts as the one | `rules/usability.md` → UX-S1 |
| C87 | an oversized headline is a tell, or the headline must lead | size alone is no tell; the headline is at least `LEAD.headline` × the largest section heading at every width, and a picture or the product may still lead | `rules/website-tells.md` → First view of a page |
| C88 | the picture everybody expects of a place, or never the familiar | the postcard counts as what the word alone gives: one option of three may use it, and the reply names it "the familiar one" | `direction/plan-check.md` → Category test |
| C89 | light or dark: from the look, from the scene of use, or from the person | from the person: the web follows the device's setting and offers a switch, as native apps do; one fixed theme only where nobody can choose, or pictures are judged on a dark surround | `direction/pick.md` → Build bundles |
| C90 | text on a picture: the average behind it, its weakest part, or the letters | the letters: each word by the pixels next to it, the worst letter decides the word; a bright spot between two lines spoils nothing | `extras/scripts/probe/words.mjs` |
| C91 | is it the right screen: signs of a wrong one, or a proof | a proof named before, one thing only this screen shows; signs only where no proof is named | `extras/scripts/probe/picture.mjs`, `checks/quick-check.md` → 2. Look |
| C92 | an unknown payment: offer another try, or none | the code decides: a request that may run twice and count once gets a button, any other gets none, but where to look | `elements/copy.md` → Hard moments |
| C93 | a percentage or a count | the count leads, the rate follows with its base; under 100 cases no percentage alone | `elements/charts.md` → Counts before rates |
| C94 | a look the request names: a style label that doesn't count, or an order | an order: its own line in the brief, five things seen or touched, a test at the end; the three options are readings of that word. A mood nobody asked for is still no fact | `direction/character.md` → Named look |
| C95 | the signature draws the comparison, but a tool for making has none | then the instrument carries it: the one control hands return to. Bars, back and forms stay plain | `direction/character.md` → The tool in the hand |
| C96 | an order for a finished app, and nobody to answer: decide and go on, or stop | stop, with the drafts, the recommended one and the question ready. Only the user's yes or their "you choose" goes on | `rules/base.md` → Unattended |
| C97 | "an alternative to X": copy its look, or guess its features | neither: what people do there, in three groups the user can move; the look is another question | `intake/questions.md` → A product to replace |
| C98 | the stress test: only for people's or live data, or for every app that saves | also where something is kept, recorded or sent: a camera, an editor, a form of several steps | `modes/sketch.md` → Load |
| C99 | a custom look: may navigation move | it stays where people expect it unless the user picked another place; the other idioms are free | `checks/quick-check.md` → Free and fixed |
| C100 | motion as the only signature at Safe and Distinct | no: their one signature is visual and shows the deciding value; only Bold adds a motion one | `direction/brief.md` → Range |
| C101 | under 100 cases: the count alone (charts), or a percentage beside it (C93) | C93 stands: a percentage only beside its count | `elements/charts.md` → Counts before rates |
| C102 | Android target floor, and smaller pointer-only controls in a window | both, as one rule: 48 dp, except an extra control for the pointer alone in a desktop window | `rules/usability.md` → UX-F1 |
| C103 | a glyph outside the icon level: P1, or P2 like a missing one | P2, in the one severity table | `checks/quick-check.md` → Severity |
| C104 | reshape asks for depth after the redesign question did | once; the lightest step is `tune`, not a depth | `modes/reshape.md` → Route in one question |
| C105 | a small fix that other screens would notice: stay quiet, or ask (C57) | ask once when a look somebody chose would change; nobody to answer: this part alone | `modes/tune.md` → Fix the source first |
| C106 | who lifts a Hard rule: only the user's words (tiers, gate), or a locked design too (severity) | both; the record says `user` or `locked` | `rules/base.md` → Tiers |
| C107 | an unconventional skeleton: always Hard (UX-H12), or by look (Hard tell 5) | always; only foreign platform parts depend on the look | `rules/usability.md` → UX-H12 |
| C108 | an empty value in a description list: em dash, or never a bare dash | words, or a dash that the list explains (C62) | `elements/components.md` → Honest data |
| C109 | Flutter: every part an imitation, or Material official in part | official in part through `material_ui`, imitation elsewhere | `platforms/multi-target.md` → Who draws the control? |
| C110 | smallest web text: 12px (default look), or 11 at compact (`COMFORT`) | the density level decides | `rules/numbers.md` |
| C111 | native bundle 1 recommended at once, or after the gray drafts | after the drafts where there are any | `direction/first-view.md` → Drafts |
| C112 | "never pick for the user", and "you choose" | never unasked; "you choose" is an answer | `intake/questions.md` → Skipped or "you choose" |
| C113 | palettes: always 2–3 (C14), and a fourth direction at Bold | 2–3, plus the outlier at Bold | `direction/brief.md` → Range |
| C114 | one simulator command with two proof marks | one list, one mark: the more careful one until somebody runs it | `platforms/duties/mobile.md` → Look at it |
| C115 | offering reviewers: in a question, or in one line without waiting | in a question you ask anyway, and the work goes on | `intake/host.md` |
| C116 | the avoid list bans every one-sided border; C73 allows a thin divider | it bans the accent stripe | `rules/anti-slop.md` → Hard tells |
| C117 | native targets "use the platform's gallery", web gets a page; a project with its own framework got a copy in HTML | two forms of one page: native when a framework is found or named, HTML otherwise. The user picks at the final decision, mockups stay HTML | `extras/elements/component-page.md` → Native or HTML |
| C118 | a part is missing: reuse what is there, or write it | five steps, the first that fits: own, kit, built in, trusted library with a yes, build | `intake/project.md` → Facts first, in depth `extras/elements/part-sources.md` |

Also settled: one notation for unverified facts (✓ · *(secondary)* · ◌, `[knowledge]` retired); market notes are precedence level 6; email has a gate section and a probe spec.
