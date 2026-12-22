# Rule conflicts settled in 3.2.0

Each row: what disagreed, the ruling, and the one file that now holds it. Other files cite that home and never restate it. Paths from `skills/design-engine/`.

| # | conflict | ruling | home |
|---|---|---|---|
| C1 | macOS target: 44 pt or 28/20 pt | 44 pt is a touch floor; pointer platforms use their own minimum | `craft/ux-rules.md` → UX-F1 |
| C2 | iOS 44 pt floor vs "never below 28" | 44 × 44 pt touch floor wins | `craft/ux-rules.md` → UX-F1 |
| C3 | web probe tested 24 px only | 24 CSS px fine pointer, 44 CSS px coarse pointer (`TARGET.coarse`); inline links exempt | `craft/ux-rules.md` → UX-F1 |
| C4 | default accent fails 4.5:1 | contrast floor wins; accent as text takes a darker shade; system tint stays for fills with no text | `core/rules.md` → Floors |
| C5 | "large text" defined three ways | WCAG: 18 pt, or 14 pt bold (24 or 18.66 CSS px) | `core/rules.md` → Floors |
| C6 | iOS primary action count | at most one `.prominent` action per toolbar | `platforms/ios.md` rule 6 |
| C7 | macOS Empty Trash default vs UX-H7 | platform exception written into UX-H7 | `craft/ux-rules.md` → UX-H7 |
| C8 | existing-logic conflict: P0 or P1 | P1; one severity table | `quality/gate.md` → Severity |
| C9 | pass rule vs reviewer P1 vs loop limit | one loop table, at most two loops; Floor, Hard, P0 fixed past it | `quality/gate.md` → Fix loop, `quality/gate-open.md` |
| C10 | stack threshold restated in the gate | one home | `core/rules.md` → Tiers |
| C11 | component sheet had no review owner | per-component review owns it (gate step 4b) | `quality/review/component.md` |
| C12 | router lists missed files the modes call | load batches follow the mode files; a test checks refs | `SKILL.md` → Load batches |
| C13 | routing-question cap vs kind Ask lines | every decision line counts toward four, Market and kind Ask lines included | `core/ask.md` → Turns |
| C14 | palette option count | always 2–3, one **Recommended** | `direction/palette.md` |
| C15 | look question asked three ways | one question | `core/look.md` |
| C16 | user store "not a level" vs outranking files | the store sets **Recommended** only | `core/rules.md` → Precedence |
| C17 | `[suggested]` meaning | applied without the user's answer; Build Notes list it as open | `core/rules.md` → Origin tags |
| C18 | streaming granularity | whole words or lines | `craft/motion.md` |
| C19 | Bold motion ceiling | one home | `craft/motion.md` |
| C20 | motion numbers outside the MOTION table | web durations live in the scanner tables (`MOTION.web`) | `craft/motion.md` |
| C21 | platform icon leak: Hard or ◐ | Hard (idiom leakage) | `craft/anti-slop.md` → Hard tells |
| C22 | Notion reference: emoji in UI | a reference never lifts a Hard tell; entry names the compliant equivalent | `references/index.md` → Choose |
| C23 | Raycast reference: window blur everywhere | same rule: system material on macOS and Windows, solid elsewhere | `references/index.md` → Choose |
| C24 | brand files claimed OS tokens | look numbers live only in the platform files and their `.tokens.json`; duty numbers in `platforms/contract-*.md` | repo `docs/platform-defaults.md` |

Also settled: one notation for unverified facts (✓ · *(secondary)* · ◌, `[knowledge]` retired); market notes are precedence level 6; email has a gate section and a probe spec.
