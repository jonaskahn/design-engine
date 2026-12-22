# Review fallbacks

Loaded with `quality/review/page.md` and `quality/review/component.md` only when no subagent can run, or nothing rendered.

## No subagent

- **Page review:** each pass inline, one rubric at a time. Start from the screenshots alone, write the findings, only then re-read the brief or library. Build Notes say the passes were inline.
- **Inline order:** usability test first, as its walker, from the context packet and captures alone; then the other passes; research check last. At heavy or under risk, argue against first in every pass.
- **Inline cross-check:** after the merge, re-find each P0 and P1 on its capture region, then walk the top tasks for gaps. Build Notes say it was inline.
- **Heavy inline:** the report names the review as inline and weaker than isolated agents; it never reads as a full heavy review.
- **Component review:** inline, one unit at a time: crops and probe slice, then the card; findings before reading the code. Cap: new and changed units plus the top 5 by risk; the rest `not reviewed (inline cap)`.

## Nothing rendered

Component review: code and tokens only; verdict `not-checked-on-screen`; never a pass (`quality/verify.md` → Report).
