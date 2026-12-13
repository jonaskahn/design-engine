# User Store

The user's own design memory, kept outside any project and outside the skill folder (so reinstalling the skill never erases it): styles researched and confirmed on the web, trend snapshots, market notes, icon sets, saved mirror references, and `memory.md`, the user's habits and taste. It works across every project.

## Location

`$DESIGN_ENGINE_HOME` when set, else `~/.design-engine/` (`%USERPROFILE%\.design-engine\` on Windows). Created on the first save, never before. Plain Markdown, so the user can read, edit, or keep it in git.

```text
~/.design-engine/
├── README.md            one paragraph: what this folder is; written on creation
├── memory.md            habits and taste (§4)
├── index.md             one table of every saved entry (§3)
├── styles/<slug>.md     styles researched on the web and confirmed (or rejected)
├── trends/<YYYY-MM>.md  dated trend snapshots, newer than the skill's trends.md
├── markets/<locale>.md  researched market notes (vi-vn.md, pt-br.md…)
├── icons/<slug>.md      icon sets chosen, with their size and stroke notes
└── references/<slug>.md references saved from mirror mode (modes/mirror.md §5)
```

Slugs are kebab-case; locales are lowercase BCP 47 (`vi-vn`, `de-de`).

## 1. Read (every run, after project detection)

1. If the folder does not exist, say nothing and continue.
2. Read `memory.md` and `index.md` only. They are small on purpose.
3. Open an entry file only when its index row matches the task on **kind**, **app type**, and **market** (and tags when several match). Never read the whole store.
4. Add one line to the detection inventory: `User store — memory 14 lines · 6 entries · 2 match (styles/harbour-signal, markets/vi-vn)`.

## 2. Precedence

The store is not a level in `SKILL.md` → Precedence. What the user says now and a locked design always win. Among the options the precedence allows:

- `memory.md` sets which option is **Recommended**, and store entries add options the built-in files lack (a researched style as a bundle's lesson, a market note, an icon set). They never pick for the user: intent decisions are still asked (`SKILL.md` → Questions).
- Store entries outrank the skill's built-in snapshot of the same kind only when they are newer (a trend snapshot, a market note).
- Memory never lowers a floor, never lifts a Hard rule, and never skips the slop gate. A memory line that would ("always use emoji icons") is ignored and reported once.
- A store entry is research: run the filter in `trends.md` §3 on it again when its `verified_as_of` is older than ~3 months and web tools are available.
- When memory and the current request disagree, the request wins, and §5 decides whether memory changes.

## 3. Entries and the index

Every entry file starts with the same front matter:

```yaml
---
kind: style            # style | trend | market | icons | reference
name: Harbour signal board
app_types: [dashboard, mobile-utility]   # the core branches it fits
tags: [dense, high-contrast, maritime]
market: any            # or a locale: vi-vn
status: confirmed      # confirmed | rejected | draft
verified_as_of: 2026-12-12
sources:
  - url: https://…
    date: 2026-12-12
used_in: [tide-ops]    # project names, never private paths
---
```

The body follows the matching skill file's shape: a style like a direction bundle (`direction.md` §2) and the filter result from `trends.md` §3; a market like `markets/<locale>.md`; icons like `iconography.md` §2–3; a reference like `brands/<slug>.md` with its `Provenance:` line.

**Rejected entries stay.** They record what the user turned down, so the same look is not offered again.

`index.md` is one table, one row per entry, newest first:

```text
| file | kind | name | app types | tags | market | status | verified |
| styles/harbour-signal.md | style | Harbour signal board | dashboard, mobile-utility | dense, high-contrast | any | confirmed | 2026-12-12 |
```

The index and the files must match: a row without a file or a file without a row is fixed on the next write.

## 4. memory.md

Habits and taste the user showed, organized by scope so a run can read the part it needs:

```markdown
# Design memory

## Always
- Dark theme first for developer tools · seen 3× · 2026-12 · cue-list, tide-ops

## By app type
### dashboard
- Compact density, keyboard paths visible · seen 2× · 2026-11

## By market
### vi-vn
- Payment via VietQR shown before card fields · stated · 2026-12

## By situation
- Pitch demo: bolder type, one screen, no settings · stated · 2026-12

## Never
- Lucide by default — asked for Phosphor twice · seen 2× · 2026-12
- One-sided borders, including row dividers · stated · 2026-12
```

Line form: `- <rule in plain words> · <evidence: stated | seen N×> · <YYYY-MM> · <projects, optional>`.

- **Standing rules** (“always”, “never”, “from now on”) save directly. Repeated choices are evidence for a proposal, not permission to save. Use existing confirmed entries or conversation context; don't write first observations or promote legacy Open lines without consent.
- A saved “you usually build for vi-VN” can set **Recommended** among otherwise open market options, never override product evidence or apply location silently. A Never rule against one-sided borders including row dividers recommends `Borders: strict`; without it the default is structural.
- **Rules are about design choices**: themes, density, type voice, icon habits, palettes refused, references liked, market defaults, question style. Never secrets, client names, private URLs, people, or anything `SKILL.md` → Privacy and accuracy keeps out of prompts.
- **Size.** Keep it under ~150 lines. When it grows past that, merge overlapping lines and drop Open lines older than six months.
- Propose removing a twice-contradicted rule; change it only on consent.

## 5. Write

Save explicit standing rules, confirmed pilot entries and agreed mirror references directly. Propose inferred habits seen in two projects on one line at the end: “Save to memory: ‘compact density on dashboards’ (seen 2×)? **Recommended: yes**, to reuse this preference.” Write only after yes. Silence is not consent. Unattended, list proposals and never save inferences.

List actual writes separately so the user can undo them:

```text
Saved to ~/.design-engine
- memory.md · Always (approved): "Phosphor regular over Lucide"
- styles/harbour-signal.md · new · confirmed (direction bundle 2)
- index.md · 1 row added
Undo: tell me which line to drop.
```

When to write:

| moment | what |
|---|---|
| a direction is confirmed at the pilot | the picked bundle as a `style` entry when it came from web research or a style the store doesn't have; the bundles not picked as `rejected` entries only when the user said why |
| a trend finding is used in a confirmed direction | the month's `trends/<YYYY-MM>.md` gains the finding with its source |
| a market note is researched (`markets.md` §4) | `markets/<locale>.md`, `confirmed` once the user confirms a direction built on it, else `status: draft` |
| an icon plan is confirmed | `icons/<slug>.md` for the set when it is new to the store; only approved habits to memory.md |
| the user states a standing rule, or accepts a habit proposal | memory.md per §4 |
| the user agrees to save a mirror reference | `references/<slug>.md` (`modes/mirror.md` §5) |

- Nothing is written from an unconfirmed pilot, an unanswered question, or an unattended run's open decisions.
- **Unattended:** writes still happen for decisions that were settled, and are listed in the response like any other.
- **Read-only or missing home folder:** say so in one line and give the lines to add by hand.
- The user can say "don't remember this" (that write is skipped and nothing is recorded about it), "forget <x>" (the line or entry is deleted), or "stop saving" (no writes for the rest of the session). Editing the files by hand is always fine; the next read takes them as they are.
