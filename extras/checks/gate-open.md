# Slop gate: open after loop 2

Loaded with `extras/checks/gate.md` only when a finding is still open after its second fix loop (`extras/checks/gate.md` → Fix loop).

| finding | still open after loop 2 |
|---|---|
| Floor, Hard, P0 | keep fixing past the limit. Fix needs the user (real data, a choice, an asset): show the result marked **blocked**, each finding with what it needs. Never shown as a pass |
| P1 | shown with the result, each with options and one **Recommended**. Reviewer field stays ✗; gate does not pass until the user picks |
| Soft unrecorded, visual findings at their tier | shown with the result, never hidden |
| P2, P3 | listed |
| ◐ | listed apart, never counted |

The gate never blocks silently and never passes silently.
