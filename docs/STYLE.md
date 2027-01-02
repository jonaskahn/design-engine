# Writing style for skill files

Agents read skill files on every run. Every word costs context. Every fact must survive.

The voice is terse, like a caveman who knows the subject: few words, all facts. Terse never means fewer rules.

## Rules

1. **Rule first.** State the rule, then the reason, then the exception. No preamble.
2. **No ceremony.** No intros, recaps, hedges or filler (just, really, basically, simply, actually, in order to).
3. **Short words.** "fix", not "implement a solution for". Fragments are fine. Standard acronyms are fine (DB, API, WCAG). No invented abbreviations (cfg, impl). No arrows in prose.
4. **One idea per sentence.** 20 words max. Active voice. Imperative for instructions. One term per thing. A pronoun needs one obvious noun.
5. **Articles optional, meaning never.** Drop a/an/the only when the sentence still reads in one pass, one way. A dropped article saves one token; a misread rule costs a run. Never drop not, never, no, only, except, unless.
6. **Payload verbatim.** Numbers, units, paths, rule IDs, code, flags and quoted strings stay exact.
7. **One home per fact.** A rule or number lives in one file. Other files cite it as `path → Heading`, never restate it.
8. **Tables for lookups, lists for steps.** Number steps whose order matters.
9. **Paths from the skill root.** Always the full path (`platforms/ios/look.md`), never a bare name (`look.md`). Anchors point at headings only.
10. **Contents list** at the top of every file over 100 lines.

## File names

1. A name never repeats its folder: `direction/pick.md`, not `direction/direction.md`.
2. Each platform is a folder, with the same file names in every one: `look.md`, `frame.md`, `parts.md`, `build.md`, `changes.md`, `tokens.json`, and where a platform has them `large.md` (big and folding screens) and `surfaces.md` (what shows outside the app).
3. Plain words a new reader understands: `duties`, not `contract`.
4. Words the user sees (surface, kind) and `settings:` keys in DESIGN.md never change with a folder.

## Core and extras

- Core never names `extras/`, except the one line in `SKILL.md`. It must read complete without them.
- A rule both editions need lives in core. An extra adds depth and cites core.
- A new extra file gets its row in `extras/index.md`, with the case that loads it.

## Do not compress

- Floors, precedence and tier rules.
- Sentences with a negation or an exception.
- Ordered steps where a fragment could change the order.
- Conditional tables and numbers with their status marks.
- Security warnings and permanent actions.
- Questions and options the skill shows the user: full sentences, so the answer comes back right.

Compression and clarity conflict: clarity wins. Short form not shorter than plain: use plain. Never add a word to sound terse.

## Check before saving

1. First sentence announces what the file will do? Delete it.
2. Last sentence repeats the file or offers help? Delete it.
3. Every not, never, no, only, except and unless still there? Every path, number, ID and mark exact?
4. A sentence reads two ways? Write it in full.
5. The rule already has a home? Cite it.

## Borrowed sources

Ideas from outside design systems and skills are rewritten, never copied. Facts (a hex value, a size) are checked against the owner's source and cited. Credit goes in `docs/SOURCES.md`.
