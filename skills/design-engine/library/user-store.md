# User store

Contents: How entries count · Entries · memory.md · Write

The user's own design memory, outside any project and outside the skill folder, so reinstalling the skill never erases it. Works across every project. Reading it: `core/ask.md` → User store. Its weight: `core/rules.md` → Precedence.

Location: `$DESIGN_ENGINE_HOME`, else `~/.design-engine/` (`%USERPROFILE%\.design-engine\` on Windows). Created on the first save, never before. Plain Markdown: the user can read, edit or keep it in git.

```text
~/.design-engine/
├── README.md            one paragraph: what this folder is; written on creation
├── memory.md            habits and taste
├── index.md             one table of every saved entry
├── styles/
│   ├── index.md         one row per file in this folder
│   └── <slug>.md        styles researched and confirmed (or rejected)
├── trends/
│   ├── index.md
│   └── <YYYY-MM>.md     dated trend snapshots, newer than the skill's
├── markets/
│   ├── index.md
│   └── <locale>.md      researched market notes
├── icons/
│   ├── index.md
│   └── <slug>.md        icon sets chosen, with size and stroke notes
└── references/
    ├── index.md
    └── <slug>.md        references saved from mirror
```

**Final results only.** The store keeps what was decided and confirmed: a picked style, a market note, an icon plan, a rule. Never raw data: no probe records, screenshots, captures, `measures.json`, scan output, logs or research dumps. Those stay in the project (`.design-engine/probes/<app>/` keeps only its `summary.md`) or in a temp folder deleted after the run.

**An index in every folder.** Each subfolder, including any new one, has an `index.md`: one row per file in it (file, name, status, date), newest first. The top `index.md` lists every entry across folders. A new subfolder is created only together with its `index.md`.

Slugs kebab-case. Locales lowercase BCP 47 (`vi-vn`).

## How entries count

- The store is not a precedence level (`core/rules.md` → Precedence). It sets which allowed option is **Recommended**, nothing more.
- Entries add options the skill lacks (a researched style as a bundle lesson, a market note, an icon set). They never pick for the user: intent is still asked.
- A newer trend snapshot sets the **Recommended** pick only. It never overrides the rejects or the filter in `direction/trends.md`.
- A newer market note replaces the built-in note for the same locale (`markets/details.md` → Notes). An older entry replaces nothing.
- A memory line that would lower a floor or lift a Hard rule ("always use emoji icons") is ignored and reported once.
- An entry older than about 3 months is research: re-run `direction/trends.md` → Filter on it when web tools exist.
- Memory and the current request disagree: the request wins. Write decides whether memory changes.

## Entries

Every entry starts with:

```yaml
---
kind: style            # style | trend | market | icons | reference
name: Harbour signal board
app_types: [application, mobile]   # surfaces or app types it fits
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

Body shape: a style like a bundle (`direction/direction.md` → Build bundles) plus its trend filter result; a market like `markets/<locale>.md`; icons like `craft/icons.md` → Set; a reference like a brand file plus its `Provenance:` line.

**Rejected entries stay.** They record what the user turned down, so the look isn't offered again.

`index.md`: one table, one row per entry, newest first:

```text
| file | kind | name | app types | tags | market | status | verified |
| styles/harbour-signal.md | style | Harbour signal board | application, mobile | dense, high-contrast | any | confirmed | 2026-12-12 |
```

Index and files match, at the top and in each folder's `index.md`. A mismatch is fixed on the next write.

## memory.md

Habits and taste, by scope, so a run reads the part it needs:

```markdown
# Design memory

## Always
- Dark theme first for developer tools · seen 3× · 2026-12 · cue-list, tide-ops

## By app type
### application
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

Line form: `- <rule in plain words> · <stated | seen N×> · <YYYY-MM> · <projects, optional>`.

- Standing rules ("always", "never", "from now on") save directly. Repeated choices are evidence for a proposal, not permission.
- A saved "you usually build for vi-VN" sets **Recommended** among open market options. It never overrides product evidence. A Never line against one-sided borders including row dividers recommends `borders: strict`.
- Rules are design choices only: themes, density, type voice, icon habits, refused palettes, liked references, market defaults, question style. Never secrets, client names, private URLs, people, or anything `core/rules.md` → Privacy and accuracy keeps out of prompts.
- Keep it under ~150 lines. Past that, merge overlapping lines.
- A rule contradicted twice: propose removing it. Change it only on consent.

## Write

- Save directly: explicit standing rules, confirmed pilot entries, agreed mirror references.
- Every write updates the folder's `index.md` and the top `index.md` in the same step. Raw data never goes in (Final results only above).
- Propose inferred habits seen in two projects, on one line at the end: "Save to memory: 'compact density on dashboards' (seen 2×)? **Recommended: yes**, to reuse this preference." Write only after yes. Silence is not consent. Unattended: list proposals, never save inferences.

| moment | write |
|---|---|
| direction confirmed at the pilot | the picked bundle as a `style` entry when it came from web research or is new to the store; unpicked bundles as `rejected` only when the user said why |
| a trend finding used in a confirmed direction | `trends/<YYYY-MM>.md` gains it, with source |
| a market note researched | `markets/<locale>.md`; `confirmed` once a direction built on it is confirmed, else `draft` |
| an icon plan confirmed | `icons/<slug>.md` when the set is new to the store; only approved habits to `memory.md` |
| a standing rule stated, or a habit proposal accepted | `memory.md` |
| the user agrees to save a mirror reference | `references/<slug>.md` |

- Nothing is written from an unconfirmed pilot, an unanswered question or an unattended run's open decisions, except a researched market note marked `draft` (table above, `core/rules.md` → Unattended). Settled decisions still save in unattended runs, listed like any other.
- Read-only or missing home folder: say so in one line, give the lines to add by hand.
- "Don't remember this": skip that write, record nothing about it. "Forget <x>": delete the line or entry. "Stop saving": no writes for the rest of the session. Hand edits are fine; the next read takes them as they are.

List actual writes separately so the user can undo them:

```text
Saved to ~/.design-engine
- memory.md · Always (approved): "Phosphor regular over Lucide"
- styles/harbour-signal.md · new · confirmed (direction bundle 2)
- index.md · 1 row added
- styles/index.md · 1 row added
Undo: tell me which line to drop.
```
