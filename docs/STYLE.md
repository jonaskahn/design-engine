# Writing style for skill files

Skill files are read by agents on every run. Every word costs context. Every fact must survive.

## Rules

1. **Rule first.** State the rule, then the reason, then the exception. No preamble.
2. **No ceremony.** No intros, recaps, hedges or filler (just, really, basically, simply, actually, in order to).
3. **Short words.** "fix", not "implement a solution for". Standard acronyms are fine (DB, API, WCAG). No invented abbreviations (cfg, impl). No arrows in prose.
4. **One idea per sentence.** 20 words max. Active voice. Imperative for instructions. One term per thing.
5. **Articles optional, meaning never.** Drop a/an/the only when the sentence still reads one way. Never drop not, never, no, only, except, unless.
6. **Payload verbatim.** Numbers, units, paths, rule IDs, code, flags and quoted strings stay exact.
7. **One home per fact.** A rule or number lives in one file. Other files cite it as `path → Heading`, never restate it.
8. **Tables for lookups, lists for steps.** Number steps whose order matters.
9. **Paths from the skill root.** Always the full path (`platforms/ios.md`), never a bare name (`ios.md`). Anchors point at headings only.
10. **Contents list** at the top of every file over 100 lines.

## Do not compress

- Floors, precedence and tier rules.
- Sentences with a negation or an exception.
- Ordered steps where a fragment could change the order.
- Conditional tables and numbers with their status marks.

Compression and clarity conflict: clarity wins.

## Borrowed sources

Ideas from outside design systems and skills are rewritten, never copied. Facts (a hex value, a size) are checked against the owner's source and cited. Credit goes in `docs/SOURCES.md`.
