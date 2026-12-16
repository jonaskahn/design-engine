# Anti-slop

Contents: Hard tells · Next defaults · Generations · Soft tells · Convention or cliché · Watch list · Plan check · Where the result goes

A tell is default nobody chose. Models regress to median of their training data; banning one look moves them to next median, so ban list alone never holds. Anti-slop is loop:

1. **Brief.** A stub before any option is offered, full brief before pilot (`direction/brief.md`).
2. **Plan check.** The direction against this file, before anything is built (below).
3. **Rendered gate.** After pilot and every build: scan code, look at screenshots (`quality/gate.md`).
4. **Ledger.** Signature, rejected defaults and every deliberate exception go into DESIGN.md, so later sessions don't slide back.
5. **Copy.** Words meet same bar as pixels (`craft/copy.md`).

Usability is `craft/ux-rules.md`, with same tiers (`core/rules.md` → Tiers) and gate. They never fight over one layer: skeleton follows convention; composition and skin carry product.

App-specific tells: `apps/tells.md` and each OS file. A ledger exception names scanner id.

## Hard tells

**1. One-sided borders.** A border runs on all four sides or none. Two scanner ids:

- `one-sided-accent`: stripe over 1px on one or two sides of card, callout, alert, quote, list row, nav item, tab or section; inset single-side shadow used that way (`inset 4px 0 0`); pseudo-element bar pinned to one edge; colored underline under heading or active tab drawn as border.
- `one-sided-divider`: decorative 1px rule on one side, such as `border-b` under header. `borders: structural` (default) allows functional row separators in tables, lists and menus (`tr`, `td`, `li`, `divide-y`). `borders: strict` makes those Hard too: use zebra tint, tonal hover or spacing. Platform-drawn separators (iOS inset grouped lists, Adwaita boxed lists) stay in either mode. A memory line "Never: one-sided borders, including row dividers" makes strict **Recommended** for new projects; show it with direction. Never change lock.

Instead: spacing and grouping; tonal surface step; full 1px border around container; tint or leading icon for status; type weight or selected fill (a tonal pill, not underline). Link underlines are not borders. Native scanner id: `one-sided-native`.

Platform components that draw their own separators or indicators (Apple inset-grouped lists, `AdwPreferencesGroup`, Kirigami `FormCard`, WinUI `NavigationView` selection, M3 tab indicator) stay as system draws them. Use component; never hand-draw imitation.

**2. Emoji as icons or bullets.** Use platform or project set. Emoji as user content (messages, reactions, user labels) are not icons.

**3. Invented proof.** Testimonials, customer logos, avatars, star ratings, user counts or performance claims user did not supply. A floor (`core/rules.md` → Floors, `invented-proof`): no ledger line lifts it. Missing proof stays `[needs real data]`.

**4. Content hidden at rest** (`hidden-at-rest`). Anything left at `opacity: 0` or off-screen when reveal script, timeline or observer fails.

**5. Idiom leakage** (`idiom-leakage`). A FAB or Android top bar on iOS, hamburger or bottom tabs on macOS, traffic lights or centered titles on Windows, iOS chevrons and sheets on Android, menubar on GNOME, dialog buttons hand-ordered against platform. One OS's glyphs or system bar on another OS's screen too: Hard `platform-icon-leak` catches icons, visual pass rest (`craft/icons.md` → Checks). Inside one platform: unconventional skeleton for standard task user did not pick (`UX-H12`).

**6. Wrong glass.** Liquid Glass on Apple content layers (cards, list rows), glass on glass, fake glass (blur plus white hairline) on any non-Apple native target (`fake-glass-native`). Web glass is Soft tell (Components, below).

**7. Manipulative patterns** (`UX-H9`). The false ones (fake timers, invented scarcity, late costs, pre-checked consent, disguised ads) are floor (`UX-F3`), not tell.

**8. Mixed icon sets** (`mixed-icon-sets`): `craft/icons.md` → Set.

## Next defaults

A rejected default sends model to next most likely one. Name it in brief stub too; skip it unless subject asks for it.

| rejected | slides to | instead |
|---|---|---|
| purple → blue gradient | teal, cyan or emerald accent; cream and terracotta | hue from subject (`direction/palette.md` → Build) |
| Inter everywhere | Space Grotesk, Geist, Instrument Serif, Fraunces, Google Sans Flex | faces picked by role for this brief, or system face |
| centered hero + pill + two buttons | left split hero with tilted screenshot; broadsheet hairlines | hero from subject's own artifact (`apps/web/archetypes.md` → Hero) |
| three icon cards | bento grid; numbered 01/02/03 rows | content length sets structure, often prose or real list |
| glass navbar | solid bar with bottom hairline | solid bar one tonal step off canvas, no rule |
| left-stripe callout | top stripe; thick underline under title | tint, full border or leading status icon |
| rounded-2xl + shadow-lg | zero radius, hard offset shadows (wave 3) | platform's or brand's shape scale |
| dark neon on near-black | near-black with one acid-green or vermilion accent | theme chosen for audience |
| fade-up on every section | scroll-driven reveal everywhere; staggered load cascade | native motion plus at most one orchestrated moment |
| "Elevate your workflow" | "Built for teams who…", "Finally, a…" | user's own words for what it does |

## Generations

Slop moves: once look is mocked, its escape becomes next tell. Waves as of late 2026:

| wave | look | most common in |
|---|---|---|
| 1 · "2022 look" | purple-to-blue gradients, glass panels, neon glow, sparkle icons | all models, early tools |
| 2 · "paper editorial" | cream paper, terracotta or clay accent, oversized italic serif headline, tiny `01` labels, kicker eyebrows, broadsheet hairlines | Claude-family output (mirrors Anthropic's brand) |
| 3 · "neo-brutal" | thick black borders, hard offset shadows, sticker badges, tilted stamps, marker-font notes | GPT/Codex-family output |

Jumping waves is not fix; ground direction in subject. The trend check watches for next wave (`direction/trends.md`). Promoting wave into this table is release decision. Use *most common in* to check your own family harder, never to excuse others.

## Soft tells

Floor breaches are never tells: low text contrast, missing focus, ignored reduced motion, scroll-jacking, wheel-hijacking (`core/rules.md` → Floors).

### Color

- purple or indigo → blue gradients (`purple-gradient`); gradient headline text, `bg-clip-text` (`gradient-text`); glowing blur blobs (`glow-blob`)
- neon cyan or violet on near-black with glowing card borders; dark-only by reflex
- second-generation "tasteful" defaults: cream or beige with terracotta or soft gold (`cream-terracotta`); near-black with one acid-green or vermilion accent; emerald fallback accent; teal or cyan default accent
- untouched shadcn or Tailwind palettes, or any palette not traced to source

### Typography

- one family for everything, no pairing (Inter or system stack)
- reflex free fonts: Space Grotesk, Space Mono, Geist, Instrument Serif, Fraunces, Plus Jakarta Sans, DM Sans, Manrope, Poppins
- Inter as stand-in for every proprietary brand face (use reference's own open fallback)
- one italic, serif or accent-colored word in sans headline
- tracked all-caps eyebrow over every section (`eyebrow-everywhere`); monospace labels and `A · B · C` meta strings as decoration
- font declared in CSS but never loaded
- oversized hero headline with crushed negative tracking; display weight 700+ by reflex
- heading stragglers and one-word last lines (`text-wrap: balance` on headings, `pretty` on body)
- ◐ web UI text smaller than density level allows (`small-text`, never counted; native targets follow their type ramp)
- fake handwriting: marker-font asides, scribbled arrows, circled words, "psst!" notes

### Layout

- centered hero, pill badge above, two buttons below
- stock sequence: hero, logo strip, three feature cards, stats, testimonials, three-tier pricing with a "most popular" ring, FAQ, CTA band, four-column footer. Include section only when product has that content.
- bento grids by reflex; decorative "01 / 02 / 03"; everything centered
- uniform padding and radius on everything (`uniform-section-padding`: every section `py-24`); broadsheet hairline styling
- hero metric layout: big number, small label, supporting stats, gradient accent
- nested cards
- grid-line or graph-paper backgrounds on non-canvas pages (*Codex*)
- reflex masonry for content of one aspect ratio

### Components

- `rounded-2xl` + `shadow-lg` on everything (`rounded-shadow-everywhere`); glass and `backdrop-blur` navbars by reflex (`backdrop-blur`)
- icons in rounded-square tiles; pill buttons with permanent trailing arrow
- fake window dots and terminal mockups; stock spotlight, beam, marquee or meteor effects
- purposeless dot-grid or noise-grain backgrounds
- ghost cards: 1px hairline plus wide soft shadow on one element (*GPT/Codex*)
- hard offset shadows, thick black borders, sticker badges, tilted stamps (wave 3)
- thick colored border on heavily rounded element; 32–44px radius on small cards (*Codex*)
- repeating-gradient stripes; jagged organic `clip-path` masks; photos under 90%+ color wash
- shape-assembled placeholder illustrations; rough hand-coded SVG mascots
- pulsing "all systems operational" dot or blinking cursor as decoration

### Motion

- same fade-up on every section (`fade-up-everywhere`); bounce easing; count-up stats
- lift and scale on every card hover
- transform on every image hover (*Gemini*)
- scroll-driven reveals on every section
- staggered page-load cascades before user can act
- springs with overshoot on everything, opacity, color and large panels included
- parallax by reflex
- typewriter headings; magnetic buttons; cursor-following glows; forever-rotating gradient border
- one slide transition for every navigation
- skeletons with bright sweeping shimmer, worst in dark themes

### Icons and imagery

- sparkle for "AI" (`sparkle-ai`); one stock set with no size or stroke system
- missing convention, speed or status glyph level calls for (`icon-missing`)
- Lucide with no `icon-set:` record (`icon-reflex`)
- icons that don't earn their place: every settings row, heading, feature
- stock feature icons: Sparkles, Zap, Shield, BarChart, Rocket, Globe, Layers (`lucide-five`)
- grayscale logo walls; decorative avatar stacks (Hard with invented people)

### Copy

`craft/copy.md` → Tells.

### Market

- cultural costume: national symbols, festival motifs, flags or faux-script type as decoration (`markets/details.md` → Costume)
- Western default applied unchecked to named market: contradicting price colors, Western name split, `en-US` formats

### Engagement

- streaks, variable rewards, badges, autoplay, infinite feeds or notification prompts with no Manipulation Matrix note and no visible limit (`UX-S12`)

## Convention or cliché

A convention is something users rely on to operate interface: back button, tab bar, cart at top trailing edge, platform's dialog. A cliché is something they merely recognize: three icon cards under "Features", stats band, a "most popular" ring.

- Skeleton conventions are never tells.
- Clichés are never defended as conventions.
- Unsure? Would users be slower or make mistakes without it? Yes: convention.
- In application UI and native apps silhouette test reads content regions, never chrome.

## Watch list

Not tells yet, heading there. Use only when chosen, with reason: Google Sans Flex as default face · native scroll-driven storytelling · masonry galleries · web "liquid glass" · neo-brutalism as escape from wave 2 · left split hero with tilted screenshot · grain overlays as the "human touch".

## Plan check

Runs twice: light pass on each bundle before it is offered (`direction/direction.md` → Pre-check); full pass on picked direction and full brief, before pilot or any build. Repeat until it passes.

1. **Hard tells.** Replace now any Hard tell user did not explicitly ask for.
2. **Tag origins** of every visual decision (`core/rules.md` → Origin tags). A decision from active platform profile is not tell, even when it looks like one (capsule buttons on iOS, tonal surfaces on Android).
3. **Count soft tells** among catalog defaults.
   - 0: pass.
   - Below stack threshold (`core/rules.md` → Tiers, counted across direction at plan time): replace each with choice tied to this audience, content or brand, with reason. The replacement is not its next default.
   - At or above threshold: direction is generic. Reopen pick with fresh bundles for generic slots. Unattended: deliver them, stop.
4. **Wave test.** Two or more traits from one wave: replace with subject-grounded choices.
5. **Silhouette test.** Could silhouette belong to any product in category? Change one composition decision: section order, grid or hero. Never change skeleton to pass it.
6. **Distinctiveness.** The signature plus one more choice that only makes sense for this product, each with its reason.
7. **UX.** Skeleton matches Conventions line; top tasks need no disclosure (`UX-S8`); data regions have states and flows closure (`UX-S10`); density fits posture (`UX-S11`); no floor or Hard rule lifted. Fix failure in plan; don't reopen direction.
8. **Icons and market.** No missing or extra icons against level, exceptions and slots. One set. Navigation keeps platform labels (`UX-H13`). Formats, script, color meanings and legal floor follow Market line. No cultural costume.

## Where the result goes

- **DESIGN.md `## Anti-slop ledger`**: lists and exception line format in `templates/design-md.md` (`scripts/slop-scan.mjs` reads it). `: <value>` is optional and narrows it: `` `font-reflex`: Inter ``. Every later session, component and subagent reads ledger before building.
- **Final Prompt Avoid list**: Hard tells relevant to this surface, UX Hard rules most at risk on it (a form: `UX-H4`, `UX-H5`; delete flow: `UX-H7`), brief's rejected defaults with their next defaults, profile's tells. 12 items at most. "Avoid a generic AI look" doesn't count: name patterns.
- **DESIGN.md Do's and Don'ts**: same list as Avoid, not second one.
- **Build Notes**: exceptions added this run; Hard tells found in locked design.

Passing this check doesn't make page accessible, usable or wanted. The gate, UX lens and verification stay separate.
