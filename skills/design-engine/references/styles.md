# Styles

Named looks a user may ask for ("make it glassy", "brutalist", "retro"). A style is not a reference: it has no owner and no tokens. This file says what each look means now, where it fits and how close it sits to a tell.

Load it only when the user names a style, or the range is Bold and a bundle needs an outlier (`direction/creativity.md` → Range). A named style stays `[user]`; look up its current form, never swap it (`direction/trends.md` → When).

- Use
- Styles
- Trading terminal
- Not styles

## Use

- Build the style's **current form**, not its first-wave form. The middle column is that form.
- A style never lifts a Hard tell (`craft/anti-slop.md` → Hard tells) or a floor. The tell-risk column names the nearest one.
- High risk: offer it only when the user named it or the range is Bold. Record it as a deliberate exception with its reason (`craft/anti-slop.md` → Where the result goes).
- Ground it in the subject. The look carries the subject; it never replaces it.
- A style with a real owner behind it (Kami for print documents) has its own entry: use `references/brands/<slug>.md`.

## Styles

Risk: low (no tell on its own), medium (a Soft tell or Watch-list item when done by reflex), high (a wave or a Tier C reject in `direction/trends.md` → Snapshot).

| style | what it is now | fits | tell risk |
|---|---|---|---|
| quiet-minimal | few surfaces, one accent, type and spacing doing the work; system or one well-chosen face | tools, docs, services, most apps | medium: one family for everything and uniform padding (`craft/anti-slop.md` → Soft tells) |
| editorial-serif | a reading serif for long text, a clear grid, real pull quotes and captions from the content | magazines, essays, long-form, cultural sites | high: cream paper, clay accent and kicker eyebrows are wave 2 (`craft/anti-slop.md` → Generations) |
| editorial-technical | a broadsheet grid with mono figures for data and plain sans labels; no decoration | reports, changelogs, research, data journalism | medium: mono meta strings as decoration (Soft tells) |
| expressive | big type, one or two strong colours from the subject, asymmetric composition, one signature motion | campaigns, launches, portfolios, events | medium: oversized hero type with crushed tracking (Soft tells) |
| flat | solid fills, no depth, clear icon shapes; tonal steps instead of shadows | illustration-led consumer apps, wayfinding, kids | low |
| brutalism | raw structure: system or mono type, visible grid, plain links, few styles; honest, not costumed | personal sites, art, small studios, zines | high: thick black borders, offset shadows and stickers are wave 3 (Generations) |
| glass | on Apple 27, the system's Liquid Glass on controls and bars only, with the user's transparency slider; on the web, a solid legible surface | Apple-native apps; web only when the user insists | high: web glass is a Soft tell; glass on content or glass on glass is Hard tell 6 |
| neumorphism | soft extruded controls from one light source; now used for one control family, never a whole screen | hardware companions, audio and instrument UIs | high: low contrast breaks the floor (`core/rules.md` → Floors); check every state |
| claymorphism | soft 3D shapes with inner highlights, pastel and rounded | kids' products, playful onboarding art | high: a Tier C reject (`direction/trends.md` → Snapshot) |
| skeuomorphism | real-material cues kept where they help: a knob that turns, a page that curls, paper for documents | music tools, instruments, reading apps, games | medium: texture as decoration fails; each cue must explain a control |
| gradient | one gradient drawn from the subject (a sky, a material, a data range), used once | brand moments, weather, health metrics | high: purple-to-blue and gradient text are wave 1 (Generations) |
| neon | saturated light on dark, used as signage for one element | nightlife, music, gaming events | high: neon on near-black is wave 1 and a Next default (`craft/anti-slop.md` → Next defaults) |
| retro | a specific period and medium (70s print, 90s software) researched from sources, not a mix | music, film, fashion, nostalgia products | medium: Y2K gloss is a Tier C reject |
| pixel | bitmap fonts, dithered images, a hard grid; crisp at integer scale | games, creative tools, playful personal sites | medium: keep body text in a readable face |
| sci-fi | spatial interface language: thin lines, wide tracking, a cold palette, purposeful scanning motion | games, film, space and research outreach | medium: decorative 3D and cursor effects are Tier C rejects |
| telemetry | mission-control panels: live values, timestamps, status states, alarms by severity, dark by default | operations, monitoring, fleets, labs | low when the data is real; high as decoration ("all systems operational" dot, Soft tells) |
| trading terminal | dense dark grid of prices and orders; see Trading terminal | trading, market data, pro finance tools | low for its audience; high on marketing |
| terminal-mono | one monospace face, a character grid, a prompt and keyboard-first actions | developer tools, CLIs on the web, hacker zines | medium: fake terminal mockups and blinking cursors are Soft tells |
| hand-drawn | real drawings by a person, used for spot illustration; UI stays clean | children's, education, personal, food | high: marker-font notes and scribbled arrows are Soft tells and wave 3 |
| fantasy | ornament and type from one tradition (a map, a codex, a game world), drawn for this product | games, fiction, tabletop tools | medium: faux-script costume (`markets/details.md` → Costume) |
| luxury-dark | deep neutral canvas, one metal or warm accent, slow pacing, large photography | fashion, hospitality, automotive, spirits | medium: dark-only as a reflex (Soft tells) |
| friendly | rounded shapes, warm saturated colours, a character or mascot with a job, pressable buttons | consumer apps, learning, health habits | medium: shape-assembled mascots are Soft tells |
| collage | layered cut-paper images, mixed type, visible tape and grain, made from real material | art, culture, music, small editorial | high: sticker collage is wave 3 and a Tier C reject |

## Trading terminal

The one themed look here with enough moves to build from. Values come from one open-source example and are observed only.

- Dark only. Price data, order books and charts share one grid with no gaps wasted on padding.
- Numbers in a monospace or tabular face; labels in a plain sans. Figures align on the decimal.
- No rounded corners and no gradients. Panels separate by a tonal step.
- Buy and sell colours always come with an arrow, a sign or a label. Price colours follow the market (`markets/zh-cn.md` → Color and symbols for red-up).
- Data never animates for show. A changed value may flash once.

## Not styles

- Layout patterns (bento, conversion "levels", isometric perspective) belong to `apps/web/archetypes.md` → Layout patterns. Bento by reflex is a Soft tell.
- Product UI kits (dashboard, enterprise, admin) are surfaces, not looks. Use a system entry: `ant-design`, `cloudflare-kumo`, `shadcn-ui`, `ibm-carbon`.
- Script and market styles (Urdu, Arabic, CJK) live in `markets/`: `markets/index.md`, and for Nastaliq `markets/details.md` → Nastaliq script (Urdu).
- Event themes (a festival, an eclipse) belong to `variants/event-page.md` → Theme from the event.
