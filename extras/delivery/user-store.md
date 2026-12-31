# User store

Contents: Read · How entries count · Save a mirrored reference · Entries · memory.md · Facts · Write

The user's design memory across projects, kept outside any project and the skill folder so a reinstall never erases it. Reading it: Read, below. Its weight: How entries count, below.

Location: `$DESIGN_ENGINE_HOME`, else `~/.design-engine/` (`%USERPROFILE%\.design-engine\` on Windows). Created on the first save, never before. Plain Markdown the user can read, edit or keep in git.

Top level: `README.md` (one paragraph on what the folder is, written on creation), `memory.md` (habits and taste), `index.md` (every saved entry). Entry folders: `styles/<slug>.md` (styles researched and confirmed, or rejected) · `trends/<YYYY-MM>.md` (dated snapshots newer than the skill's) · `markets/<locale>.md` (researched market notes) · `icons/<slug>.md` (icon sets chosen, with size and stroke notes) · `references/<slug>.md` (saved from mirror) · `facts/<slug>.md` (platform or usability facts checked at the source, one file per platform or topic).

**Final results only:** what was decided and confirmed (picked style, market note, icon plan, rule). Never raw data: probe records, screenshots, captures, `measures.json`, scan output, logs, research dumps. Those stay in the project (`.design-engine/probes/<screen>/` keeps its summaries and `units.json`) or in a temp folder deleted after the run.

**An index in every folder,** new ones included: `index.md`, one row per file (file, name, status, date), newest first. A subfolder is created only with its `index.md`.

Slugs kebab-case. Locales lowercase BCP 47 (`vi-vn`).

## Read

After the project's own files. No folder: say nothing. Read `memory.md` and `index.md` only. Open an entry only when its index row matches the task's kind, app type and market; `facts/` rows match by platform or topic. The inventory gains one line: `User store — memory 14 lines · 2 entries match (styles/harbour-signal, markets/de-de)`.

## How entries count

The store is not a precedence level. Memory and saved taste only set which allowed option is **Recommended**, and may move the creative range one step (`direction/brief.md` → Start from the surface). They never lift a floor or a Hard rule, and never skip the gate. A newer data entry (trend snapshot, market note for its locale) replaces the built-in file of its kind, at that kind's level; an older one nothing (`extras/direction/trends.md`, `extras/markets/research.md` → Notes). Also:

- Entries add options the skill lacks (a researched style as a bundle lesson, a market note, an icon set). They never pick for the user: intent is still asked.
- A memory line that would lower a floor or lift a Hard rule ("always use emoji icons") is ignored and reported once.
- A style or trend entry older than about 3 months is research (a fact: Facts, below): re-run `extras/direction/trends.md` → Filter on it when web tools exist.
- Memory may lean the suggested density, shift the icon level or the creative range one step, and break a tie between markets. Name the deciding line in the pick: "you chose compact density on your last two dashboards". It never decides the audience.
- **Sameness:** the last two products of different families used the same lead and hue as the option you recommend: say so once, beside it. Never inside one product family, where alike is right, and never pick because of it.
- Memory and the current request disagree: the request wins. Write decides whether memory changes.

## Save a mirrored reference

For `mirror`, beside its own offer (`modes/mirror.md` → 5. Offer to keep it): one question names both.

Source not already a built-in or saved reference: ask once, non-blocking, **Recommended: yes**. Skip when unattended. "Save this as reference design `<slug>` so it can be offered next time?"

On yes:
1. Write `references/<slug>.md`, in the format of `extras/references/entry-format.md`. Add the store's front matter (`kind: reference`) and a `Provenance:` line: source URL or image name, date, method, confidence.
2. Add its row to the store's `index.md`, with the surfaces it fits as `app_types`.
3. List the write at the end of the response. Home folder not writable: give the file content and the row, and say so.

What never goes in: `modes/mirror.md` → 5. Offer to keep it.

## Entries

Every entry starts with:

```yaml
---
kind: style            # style | trend | market | icons | reference | fact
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

Body: style like a bundle (`direction/pick.md` → Build bundles) plus its trend filter result; market like `extras/markets/<locale>.md`; icons like `elements/icons.md` → Set; reference like a brand file plus its `Provenance:` line; fact one line per fact: the rule in your own words, link, date read, official or *(secondary)*.

**Rejected entries stay**, so a look the user turned down isn't offered again.

`index.md`: one table, one row per entry, newest first:

```text
| file | kind | name | app types | tags | market | status | verified |
| styles/harbour-signal.md | style | Harbour signal board | application, mobile | dense, high-contrast | any | confirmed | 2026-12-12 |
```

Indexes and files match, top and per folder. Fix a mismatch on the next write.

## memory.md

By scope, so a run reads the part it needs:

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
- A saved "you usually build for vi-VN" sets **Recommended** among open market options; it never overrides product evidence. A Never line against one-sided borders, row dividers included, recommends `borders: strict`.
- Design choices only: themes, density, type voice, icon habits, refused palettes, liked references, market defaults, question style. Never secrets, client names, private URLs, people, or anything `rules/base.md` → Privacy and accuracy keeps out of prompts.
- Under ~150 lines; past that, merge overlapping lines.
- A rule contradicted twice: propose removing it. Change it only on consent.

## Facts

A saved fact spares the next run a lookup. It counts like a built-in value with the same mark and date.

- Younger than about 3 months: use it, cite its link. Older: check it again before a finding rests on it.
- It can correct or add a platform value. It never lowers a Floor or lifts a Hard rule.
- It disagrees with a skill file: the newer official source wins for this run. Offer the change to the skill as an edit; never change a skill file silently.
- Facts only: no findings, no project names, no screenshots, nothing about the user's app.

## Write

- Save directly: explicit standing rules, confirmed pilot entries, agreed mirror references.
- Each write updates its folder's `index.md` and the top `index.md` in the same step. No raw data (Final results only, above).
- Inferred habit seen in two projects: propose it in one line at the end: "Save to memory: 'compact density on dashboards' (seen 2×)? **Recommended: yes**, to reuse this preference." Write only after yes. Silence is not consent. Unattended: list proposals, never save inferences.

What each moment writes (nothing at the direction pick; a pick is saved when the pilot is confirmed):
- direction confirmed at the pilot: picked bundle as a `style` entry when it came from web research or is new to the store; unpicked bundles as `rejected` only when the user said why;
- trend finding used in a confirmed direction: into `trends/<YYYY-MM>.md`, with source;
- market note researched: `markets/<locale>.md`, `confirmed` once a direction built on it is confirmed, else `draft`;
- icon plan confirmed: `icons/<slug>.md` when the set is new to the store; only approved habits to `memory.md`;
- standing rule stated, or habit proposal accepted: `memory.md`;
- user agrees to save a mirror reference: `references/<slug>.md`;
- user agrees to save facts checked in a review or research: `facts/<slug>.md`, rows added or their dates renewed.

Write nothing that comes from an unconfirmed pilot, an unanswered question or an open decision of an unattended run, except a researched market note marked `draft` (`rules/base.md` → Unattended). Settled decisions still save in unattended runs, listed like any other.

- Home folder read-only or missing: say so in one line, give the lines to add by hand.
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
