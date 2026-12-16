# Review fallbacks

Loaded with `quality/review/page.md` and `quality/review/component.md` only when no subagent can run, or nothing rendered.

## No subagent

- **Page review:** each pass inline, one rubric at a time. Start from the screenshots alone, write the findings, only then re-read the brief or library. Build Notes say the passes were inline.
- **Component review:** inline, one unit at a time: crops and probe slice, then the card; findings before reading the code. Cap: new and changed units plus the top 5 by risk; the rest `not reviewed (inline cap)`.

## Nothing rendered

Component review: code and tokens only; verdict `not-checked-on-screen`; never a pass (`quality/verify.md` → Report).
