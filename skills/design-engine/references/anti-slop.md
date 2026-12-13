# Anti-Slop

A tell is a default nobody chose. Models regress to the median of their training data, so unprompted output drifts toward the same few looks. Banning one look only moves the model to the next median, so a ban list alone never holds. Anti-slop here is a loop with five parts:

1. **Brief, in two stages.** A stub at Ground, before any option is offered: the subject's world, the defaults rejected for this product, and the readings the direction bundles grow from ([Brief stub](#brief-stub)). The full brief before the pilot: signatures per range, the silhouette, and where boldness goes ([The design brief](#the-design-brief)).
2. **Plan check.** Check the direction against the tiers and catalog below before anything is built ([The plan check](#the-plan-check)).
3. **Rendered gate.** After the pilot and after every build, scan the code and look at the screenshots ([slop-gate.md](slop-gate.md)).
4. **Ledger.** Record the signature, the rejected defaults, and every deliberate exception in DESIGN.md, so later sessions and subagents don't slide back ([Where the result goes](#where-the-result-goes)).
5. **Copy.** Words are held to the same standard as pixels ([copy.md](copy.md)).

Tell-free is half the job. Whether the screen is self-evident, scannable, and forgiving is checked by the UX rules in [ux-principles.md](ux-principles.md), which share these tiers and the same gate. The two never fight over the same layer: the skeleton follows convention, composition and skin carry the product (`ux-principles.md` §1).

## Tiers

| tier | rule | lifted by |
|---|---|---|
| **Floor** | never shipped: the `SKILL.md` hard floors, including the accessibility floor (`UX-F1`, `UX-F2`) and false persuasion (`UX-F3`) | nothing. A request gets the closest compliant version plus one line on why. |
| **Hard** | never shipped: the Hard tells below and the `UX-H*` rules | an explicit user instruction naming that pattern for this project; nothing else. A reference, the catalog, the ledger, or "it looked better" never lifts one. |
| **Soft** | off by default: the catalog below and the `UX-S*` rules | any level above catalog default in the `SKILL.md` precedence (user, locked design, active platform profile, chosen reference), or a reason in the brief tied to the subject. Record it under Deliberate exceptions. Platform-profile patterns need no record. |
| **Stack** | individually fine | In one viewport, fail at 3 different unrecorded soft tells (4 on Bold, `creativity.md` §1). Record each intentional exception. |

**A locked design that already contains a Hard tell** keeps it where it is: a `tune` never restyles outside its scope. New components don't adopt it. Report it once in Build Notes with the fix as an option, marked **Recommended**. When the user keeps it, record it as a deliberate exception with `source: locked`.

## Hard tells

**1. One-sided borders.** A border runs on all four sides or not at all. Two scanner ids, so a project can relax one without the other:

- `one-sided-accent`: a stripe thicker than 1px on one or two sides of a card, callout, alert, quote, list row, nav item, tab, or section; an inset single-side shadow used the same way (`inset 4px 0 0`, `inset 0 -2px 0`); a pseudo-element bar pinned to one edge; a colored underline under a heading or the active tab drawn as a border.
- `one-sided-divider`: a decorative 1px rule on one side, such as `border-b` under a header or `border-top: 1px` as a flourish. `Borders: structural` (default) allows functional row separators in tables, lists and menus (`tr`, `td`, `li`, `divide-y`). `Borders: strict` makes these authored separators Hard too. Use zebra tint, tonal hover or spacing instead. Keep platform-drawn separators such as iOS inset grouped lists or Adwaita boxed lists in either mode. A memory of “Never: one-sided borders, including row dividers” makes strict **Recommended** for new projects; show it with the direction, never change a lock.

Instead: spacing and grouping; a tonal surface change (header or sidebar one step off the canvas); a full 1px border around the whole container; a tinted background or a leading icon for status; type weight or a selected-state fill for the active item (a tonal pill, not an underline). Text underlines on links are not borders.

Exceptions: platform components that draw their own separators or indicators (inset-grouped lists on Apple, `AdwPreferencesGroup` boxed lists, Kirigami `FormCard`, WinUI `NavigationView` selection, the M3 tab indicator) stay as the system draws them. Use the component and never hand-draw an imitation. Both ids lift only on an explicit user instruction, like every Hard tell.

**2. Emoji as icons or bullets.** Use the platform icon set or the project's own set. Emoji that are user content (chat messages, reactions, a user's own labels) are not icons.

**3. Invented proof.** Testimonials, customer logos, avatars, star ratings, user counts, and performance claims that the user did not supply. This is also a hard floor in `SKILL.md`. Missing proof stays `[needs real data]`.

**4. Content hidden at rest.** Anything that stays at `opacity: 0` or off-screen when the reveal script, timeline, or observer fails.

**5. Idiom leakage between platforms.** A FAB or Android top bar on iOS, a hamburger or bottom tabs on macOS, traffic lights or centered titles on Windows, iOS chevrons and sheets on Android, a menubar on GNOME, dialog buttons hand-ordered against the platform (`## UX conventions` in each profile). Inside one platform, the same rule covers an unconventional skeleton for a standard task that the user did not pick (`UX-H12`): the skill may offer a departure as an option, never introduce one.

**6. Wrong glass.** Liquid Glass on Apple content layers (cards, list rows), glass stacked on glass, and fake glass (blur plus a white hairline) on any non-Apple target.

**7. Manipulative patterns** (`UX-H9`). Confirmshaming decline copy ("No thanks, I like paying full price"), cancellation harder than sign-up, trick wording and double negatives on choices, nags that can't be dismissed for good. The false ones (fake timers, invented scarcity or activity, late costs, pre-checked consent, disguised ads) are not tells at all: they are a floor (`UX-F3`).

**8. Mixed icon sets.** Two icon sets in one product, for example a Heroicons toolbar beside Phosphor menus (`mixed-icon-sets`). One set, one stroke system, per project (`iconography.md` §2). Icons that native controls draw themselves, third-party logos used per their guidelines, flags, and file-type artwork don't count.

## Next defaults

When a default is rejected, the model reaches for the next most likely one. Name the next default in the brief stub too, and skip it unless the subject asks for it.

| rejected | the next default it slides to | instead |
|---|---|---|
| purple → blue gradient | teal, cyan, or emerald accent; cream and terracotta | a hue from the subject (`palette.md` §2) |
| Inter everywhere | Space Grotesk, Geist, Instrument Serif, Fraunces, Google Sans Flex | faces picked by role for this brief, or the platform's system face |
| centered hero + pill + two buttons | left-aligned split hero with a tilted product screenshot; broadsheet hairlines | a hero built from the subject's own artifact (`layouts/index.md` → Grounding the hero) |
| three icon cards | bento grid; numbered 01/02/03 rows | let content length set the structure, often prose or a real list |
| glass navbar | solid bar with a bottom hairline | a solid bar one tonal step off the canvas, no rule |
| left-stripe callout | top stripe; thick underline under the title | a tinted surface, a full border, or a leading status icon |
| rounded-2xl + shadow-lg | zero radius and hard offset shadows (wave 3) | the platform's or brand's shape scale |
| dark neon on near-black | near-black with one acid-green or vermilion accent | a theme strategy chosen for the audience (`shared-intake.md`) |
| fade-up on every section | scroll-driven reveal on every section; staggered load cascade | native motion plus at most one orchestrated moment (`motion.md`) |
| "Elevate your workflow" | "Built for teams who…", "Finally, a…" | the user's own words for what it does (`copy.md`) |

## Generations

Slop moves. Once a look is widely mocked, models drift to the next median, and the "escape" from the last wave becomes the next tell. Three waves are visible as of late 2026:

| wave | look | typical source |
|---|---|---|
| 1 · "2022 look" | purple-to-blue gradients, glass panels, neon glow, sparkle icons | all models, early tools |
| 2 · "paper editorial" | cream/beige paper, terracotta or clay accent, oversized italic serif headline, tiny `01` labels, kicker eyebrows, broadsheet hairlines | most common in Claude-family output (it mirrors Anthropic's own brand; see `brands/anthropic.md`) |
| 3 · "neo-brutal" | bold black borders, hard offset shadows, sticker badges, tilted stamps, marker-font annotations | most common in GPT/Codex-family output |

Escaping one wave by jumping to another is not a fix. Ground the direction in the subject instead. The trend check (`trends.md`) watches for the next wave forming: what most trend lists push is added to a run's Rejected line, and promoting it into this table is a release decision. Some tells are model-specific (noted with *most common in* below). Use those tags to check harder for your own family's habits, not to excuse the others.

## Catalog of soft tells

**Color**
- purple or indigo to blue gradients; gradient headline text (`bg-clip-text`); glowing blur blobs
- neon cyan or violet on near-black with glowing card borders; dark-only as a reflex
- the second-generation "tasteful" defaults: warm cream or beige with a terracotta or soft-gold accent; near-black with one acid-green or vermilion accent; an emerald fallback accent
- untouched shadcn or Tailwind default palettes, or any palette not traced to a source per `palette.md`; muted gray text below 4.5:1
- a teal or cyan default accent, the next reflex after purple

**Typography**
- one family for everything with no pairing (Inter or the system stack)
- the free-font set used as a reflex: Space Grotesk, Space Mono, Geist, Instrument Serif, Fraunces, Plus Jakarta Sans, DM Sans, Manrope, Poppins
- Inter as the stand-in for every proprietary brand face; use the reference's own open fallback instead
- one italic, serif, or accent-colored word inside a sans headline
- tracked all-caps eyebrow over every section; monospace labels and `A · B · C` meta strings as decoration
- a font declared in CSS but never loaded
- an oversized hero headline with crushed negative tracking past the type designer's intent; display weight 700+ by reflex (restrained weights are the norm on well-regarded sites)
- heading stragglers and one-word last lines (use `text-wrap: balance` on headings, `pretty` on body)
- undersized web UI text: footers, legal copy, and labels set smaller than the project's density level allows (`comfort.md`; the scanner's `small-text` measures it; native targets follow their profile's type ramp, where small captions are correct)
- fake handwriting: marker-font asides, scribbled arrows, circled words, "psst!" notes

**Layout**
- centered hero with a pill badge above the headline and two buttons below
- the stock sequence: hero, logo strip, three feature cards, stats, testimonials, three-tier pricing with a "most popular" ring, FAQ, CTA band, four-column footer. Each of these sections appears on only a minority of well-regarded pages, so include one only when the product has that content.
- bento grids by reflex; decorative "01 / 02 / 03" numbering; everything centered
- uniform padding and radius on every element (every section `py-24`); newspaper-hairline "broadsheet" styling
- the hero metric layout: big number, small label, row of supporting stats, gradient accent
- nested cards: a card inside a card inside a card
- decorative grid-line or graph-paper backgrounds on pages that aren't canvases (*most common in* Codex)
- reflex masonry for content that all shares one aspect ratio

**Components**
- `rounded-2xl` plus `shadow-lg` on everything; glass and `backdrop-blur` navbars by reflex
- icons inside rounded-square tiles; pill buttons with a permanent trailing arrow
- fake window dots and terminal mockups; stock spotlight, beam, marquee, or meteor effects
- dot-grid or noise-grain backgrounds with no purpose; missing focus states
- ghost cards: a 1px hairline plus a wide, soft drop shadow on the same element (*most common in* GPT/Codex)
- hard offset shadows, thick black borders, sticker badges and tilted stamps (wave 3)
- a thick colored border on a heavily rounded element; over-rounding (a 32–44px radius on small cards) (*most common in* Codex)
- repeating-gradient stripes as texture; jagged organic `clip-path` masks; photos buried under a 90%+ color wash
- shape-assembled placeholder illustrations and rough hand-coded SVG mascots
- a pulsing "all systems operational" dot or a blinking cursor used as decoration

**Motion**
- the same fade-up on every section; bounce easing; count-up stats
- lift and scale on every card hover; motion that ignores `prefers-reduced-motion`
- a transform on every image hover (zoom, tilt, color shift) (*most common in* Gemini)
- scroll-driven reveals on every section: native `animation-timeline` makes this the new fade-up
- staggered page-load cascades where every element drops in one after another before the user can act
- a spring with overshoot on everything, including opacity, color, and large panels
- parallax layers, smooth-scroll libraries that take over the wheel, scroll-jacked sections
- typewriter headings; magnetic buttons; cursor-following blobs or glows; a gradient border that rotates forever
- the same slide transition for every navigation, whatever the relationship between screens
- skeletons with a bright sweeping shimmer, especially in dark themes

**Icons and imagery**
- a sparkle icon as shorthand for "AI"; one stock icon set with no size or stroke system
- missing a convention, speed or status glyph called for at the project level (`icon-missing`, `iconography.md` §1, §9a)
- an icon set by reflex: Lucide (the shadcn default) with no `Icon set:` record in DESIGN.md is the icon version of Inter (`icon-reflex`)
- icons on placements that don't earn them: every settings row, every heading, every feature (`iconography.md` §1)
- the stock feature icons: Sparkles, Zap, Shield, BarChart, Rocket, Globe, Layers
- grayscale logo walls and decorative avatar stacks (with invented people they are Hard: invented proof)

**Copy:** buzzwords, cadence tells, generic CTAs, vague links, generic errors, and happy talk are catalogued in [copy.md](copy.md).

**Market**
- cultural costume: national symbols, festival motifs, flags, or faux-script type used as decoration to signal a place (`markets.md` §5)
- a "Western default" applied to a named market without checking it: price colors that contradict local meaning, name fields split the Western way, formats in `en-US`

**Engagement**
- streaks, variable rewards, badges, autoplay, infinite feeds, or notification prompts with no Manipulation Matrix note in the brief and no visible way to limit them (`UX-S12`)

**Application UI**
- a row of KPI cards with invented green up-arrow percentages; a sparkline on every card
- decorative donut charts; sidebars of identical icon-and-label rows with no hierarchy

**Chat UI**
- a purple sparkle assistant avatar; gradient "AI" borders; generic suggestion chips

**Email**
- a full-bleed gradient hero image that carries the critical copy

**Native platforms** (full lists live in each `platforms/<profile>.md` under "Platform tells"; idiom leakage and wrong glass are Hard, above)
- hand-painted glass on Apple where system bars would supply the real material
- hard-coded colors that ignore the system accent, dynamic color, or the user's color scheme
- custom title bars or window chrome that break caption buttons, Snap Layouts, tiling, or full screen
- web fonts (Inter, Roboto) replacing the platform's system face in a native app
- one radius for every platform instead of each platform's shape scale
- **a web template in a native shell:** gradient hero headers on a settings screen, `rounded-2xl` shadow cards in a list, Lucide icons instead of the platform set, marketing layouts inside a tool
- custom push or slide transitions that replace the platform's own navigation motion and break its back gesture; one transition style on every OS
- iOS-style springy pushes on Windows or GNOME; Android-style fade through on iOS tabs; bounce on macOS window content

## Convention or cliché

A convention is something users rely on to operate the interface: the back button, a tab bar, a cart at the top trailing edge, the platform's dialog. A cliché is something they merely recognize: three icon cards under "Features", a stats band, a "most popular" ring. Conventions in the skeleton are never tells, and clichés are never defended as conventions. When a review is unsure which one it is looking at, ask: would users be slower or make mistakes without it? If yes, it is a convention.

## Watch list

Not tells yet, but heading there. Use them only when chosen, and say why: Google Sans Flex as a default face (newly free and very good, the next Geist); native scroll-driven storytelling; masonry galleries; web "liquid glass" after Apple's 2025 material; neo-brutalism as an "escape" from wave 2; a left-aligned split hero with a perspective-tilted product screenshot; grain overlays as the "human touch".

## Brief stub

Written at Ground (`SKILL.md` step 4), before any reference, palette, or bundle is offered. Without it, options get checked against a brief that doesn't exist yet: a default palette or a reflex face can lock at the direction pick, and the full brief can only record it afterwards.

```text
Brief stub — <product>
Subject world   <materials, instruments, artifacts, vernacular>
Job             <the one thing the primary screen must get done, for whom>
Tasks           <user goal; top 3 tasks ranked by frequency, from the request or the routing question>
Posture         <sovereign | transient | occasional · novice | intermediate | expert, with origin tag>
Conventions     <skeleton kept: nav model, back, form pattern, dialog order, settings apply · skin slots where distinctiveness goes>
Market          <locale · script and direction · density range · color meanings · sign-in and payment · legal floor, with origin tag (markets.md §2)>
Rejected        <3–6 defaults this product refuses, each with its next default: "centered hero (and split-screenshot hero)"; plus what the trend check found becoming default>
Range: <level> — <origin and reason, creativity.md §2>
Readings considered: <8–12 → kept 3, or 4 for Bold, and why>
Readings        <one per bundle: “the chart table”, “the harbour signal board”, “the logbook”>
```

Rules:
- **A statement, not a question.** The stub is the skill's own grounding. Tasks are intent and come from the request or the routing question; Posture is stated from the core branch and asked only when it doesn't settle it; Conventions come from the platform profile and are never asked (`ux-principles.md` §5); Market follows product signals, with location offered only as an option (`markets.md` §1). It appears in the direction pick only as the bundle names (its readings) and one line on what this direction refuses.
- **Every option is checked against it:** references (`design-references.md`), palettes (`palette.md` §2), and bundles (`direction.md` §2). An option never uses a rejected default or the next default it slides to.
- **Readings, not styles.** "The logbook" is a reading of the subject. "Editorial" is a style label and does not count. Each reading must be able to carry a signature in the first viewport.
- The full brief may add rejected defaults. It never drops one unless the user chooses it, and then it becomes a deliberate exception.
- On a confirmed library, reuse the ledger. Only reshape revisits the stub for reopened slots.

## The design brief

The stub, completed after the direction pick, palette, and motion are settled and before the pilot (`SKILL.md` step 9). Subject world, Job, Tasks, Posture, Conventions, Market, Range, and Rejected carry over from the stub. Signature comes from the picked bundle's signature idea; Silhouette and Boldness are new. The brief goes into the pilot response (`design-library.md` §4) and, on confirmation, into the DESIGN.md ledger. On a confirmed library it already exists: reuse it outside reopened slots.

```text
Brief — <product> · <screen>
Subject world   <materials, instruments, artifacts, vernacular, from the stub>
Job             <the one thing this screen must get done, for whom>
Tasks           <from the stub>
Posture         <from the stub>
Conventions     <from the stub, plus any departure the user picked (UX-H12)>
Market          <from the stub>
Range: <from the stub, with origin>
Signature       <subject-specific move visible in the first viewport; Bold pairs this with a motion move>
Rejected        <3–6 defaults this direction refuses, each with its next default: "centered hero (and split-screenshot hero)">
Silhouette      <5–10 line block outline of the screen, top to bottom>
Boldness        <where the permitted signatures belong; everything else stays quiet>
```

Rules:
- **Signature from the subject, not a style.** "The hero *is* a tide table" is a signature. "Brutalist", "editorial", or "bold typography" is a style label and does not count. Fonts and hex codes alone are not a signature either.
- **Signatures per the creative range** (`creativity.md` §1). Remove the decoration that adds least.
- **Self-test.** Ask: "Would I produce this for any similar product?" If yes, the signature or the silhouette is generic. Change one of them and ask again.
- **Desire, not just absence.** A tell-free page can still be cold. The brief has to name what makes this product worth looking at, not just what it avoids.
- In `tune`, no new brief. The part follows the existing brief, or the locked design when no brief exists.

## The plan check

Run it twice. A light pass on each direction bundle before it is offered (`direction.md` §2: Hard tells, the stub's rejected defaults and their next defaults, the soft-tell count, the wave test). The full pass below on the picked direction and the full brief, before the pilot or any build. Repeat until it passes.

1. **Hard tells.** Any Hard tell in the direction that the user did not explicitly ask for is replaced now. No count, no threshold.
2. **Tag origins.** List every visual decision and tag it: user, locked, platform, reference, brief, or catalog default. A decision taken from the active platform profile is not a tell, even if it resembles one in the generic catalog (capsule buttons on iOS, tonal surfaces on Android).
3. **Count soft tells** among catalog-default decisions.
   - 0: pass.
   - Below the range threshold: replace each with a choice tied to this audience, content, or brand, and give the reason. Check that the replacement is not its next default.
   - At the range threshold or above: the direction is generic. Reopen the direction pick with fresh bundles for the generic slots (`direction.md` → Returning here). Unattended (`SKILL.md` → Questions): deliver those bundles as the open question and stop.
4. **Wave test.** Two or more traits from one wave in Generations mean the direction has slid into that wave. Replace them with subject-grounded choices.
5. **Silhouette test.** Read the brief's silhouette. If the outline could belong to any product in the category, change one composition decision: section order, grid, or hero composition. Never change the skeleton to pass it: navigation, standard task flows, forms, and dialogs stay conventional (`ux-principles.md` §1).
6. **Distinctiveness.** The signature, plus one more choice that only makes sense for this product or audience. Each gets its reason.
7. **UX plan check.** The skeleton matches the Conventions line; each of the top tasks is reachable without opening a disclosure (`UX-S8`); every data region has its states planned, and every flow its closure (`UX-S10`); the density fits the posture (`UX-S11`); nothing on the plan needs a floor or Hard UX rule lifted. A failure here is fixed in the plan, not reopened as a direction.
8. **Icons and market.** Check for both missing and extra icons against the level, exceptions and component slots (`iconography.md` §9); one set; navigation keeps the labels its platform expects (`UX-H13`). Formats, script, color meanings, and the legal floor follow the Market line, and nothing on the plan is cultural costume.

## Where the result goes

- **DESIGN.md `## Anti-slop ledger`** (`design-md-template.md`): the brief's Signature, Rejected defaults, and Conventions (with Tasks and Posture), then Deliberate exceptions, one per line in a fixed form that `scripts/slop-scan.mjs` reads:
  `` - `<rule-id>`: <value> — <reason> · <source: user | locked | platform | reference | brief> · <date> ``
  (`: <value>` is optional and narrows the exception, for example `` `font-reflex`: Inter ``). Every later session, component, and subagent reads the ledger before building.
- **Final Prompt Avoid list**: the Hard tells relevant to this surface, the UX Hard rules most at risk on it (a form: `UX-H4`, `UX-H5`; a delete flow: `UX-H7`), the brief's rejected defaults with their next defaults, and the active platform profile's tells, 12 items at most. A vague "avoid a generic AI look" does not count; name the patterns.
- **DESIGN.md `Do's and Don'ts`**: the same list as the Avoid list, not a second one.
- **Build Notes**: each deliberate exception added in this run, and each Hard tell found in a locked design.

## Tell-free is not the same as good

Passing this check does not make a page accessible, usable, well made, or wanted. The rendered gate (`slop-gate.md`) looks at what was actually built, the UX lens checks that it works for its user (`review-agents.md`), and the accessibility and verification passes stay separate (`verification.md`).
