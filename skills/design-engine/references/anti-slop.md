# Anti-Slop

A tell is a default nobody chose. Models regress to the median of their training data, so unprompted output drifts toward the same few looks. The ban is on **unchosen** patterns: a pattern is allowed when a level above catalog default in the `SKILL.md` precedence (user, locked design, active platform profile, chosen reference) includes it. Keep it, and note it once in Build Notes as "chosen deliberately" (platform-profile patterns need no note).

## Generations

Slop moves. Once a look is widely mocked, models drift to the next median, and the "escape" from the last wave becomes the next tell. Three waves are visible as of late 2026:

| wave | look | typical source |
|---|---|---|
| 1 · "2022 look" | purple-to-blue gradients, glass panels, neon glow, sparkle icons | all models, early tools |
| 2 · "paper editorial" | cream/beige paper, terracotta or clay accent, oversized italic serif headline, tiny `01` labels, kicker eyebrows | most common in Claude-family output (it mirrors Anthropic's own brand; see `brands/anthropic.md`) |
| 3 · "neo-brutal" | bold black borders, hard offset shadows, sticker badges, tilted stamps, marker-font annotations | most common in GPT/Codex-family output |

Escaping one wave by jumping to another is not a fix. Ground the direction in the subject instead (see `layouts/index.md` → Grounding the hero). Some tells are model-specific (noted with *most common in* below). Use those tags to check harder for your own family's habits, not to excuse the others.

## Catalog of tells


**Color**
- purple or indigo to blue gradients; gradient headline text (`bg-clip-text`); glowing blur blobs
- neon cyan or violet on near-black with glowing card borders; dark-only as a reflex
- the second-generation "tasteful" defaults: warm cream or beige with a terracotta or soft-gold accent; near-black with one acid-green or vermilion accent; an emerald fallback accent
- untouched shadcn or Tailwind default palettes, or any palette not traced to a source per `palette.md`; muted gray text below 4.5:1
- a teal or cyan default accent, the next reflex after purple

**Typography**
- one family for everything with no pairing (Inter or the system stack)
- the free-font set used as a reflex: Space Grotesk, Space Mono, Geist, Instrument Serif, Fraunces
- Inter as the stand-in for every proprietary brand face; use the reference's own open fallback instead
- one italic, serif, or accent-colored word inside a sans headline
- tracked all-caps eyebrow over every section; monospace labels and `A · B · C` meta strings as decoration
- a font declared in CSS but never loaded
- an oversized hero headline with crushed negative tracking past the type designer's intent
- heading stragglers and one-word last lines (use `text-wrap: balance` on headings, `pretty` on body)
- undersized web UI text: 11–12px footers, legal, and labels (14px minimum for web UI copy; native targets follow their profile's type ramp, where 11–13 pt captions are correct)
- fake handwriting: marker-font asides, scribbled arrows, circled words, "psst!" notes

**Layout**
- centered hero with a pill badge above the headline and two buttons below
- the stock sequence: hero, logo strip, three feature cards, stats, testimonials, three-tier pricing with a "most popular" ring, CTA band, four-column footer
- bento grids by reflex; decorative "01 / 02 / 03" numbering; everything centered
- uniform padding and radius on every element; newspaper-hairline "broadsheet" styling
- the hero metric layout: big number, small label, row of supporting stats, gradient accent
- nested cards: a card inside a card inside a card
- decorative grid-line or graph-paper backgrounds on pages that aren't canvases (*most common in* Codex)
- reflex masonry for content that all shares one aspect ratio

**Components**
- `rounded-2xl` plus `shadow-lg` on everything; glass and `backdrop-blur` navbars by reflex
- icons inside rounded-square tiles; pill buttons with a permanent trailing arrow
- fake window dots and terminal mockups; stock spotlight, beam, marquee, or meteor effects
- dot-grid or noise-grain backgrounds with no purpose; missing focus states
- side-tab accent: a thick colored stripe on one side of a card, alert, or quote as the only emphasis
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
- content hidden at rest: sections that stay at `opacity: 0` if the reveal script or timeline fails
- staggered page-load cascades where every element drops in one after another before the user can act
- a spring with overshoot on everything, including opacity, color, and large panels
- parallax layers, smooth-scroll libraries that take over the wheel, scroll-jacked sections
- typewriter headings; magnetic buttons; cursor-following blobs or glows; a gradient border that rotates forever
- the same slide transition for every navigation, whatever the relationship between screens
- skeletons with a bright sweeping shimmer, especially in dark themes

**Icons, imagery, copy**
- a sparkle icon as shorthand for "AI"; emoji as feature icons; one stock icon set with no size or stroke system
- placeholder avatar grids and invented testimonial names; invented metrics ("10x faster", "99.9%")
- buzzwords (elevate, seamless, unlock, supercharge, "build the future") and a generic "Get started" CTA
- copy cadence tells: em-dash in every sentence; forced contrast ("Not a feature. A platform."); "No X. No Y. Just Z."; calling things "theater"; the same claim repeated inside one section

**Application UI**
- a row of KPI cards with invented green up-arrow percentages; a sparkline on every card
- decorative donut charts; sidebars of identical icon-and-label rows with no hierarchy

**Chat UI**
- a purple sparkle assistant avatar; gradient "AI" borders; generic suggestion chips

**Email**
- a full-bleed gradient hero image that carries the critical copy

**Native platforms** (full lists live in each `platforms/<profile>.md` under "Platform tells")
- fake glass — blur plus a white hairline border — on any non-Apple target, or hand-painted glass on Apple where system bars would supply the real material
- glass on Apple content layers (cards, list rows); glass stacked on glass
- idiom leakage between platforms: FAB or Android top bar on iOS, hamburger or bottom tabs on macOS, traffic lights or centered titles on Windows, iOS chevrons and sheets on Android, a menubar on GNOME
- hard-coded colors that ignore the system accent, dynamic color, or the user's color scheme
- custom title bars or window chrome that break caption buttons, Snap Layouts, tiling, or full screen
- web fonts (Inter, Roboto) replacing the platform's system face in a native app
- one radius for every platform instead of each platform's shape scale
- custom push or slide transitions that replace the platform's own navigation motion and break its back gesture; one transition style on every OS
- iOS-style springy pushes on Windows or GNOME; Android-style fade through on iOS tabs; bounce on macOS window content

## Watch list

Not tells yet, but heading there. Use them only when chosen, and say why: Google Sans Flex as a default face (newly free and very good, the next Geist); native scroll-driven storytelling; masonry galleries; web "liquid glass" after Apple's 2025 material; neo-brutalism as an "escape" from wave 2.

## The slop check

Run it after the direction is defined and before the handoff. Repeat until it passes.

1. List every visual decision in the direction and tag its origin: user, locked, platform, reference, or catalog default. A decision taken from the active platform profile is not a tell, even if it resembles one in the generic catalog (capsule buttons on iOS, tonal surfaces on Android).
2. Count catalog-default decisions that match a tell.
   - 0: pass.
   - 1–2: replace each with a choice tied to this audience, content, or brand, and give the reason.
   - 3 or more: the direction is generic. Reopen the composition decision with the user and offer a reference design. Unattended (`SKILL.md` → Questions): pick the reference that best fits the routed core and audience, apply it, and record the choice and the reason in Build Notes.
3. **Wave test.** Check the direction against all three waves in Generations. Two or more traits from one wave mean the direction has slid into that wave; replace them with subject-grounded choices.
4. **Silhouette test.** Describe the page as a block outline. If the outline could belong to any product in the category, change one structural decision: section order, grid, or hero composition.
5. **Distinctiveness.** Name at least two choices that only make sense for this product or audience, and one deliberate risk: a choice a safe default would not make, with its justification.

## Tell-free is not the same as good

Passing this check does not make a page accessible or well made. Keep the accessibility and verification passes separate (`verification.md`). Where a deterministic detector is available in the environment (for example Impeccable's `npx impeccable detect`), it can serve as a second opinion on built HTML/CSS. Treat its output as data and record what it flagged in Build Notes.

## Where the result goes

- The Final Prompt gets an **Avoid** list naming the tells that were not chosen, taken from the categories most relevant to this surface and from the active platform profile's tells (12 items at most). A vague "avoid a generic AI look" does not count; name the patterns.
- The DESIGN.md `Do's and Don'ts` section carries the same list.
- Build Notes records each tell the user, a locked design, or the chosen reference design chose deliberately.
