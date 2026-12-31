# Anti-slop

Contents: Hard tells · Generations · Soft tells · Convention or cliché · Where the result goes. Next defaults, Watch list, Plan check: `direction/plan-check.md`

A tell is a default nobody chose. Banning one look moves a model to its next default, so a ban list alone never holds. The brief comes before any option (`direction/brief.md`), the plan is checked before anything is built, the screen after every build (`checks/quick-check.md`), copy like pixels (`elements/copy.md`). Signature, rejected defaults and deliberate exceptions go into DESIGN.md, so later sessions don't slide back.

Usability: `rules/usability.md`, same tiers (`rules/base.md` → Tiers) and gate. Each owns its layer: the skeleton follows convention; composition and skin carry the product. App tells: `checks/app-tells.md` and each OS file. A ledger exception names the scanner id.

## Hard tells

**1. One-sided stripes.** Color or weight on one side of a box:

- `one-sided-accent`: stripe over 1px, or any line in the accent color, on one or two sides of card, callout, alert, quote, list row, nav item, tab or section; inset single-side shadow used that way (`inset 4px 0 0`); pseudo-element bar pinned to one edge (the scanner reports it as ◐ `drawn-stripe` until it has proved itself); a colored underline, drawn as a border, under a heading or an active tab.
- `borders: strict` makes every one-sided line Hard, row separators too: use zebra tint, tonal hover or spacing. A memory line against one-sided borders and row dividers makes strict **Recommended** for new projects; show it with the direction. Never change a locked value.
- `one-sided-native`: same rule on native targets.

Instead: spacing and grouping; tonal surface step; full 1px border around container; tint or leading icon for status; type weight or selected fill (tonal pill, not underline). Link underlines are not borders. Platform components that draw their own separators or indicators (Apple inset-grouped lists, Adwaita boxed lists, `AdwPreferencesGroup`, Kirigami `FormCard`, WinUI `NavigationView` selection, M3 tab indicator) stay as the system draws them, in either mode. Use the component; never hand-draw an imitation.

**2. Emoji as icons or bullets.** Use platform or project set. Emoji as user content (messages, reactions, user labels) are not icons.

**3. Invented proof.** Testimonials, customer logos, avatars, star ratings, user counts or performance claims the user did not supply. A floor (`rules/base.md` → Floors, `invented-proof`): no ledger line lifts it. Missing proof stays `[needs real data]`.

**4. Content hidden at rest** (`hidden-at-rest`). Anything left at `opacity: 0` or off-screen when reveal script, timeline or observer fails.

**5. Idiom leakage** (`idiom-leakage`). FAB or Android top bar on iOS, hamburger or bottom tabs on macOS, traffic lights or centered titles on Windows, iOS chevrons and sheets on Android, menubar on GNOME, dialog buttons hand-ordered against platform. One OS's glyphs or system bar on another OS's screen: The Hard rule `platform-icon-leak` catches icons; the visual pass catches the rest (`elements/icons.md` → Checks). Inside one platform: an unconventional skeleton for a standard task, when the user did not pick it (`UX-H12`). Hard only under `look: native`, `reference` or the native layers of `mixed`; under a custom look, one uncounted P3 note at most.

**6. Wrong glass.** Liquid Glass on Apple content layers (cards, list rows), glass on glass, fake glass (blur plus white hairline) on any non-Apple native target (`fake-glass-native`). Web glass is a Soft tell (Components, below). Same look condition as 5; under any look, glass that drops text below contrast or ignores Reduce Transparency is a contract finding (`platforms/duties/all.md`).

**7. Manipulative patterns** (`UX-H9`). False ones (fake timers, invented scarcity, late costs, pre-checked consent, disguised ads) are a floor (`UX-F3`), not a tell.

**8. Mixed icon sets** (`mixed-icon-sets`): `elements/icons.md` → Set.

## Generations

Once a look is mocked, its escape becomes the next tell. Waves as of late 2026:

| wave | look | most common in |
|---|---|---|
| 1 · "2022 look" | purple-to-blue gradients, glass panels, neon glow, sparkle icons | all models, early tools |
| 2 · "paper editorial" | cream paper, terracotta or clay accent, oversized italic serif headline, tiny `01` labels, kicker eyebrows, broadsheet hairlines | Claude-family output (mirrors Anthropic's brand) |
| 3 · "neo-brutal" | thick black borders, hard offset shadows, sticker badges, tilted stamps, marker-font notes | GPT/Codex-family output |

Jumping waves is not a fix; ground the direction in the subject. Watch for the next wave (`direction/plan-check.md` → Watch list); promoting one into this table is a release decision. Use *most common in* to check your own family harder, never to excuse others.

## Soft tells

Floor breaches are never tells: low text contrast, missing focus, ignored reduced motion, scroll-jacking, wheel-hijacking (`rules/base.md` → Floors).

### Color

- purple or indigo → blue gradients (`purple-gradient`); gradient headline text, `bg-clip-text` (`gradient-text`); glowing blur blobs (`glow-blob`)
- neon cyan or violet on near-black with glowing card borders (`glow-shadow`); dark-only by reflex
- second-generation "tasteful" defaults: cream or beige with terracotta or soft gold (`cream-terracotta`); a cream page alone (`cream-page`); near-black with one acid-green or vermilion accent; emerald fallback accent; teal or cyan default accent
- untouched shadcn or Tailwind palettes, or any palette not traced to source
- ◐ a value in the code that DESIGN.md does not list (`off-token-color`, `-radius`, `-size`, `-font`, never counted)

### Typography

- one family for everything, no pairing, on marketing and personal sites; normal in tools, native apps and the web default look
- reflex free fonts: Space Grotesk, Space Mono, Geist, Instrument Serif, Fraunces, Plus Jakarta Sans, DM Sans, Manrope, Poppins, Outfit, Sora
- Inter as stand-in for every proprietary brand face (use reference's own open fallback)
- one italic, serif or accent-colored word in sans headline (`italic-word`)
- tracked all-caps eyebrow over every section (`eyebrow-everywhere`); monospace labels and `A · B · C` meta strings as decoration
- font declared in CSS but never loaded
- oversized hero headline (`huge-heading`) with crushed negative tracking (`letter-spacing`); display weight 700+ by reflex
- heading stragglers and one-word last lines (`text-wrap: balance` on headings, `pretty` on body)
- ◐ web UI text smaller than the density level allows (`small-text`, never counted; native targets follow their type ramp)
- fake handwriting: marker-font asides, scribbled arrows, circled words, "psst!" notes

### Layout

- centered hero, pill badge above, two buttons below
- stock sequence: hero, logo strip, three feature cards, stats, testimonials, three-tier pricing with a "most popular" ring, FAQ, CTA band, four-column footer. Include a section only when the product has its content.
- bento grids by reflex; decorative "01 / 02 / 03" (`numbered-labels`); everything centered
- uniform padding and radius on everything (`uniform-section-padding`: every section `py-24`); broadsheet hairline styling
- hero metric layout: big number, small label, supporting stats, gradient accent
- nested cards (`nested-cards`)
- decorative 1px rule on one side (`one-sided-divider`); row separators in tables, lists and menus are fine
- grid-line or graph-paper backgrounds on non-canvas pages (`grid-background`, *Codex*)
- reflex masonry for content of one aspect ratio

### Components

- `rounded-2xl` + `shadow-lg` on everything (`rounded-shadow-everywhere`); glass and `backdrop-blur` navbars by reflex (`backdrop-blur`)
- icons in rounded-square tiles (`icon-tiles`); pill buttons with permanent trailing arrow
- fake window dots and terminal mockups; stock spotlight, beam, marquee (`marquee-band`) or meteor effects
- purposeless dot-grid or noise-grain backgrounds
- ghost cards: 1px hairline plus wide soft shadow on one element (`hairline-shadow`, *GPT/Codex*)
- hard offset shadows (`hard-shadow`), thick black borders, sticker badges, tilted stamps (wave 3)
- thick colored border on heavily rounded element; 32–44px radius on small cards (*Codex*)
- repeating-gradient stripes; jagged organic `clip-path` masks; photos under a dark layer or 90%+ color wash (`dark-photo`); wave dividers (`wavy-cutout`)
- shape-assembled placeholder illustrations; rough hand-coded SVG mascots
- pulsing "all systems operational" dot (`pulsing-dot`) or blinking cursor as decoration

### Motion

- same fade-up on every section (`fade-up-everywhere`); bounce easing; count-up stats
- lift and scale on every card hover; transform on every image hover (*Gemini*)
- scroll-driven reveals on every section; parallax (`elements/motion.md` → Eye comfort bans it)
- staggered page-load cascades before the user can act
- springs with overshoot on everything, opacity, color and large panels included
- typewriter headings; magnetic buttons; cursor-following glows; forever-rotating gradient border
- one slide transition for every navigation
- skeletons with bright sweeping shimmer, worst in dark themes

### Icons and imagery

- sparkle for "AI" (`sparkle-ai`); one stock set with no size or stroke system
- a missing convention, speed or status glyph that the icon level calls for (`icon-missing`)
- Lucide with no `icon-set:` record (`icon-reflex`)
- icons that don't earn their place: every settings row, heading, feature
- stock feature icons: Sparkles, Zap, Shield, BarChart, Rocket, Globe, Layers (`lucide-five`)
- grayscale logo walls; decorative avatar stacks (Hard with invented people)

### Copy

`elements/copy.md` → Tells.

### Market

- cultural costume: national symbols, festival motifs, flags or faux-script type as decoration; a place named as a mood ("Japanese calm") becomes restraint, materials, light and pacing, never ornament
- a Western default applied unchecked to a named market: contradicting price colors, Western name split, `en-US` formats

### Engagement

- streaks, variable rewards, badges, autoplay, infinite feeds or notification prompts with no Manipulation Matrix note and no visible limit (`UX-S12`)

## Convention or cliché

A convention is something users rely on to operate the interface: back button, tab bar, cart at the top trailing edge, the platform's dialog. A cliché is something they merely recognize: three icon cards under "Features", stats band, "most popular" ring.

- Skeleton conventions are never tells. Clichés are never defended as conventions.
- Unsure? Would users be slower or make mistakes without it? Yes: convention.
- In application UI and native apps, the silhouette test reads content regions, never chrome.

## Where the result goes

- **DESIGN.md `## Anti-slop ledger`**: lists and exception line format in `delivery/design-md.md` (`scripts/slop-scan.mjs` reads it). `: <value>` is optional and narrows it: `` `font-reflex`: Inter ``. Every later session, component and subagent reads the ledger before building.
- **Final Prompt Avoid list**: Hard tells relevant to this surface, UX Hard rules most at risk on it (form: `UX-H4`, `UX-H5`; delete flow: `UX-H7`), brief's rejected defaults with their next defaults, profile's tells. 12 items at most. "Avoid a generic AI look" doesn't count: name patterns.
- **DESIGN.md Do's and Don'ts**: the same list as Avoid, not a second one.
- **Build Notes**: exceptions added this run; Hard tells found in locked design.

Passing this check does not make a page accessible, usable or wanted. The gate, UX lens and verification stay separate.
