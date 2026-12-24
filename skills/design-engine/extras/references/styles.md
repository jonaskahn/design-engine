# Styles

Named looks a user may ask for ("glassy", "brutalist", "retro"). Not references: no owner, no tokens. A Bold outlier may borrow one (`direction/range.md` → Range). A named style stays `[user]` (`extras/direction/trends.md` → When).

- Build the current form, never the first-wave form. The look carries the subject, never replaces it.
- A style never lifts a Hard tell (`rules/anti-slop.md` → Hard tells) or a floor.
- High risk: offer only when the user named it or the range is Bold; record it as a deliberate exception, with reason (`rules/anti-slop.md` → Where the result goes).
- Owned styles (Kami for print) have brand entries.

## Styles

Risk: low (no tell alone), medium (Soft or Watch-list tell by reflex), high (a wave, `rules/anti-slop.md` → Generations; or Tier C, `extras/direction/trends.md` → Snapshot).

style | current form | fits; tell risk
---|---|---
quiet-minimal | few surfaces, one accent, one face or system; type and spacing lead | tools, docs, services, most apps; medium: one family, uniform padding
editorial-serif | reading serif, clear grid, real pull quotes and captions | magazines, essays, long-form; high: wave 2
editorial-technical | broadsheet grid, mono data figures, plain sans labels, no decoration | reports, changelogs, data journalism; medium: mono meta strings
expressive | big type, 1–2 strong subject colours, asymmetry, one signature motion | campaigns, launches, portfolios, events; medium: crushed hero tracking
flat | solid fills, tonal steps not shadows, clear icons | illustrated consumer apps, wayfinding, kids; low
brutalism | raw structure: system or mono type, visible grid, plain links; honest, not costumed | personal sites, art, studios, zines; high: wave 3
glass | Apple 27: system Liquid Glass on controls and bars only, with its transparency slider; web: a solid legible surface unless the user insists | Apple-native apps; high: web glass is Soft; on content or on glass, Hard tell 6
neumorphism | soft extruded controls, one light source; one control family, never a whole screen | hardware, audio and instrument UIs; high: contrast floor (`rules/base.md` → Floors) in every state
claymorphism | soft pastel 3D shapes, inner highlights | kids' products, playful onboarding art; high: Tier C
skeuomorphism | material cues only where they explain a control (a knob that turns, a page that curls) | music tools, instruments, reading apps, games; medium: texture as decoration
gradient | one gradient from the subject (sky, material, data range), used once | brand moments, weather, health metrics; high: purple-to-blue, gradient text (wave 1)
neon | saturated light on dark, signage for one element | nightlife, music, gaming events; high: wave 1, a Next default
retro | one researched period and medium (70s print, 90s software), not a mix | music, film, fashion, nostalgia; medium: Y2K gloss is Tier C
pixel | bitmap fonts, dithering, hard grid, integer scale | games, creative tools, personal sites; medium: keep body text readable
sci-fi | thin lines, wide tracking, cold palette, purposeful scanning motion | games, film, space and research outreach; medium: decorative 3D, cursor effects are Tier C
telemetry | live values, timestamps, status states, alarms by severity; dark by default | operations, monitoring, fleets, labs; low with real data; high as decoration
terminal-mono | one monospace face, character grid, prompt, keyboard-first actions | developer tools, web CLIs, zines; medium: terminal mockups, blinking cursors
hand-drawn | a person's real drawings as spot illustration; clean UI | children's, education, personal, food; high: marker notes, scribbled arrows (wave 3)
fantasy | one tradition's ornament and type (map, codex, game world), made for this product | games, fiction, tabletop tools; medium: faux-script costume (`extras/markets/research.md` → Costume)
luxury-dark | deep neutral canvas, one metal or warm accent, slow pacing, large photos | fashion, hospitality, automotive, spirits; medium: dark-only by reflex
friendly | rounded shapes, warm saturated colours, a mascot with a job, pressable buttons | consumer apps, learning, health habits; medium: shape-assembled mascots
collage | layered cut paper, mixed type, tape and grain from real material | art, culture, music, small editorial; high: sticker collage (wave 3, Tier C)

**Trading terminal** (trading, market data, pro finance; low risk for its audience, high on marketing), observed from one open-source example:

- Dark only; prices, order books, charts in one tight grid.
- Mono or tabular numbers aligned on the decimal; plain sans labels.
- No rounded corners, no gradients; tonal steps separate panels.
- Buy and sell colours always come with an arrow, sign or label. Price colours follow the market (`extras/markets/zh-cn.md` → Color and symbols for red-up).
- Data never animates for show; a changed value may flash once.

## Not styles

- Layout patterns (bento, conversion "levels", isometric): `products/web/page-structures.md` → Layout patterns.
- UI kits (dashboard, enterprise, admin) are surfaces: use a system entry (`ant-design`, `cloudflare-kumo`, `shadcn-ui`, `ibm-carbon`).
- Script and market styles (Urdu, Arabic, CJK): `intake/market.md`; Nastaliq: `extras/markets/research.md` → Nastaliq script (Urdu).
- Event themes: `extras/products/flows/event-page.md` → Theme from the event.
