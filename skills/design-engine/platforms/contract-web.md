# Platform contract: web

Duties in a browser, beside the accessibility floor (`core/rules.md` → Floors). Rule and judging: `platforms/contract.md`. Numbers in brackets are WCAG 2.2 criteria, level A or AA. Verified as of: 2026-12-22.

| item | duty |
|---|---|
| zoom | text at 200% and a page 320 CSS px wide lose nothing and need no sideways scroll; tables, maps and code may scroll in their own box (1.4.4, 1.4.10) ✓ |
| text settings | the user's text spacing cuts nothing (1.4.12; values: `quality/verify.md` → Visual) ✓ |
| turning | works upright and sideways, unless the task needs one (1.3.4) ✓ |
| keyboard | every action has a key path, nothing traps focus (2.1.1, 2.1.2) ✓; the focused control is visible and never fully under a sticky bar or banner (2.4.7, 2.4.11) ✓ |
| pointer | every drag has a tap or click path (2.5.7) ✓; content shown on hover can be dismissed, can be hovered, and stays until dismissed (1.4.13) ✓ |
| movement | anything that moves by itself for over 5 s can be paused, stopped or hidden (2.2.2) ✓ |
| user settings | reduced motion, more contrast and forced colors are honored ✓ MDN: `prefers-reduced-motion`, `prefers-contrast`, `forced-colors` |
| time limits | the user can turn off, change or extend a limit (2.2.1) ✓ |
| screen reader | name, role and state on every control (4.1.2) ✓; results, errors and progress are announced without moving focus (4.1.3) ✓ |
| filling in | fields about the user carry `autocomplete` (1.3.5) ✓; nothing is asked twice in one process (3.3.7) ✓; sign-in lets password managers fill and paste work (3.3.8) ✓ |
| consistency | navigation, help and the names of repeated functions stay the same across pages (3.2.3, 3.2.4, 3.2.6) ✓ |
| browser parts | a link is a link: it opens in a new tab and its address can be copied; text can be selected and found in page; browser shortcuts keep their meaning ◌ |
