# Anti-slop

Contents: Hard tells · Next defaults · Generations · Soft tells · Convention or cliché · Watch list · Plan check · Where the result goes

A tell is a default nobody chose. Models regress to the median of their training data. Banning one look only moves the model to the next median, so a ban list alone never holds. Anti-slop is a loop:

1. **Brief.** A stub before any option is offered, the full brief before the pilot (`direction/brief.md`).
2. **Plan check.** The direction against this file, before anything is built (Plan check, below).
3. **Rendered gate.** After the pilot and every build: scan the code, look at the screenshots (`quality/gate.md`).
4. **Ledger.** Signature, rejected defaults and every deliberate exception go into DESIGN.md, so later sessions don't slide back.
5. **Copy.** Words meet the same bar as pixels (`craft/copy.md`).

Tell-free is half the job. Usability is checked by `craft/ux-rules.md`, with the same tiers (`core/rules.md` → Tiers) and the same gate. They never fight over one layer: the skeleton follows convention; composition and skin carry the product.

App-specific tells live in `apps/tells.md` and in each OS file. Scanner ids in code: a ledger exception names the id.

## Hard tells

**1. One-sided borders.** A border runs on all four sides or not at all. Two scanner ids:

- `one-sided-accent`: a stripe thicker than 1px on one or two sides of a card, callout, alert, quote, list row, nav item, tab or section; an inset single-side shadow used the same way (`inset 4px 0 0`); a pseudo-element bar pinned to one edge; a colored underline under a heading or the active tab drawn as a border.
- `one-sided-divider`: a decorative 1px rule on one side, such as `border-b` under a header. `borders: structural` (default) allows functional row separators in tables, lists and menus (`tr`, `td`, `li`, `divide-y`). `borders: strict` makes those Hard too: use zebra tint, tonal hover or spacing. Platform-drawn separators (iOS inset grouped lists, Adwaita boxed lists) stay in either mode. A memory line "Never: one-sided borders, including row dividers" makes strict **Recommended** for new projects. Show it with the direction. Never change a lock.

Instead: spacing and grouping; a tonal surface step; a full 1px border around the container; a tint or leading icon for status; type weight or a selected fill (a tonal pill, not an underline). Link underlines are not borders.

In native code the scanner id is `one-sided-native`.

Platform components that draw their own separators or indicators (Apple inset-grouped lists, `AdwPreferencesGroup`, Kirigami `FormCard`, WinUI `NavigationView` selection, the M3 tab indicator) stay as the system draws them. Use the component. Never hand-draw an imitation.

**2. Emoji as icons or bullets.** Use the platform or project icon set. Emoji that are user content (messages, reactions, user labels) are not icons.

**3. Invented proof.** Testimonials, customer logos, avatars, star ratings, user counts or performance claims the user did not supply. A floor (`core/rules.md` → Floors, `invented-proof`): no ledger line lifts it. Missing proof stays `[needs real data]`.

**4. Content hidden at rest** (`hidden-at-rest`). Anything left at `opacity: 0` or off-screen when the reveal script, timeline or observer fails.

**5. Idiom leakage** (`idiom-leakage`). A FAB or Android top bar on iOS, a hamburger or bottom tabs on macOS, traffic lights or centered titles on Windows, iOS chevrons and sheets on Android, a menubar on GNOME, dialog buttons hand-ordered against the platform. One OS's glyphs or system bar on another OS's screen is idiom leakage too: the scanner's Hard `platform-icon-leak` catches the icon case, and the visual pass catches the rest (`craft/icons.md` → Checks). Inside one platform: an unconventional skeleton for a standard task the user did not pick (`UX-H12`). The skill may offer a departure as an option, never introduce one.

**6. Wrong glass.** Liquid Glass on Apple content layers (cards, list rows), glass on glass, fake glass (blur plus a white hairline) on any non-Apple native target (`fake-glass-native`). Web glass is a Soft tell (Components, below).

**7. Manipulative patterns** (`UX-H9`). Confirmshaming decline copy, cancellation harder than sign-up, trick wording and double negatives on choices, nags that can't be dismissed for good. The false ones (fake timers, invented scarcity, late costs, pre-checked consent, disguised ads) are a floor (`UX-F3`), not a tell.

**8. Mixed icon sets** (`mixed-icon-sets`). Two sets on one target. One set, one stroke system per target; several native targets each use their platform's set, which is not a mix (`craft/icons.md` → Set, Per target).

## Next defaults

A rejected default makes the model reach for the next most likely one. Name the next default in the brief stub too. Skip it unless the subject asks for it.

| rejected | slides to | instead |
|---|---|---|
| purple → blue gradient | teal, cyan or emerald accent; cream and terracotta | a hue from the subject (`direction/palette.md` → Build) |
| Inter everywhere | Space Grotesk, Geist, Instrument Serif, Fraunces, Google Sans Flex | faces picked by role for this brief, or the system face |
| centered hero + pill + two buttons | left split hero with a tilted screenshot; broadsheet hairlines | a hero built from the subject's own artifact (`apps/web/archetypes.md` → Hero) |
| three icon cards | bento grid; numbered 01/02/03 rows | content length sets the structure, often prose or a real list |
| glass navbar | solid bar with a bottom hairline | a solid bar one tonal step off the canvas, no rule |
| left-stripe callout | top stripe; thick underline under the title | a tint, a full border or a leading status icon |
| rounded-2xl + shadow-lg | zero radius, hard offset shadows (wave 3) | the platform's or brand's shape scale |
| dark neon on near-black | near-black with one acid-green or vermilion accent | a theme chosen for the audience |
| fade-up on every section | scroll-driven reveal everywhere; staggered load cascade | native motion plus at most one orchestrated moment |
| "Elevate your workflow" | "Built for teams who…", "Finally, a…" | the user's own words for what it does |

## Generations

Slop moves. Once a look is mocked, the escape from it becomes the next tell. Three waves as of late 2026:

| wave | look | most common in |
|---|---|---|
| 1 · "2022 look" | purple-to-blue gradients, glass panels, neon glow, sparkle icons | all models, early tools |
| 2 · "paper editorial" | cream paper, terracotta or clay accent, oversized italic serif headline, tiny `01` labels, kicker eyebrows, broadsheet hairlines | Claude-family output (mirrors Anthropic's brand) |
| 3 · "neo-brutal" | thick black borders, hard offset shadows, sticker badges, tilted stamps, marker-font notes | GPT/Codex-family output |

Jumping from one wave to another is not a fix. Ground the direction in the subject. The trend check watches for the next wave (`direction/trends.md`). Promoting a wave into this table is a release decision. Use the *most common in* tags to check harder for your own family's habits, never to excuse others.

## Soft tells

Floor breaches are never tells: low text contrast, missing focus, ignored reduced motion, scroll-jacking and wheel-hijacking (`core/rules.md` → Floors).

### Color

- purple or indigo → blue gradients (`purple-gradient`); gradient headline text, `bg-clip-text` (`gradient-text`); glowing blur blobs (`glow-blob`)
- neon cyan or violet on near-black with glowing card borders; dark-only as a reflex
- second-generation "tasteful" defaults: cream or beige with terracotta or soft gold (`cream-terracotta`); near-black with one acid-green or vermilion accent; an emerald fallback accent; a teal or cyan default accent
- untouched shadcn or Tailwind palettes, or any palette not traced to a source

### Typography

- one family for everything with no pairing (Inter or the system stack)
- reflex free fonts: Space Grotesk, Space Mono, Geist, Instrument Serif, Fraunces, Plus Jakarta Sans, DM Sans, Manrope, Poppins
- Inter as stand-in for every proprietary brand face (use the reference's own open fallback)
- one italic, serif or accent-colored word inside a sans headline
- tracked all-caps eyebrow over every section (`eyebrow-everywhere`); monospace labels and `A · B · C` meta strings as decoration
- a font declared in CSS but never loaded
- oversized hero headline with crushed negative tracking; display weight 700+ by reflex
- heading stragglers and one-word last lines (`text-wrap: balance` on headings, `pretty` on body)
- ◐ web UI text smaller than the density level allows (`small-text`, never counted; native targets follow their type ramp)
- fake handwriting: marker-font asides, scribbled arrows, circled words, "psst!" notes

### Layout

- centered hero with a pill badge above and two buttons below
- the stock sequence: hero, logo strip, three feature cards, stats, testimonials, three-tier pricing with a "most popular" ring, FAQ, CTA band, four-column footer. Include a section only when the product has that content.
- bento grids by reflex; decorative "01 / 02 / 03"; everything centered
- uniform padding and radius on everything (`uniform-section-padding`: every section `py-24`); broadsheet hairline styling
- hero metric layout: big number, small label, supporting stats, gradient accent
- nested cards
- grid-line or graph-paper backgrounds on non-canvas pages (*Codex*)
- reflex masonry for content that shares one aspect ratio

### Components

- `rounded-2xl` + `shadow-lg` on everything (`rounded-shadow-everywhere`); glass and `backdrop-blur` navbars by reflex (`backdrop-blur`)
- icons in rounded-square tiles; pill buttons with a permanent trailing arrow
- fake window dots and terminal mockups; stock spotlight, beam, marquee or meteor effects
- purposeless dot-grid or noise-grain backgrounds
- ghost cards: a 1px hairline plus a wide soft shadow on one element (*GPT/Codex*)
- hard offset shadows, thick black borders, sticker badges, tilted stamps (wave 3)
- a thick colored border on a heavily rounded element; 32–44px radius on small cards (*Codex*)
- repeating-gradient stripes; jagged organic `clip-path` masks; photos under a 90%+ color wash
- shape-assembled placeholder illustrations; rough hand-coded SVG mascots
- a pulsing "all systems operational" dot or blinking cursor as decoration

### Motion

- the same fade-up on every section (`fade-up-everywhere`); bounce easing; count-up stats
- lift and scale on every card hover
- a transform on every image hover (*Gemini*)
- scroll-driven reveals on every section
- staggered page-load cascades before the user can act
- springs with overshoot on everything, opacity, color and large panels included
- parallax by reflex
- typewriter headings; magnetic buttons; cursor-following glows; a forever-rotating gradient border
- one slide transition for every navigation
- skeletons with a bright sweeping shimmer, worst in dark themes

### Icons and imagery

- a sparkle for "AI" (`sparkle-ai`); one stock set with no size or stroke system
- a missing convention, speed or status glyph the level calls for (`icon-missing`)
- Lucide with no `icon-set:` record (`icon-reflex`)
- icons that don't earn their place: every settings row, every heading, every feature
- stock feature icons: Sparkles, Zap, Shield, BarChart, Rocket, Globe, Layers (`lucide-five`)
- grayscale logo walls; decorative avatar stacks (Hard with invented people)

### Copy

Buzzwords, cadence tells, generic CTAs, vague links, generic errors, happy talk (`craft/copy.md` → Tells).

### Market

- cultural costume: national symbols, festival motifs, flags or faux-script type as decoration (`markets/details.md` → Costume)
- a Western default applied to a named market unchecked: contradicting price colors, Western name split, `en-US` formats

### Engagement

- streaks, variable rewards, badges, autoplay, infinite feeds or notification prompts with no Manipulation Matrix note in the brief and no visible way to limit them (`UX-S12`)

## Convention or cliché

A convention is something users rely on to operate the interface: the back button, a tab bar, a cart at the top trailing edge, the platform's dialog. A cliché is something they merely recognize: three icon cards under "Features", a stats band, a "most popular" ring.

- Skeleton conventions are never tells.
- Clichés are never defended as conventions.
- Unsure? Ask: would users be slower or make mistakes without it? Yes: convention.
- In application UI and native apps the silhouette test reads content regions, never the chrome.

## Watch list

Not tells yet, heading there. Use only when chosen, and say why: Google Sans Flex as a default face · native scroll-driven storytelling · masonry galleries · web "liquid glass" · neo-brutalism as an escape from wave 2 · a left split hero with a tilted screenshot · grain overlays as the "human touch".

## Plan check

Runs twice. A light pass on each bundle before it is offered (`direction/direction.md` → Pre-check). The full pass on the picked direction and the full brief, before the pilot or any build. Repeat until it passes.

1. **Hard tells.** Any Hard tell the user did not explicitly ask for is replaced now.
2. **Tag origins.** Tag every visual decision (`core/rules.md` → Origin tags). A decision from the active platform profile is not a tell, even when it looks like one (capsule buttons on iOS, tonal surfaces on Android).
3. **Count soft tells** among catalog defaults.
   - 0: pass.
   - Below the stack threshold (`core/rules.md` → Tiers, counted across the direction at plan time): replace each with a choice tied to this audience, content or brand. Give the reason. The replacement is not its next default.
   - At the threshold or above: the direction is generic. Reopen the direction pick with fresh bundles for the generic slots. Unattended: deliver them, stop.
4. **Wave test.** Two or more traits from one wave: replace them with subject-grounded choices.
5. **Silhouette test.** Could the brief's silhouette belong to any product in the category? Change one composition decision: section order, grid or hero. Never change the skeleton to pass it.
6. **Distinctiveness.** The signature plus one more choice that only makes sense for this product. Each with its reason.
7. **UX.** The skeleton matches the Conventions line. Each top task is reachable without a disclosure (`UX-S8`). Every data region has states, every flow a closure (`UX-S10`). Density fits the posture (`UX-S11`). Nothing needs a floor or Hard rule lifted. A failure here is fixed in the plan, not reopened as a direction.
8. **Icons and market.** No missing and no extra icons against level, exceptions and slots. One set. Navigation keeps its platform labels (`UX-H13`). Formats, script, color meanings and legal floor follow the Market line. No cultural costume.

## Where the result goes

- **DESIGN.md `## Anti-slop ledger`** (`templates/design-md.md`): Signature, Rejected defaults, Conventions (with Tasks and Posture), Deliberate exceptions. One exception per line, in the form `scripts/slop-scan.mjs` reads:
  `` - `<rule-id>`: <value> — <reason> · <source: user | locked | platform | reference | brief> · <date> ``
  `: <value>` is optional and narrows it: `` `font-reflex`: Inter ``. Every later session, component and subagent reads the ledger before building.
- **Final Prompt Avoid list**: the Hard tells relevant to this surface, the UX Hard rules most at risk on it (a form: `UX-H4`, `UX-H5`; a delete flow: `UX-H7`), the brief's rejected defaults with their next defaults, the profile's tells. 12 items at most. "Avoid a generic AI look" doesn't count: name the patterns.
- **DESIGN.md Do's and Don'ts**: the same list as Avoid, not a second one.
- **Build Notes**: exceptions added in this run; Hard tells found in a locked design.

Passing this check doesn't make a page accessible, usable or wanted. The gate, the UX lens and verification stay separate.
