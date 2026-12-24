# Review fallbacks

Loaded with `extras/checks/review/page.md` and `extras/checks/review/component.md` only when subagents are unavailable or not permitted, or nothing rendered.

## No subagent

- **Not permitted counts the same.** A host may have subagents and allow them only when the user asks. Never start them silently there, and never skip the review. Medium or heavy: offer them once, in the level question or beside the pilot. No yes: inline.
- **Page review:** each pass inline, one rubric at a time. Start from the screenshots alone, write the findings, only then re-read the brief or library. Build Notes say the passes were inline.
- **Inline order:** usability test first, as its walker, from the context packet and captures alone; then the other passes; research check last. Under risk, argue against first in every pass.
- **Inline cross-check:** after the merge, re-find each P0 and P1 on its capture region, then walk the top tasks for gaps. Build Notes say it was inline.
- **Heavy:** needs agents for its web research, so it runs as medium. The report's first line says so (`extras/intake/research.md` → Heavy research).
- **Component review:** inline, one unit at a time: crops and probe slice, then the card; findings before reading the code. Cap: new and changed units plus the top 5 by risk; the rest `not reviewed (inline cap)`.

## Nothing rendered

Component review: code and tokens only; verdict `not-checked-on-screen`; never a pass (`extras/checks/verify.md` → Report).
