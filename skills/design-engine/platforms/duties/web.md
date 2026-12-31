# Platform contract: web

Duties in a browser, beside the accessibility floor (`rules/base.md` → Floors). Rule and judging: `platforms/duties/all.md`. Numbers in brackets are WCAG 2.2 criteria, level A or AA. Verified as of: 2026-12-22.

| item | duty |
|---|---|
| zoom | text at 200% and a page 320 CSS px wide lose nothing and need no sideways scroll; tables, maps and code may scroll in their own box (1.4.4, 1.4.10) ✓ |
| text settings | the user's text spacing cuts nothing (1.4.12: line height 1.5, paragraph spacing 2× font size, letter spacing 0.12em, word spacing 0.16em) ✓ |
| turning | works upright and sideways, unless the task needs one (1.3.4) ✓ |
| keyboard | every action has a key path, nothing traps focus (2.1.1, 2.1.2) ✓; the focused control is visible and never fully under a sticky bar or banner (2.4.7, 2.4.11) ✓ |
| pointer | every drag has a tap or click path (2.5.7) ✓; content shown on hover can be dismissed, can be hovered, and stays until dismissed (1.4.13) ✓ |
| movement | anything that moves by itself for over 5 s can be paused, stopped or hidden (2.2.2) ✓ |
| user settings | reduced motion, more contrast and forced colors are honored ✓ MDN: `prefers-reduced-motion`, `prefers-contrast`, `forced-colors` |
| time limits | the user can turn off, change or extend a limit (2.2.1) ✓ |
| screen reader | name, role and state on every control (4.1.2) ✓; results, errors and progress are announced without moving focus (4.1.3) ✓ |
| pictures, video | a picture with meaning has a text alternative that says the same; a decorative one has an empty `alt` (1.1.1) ✓; recorded video with sound has captions (1.2.2) ✓ |
| filling in | fields about the user carry `autocomplete` (1.3.5) ✓; nothing is asked twice in one process (3.3.7) ✓; sign-in lets password managers fill and paste work (3.3.8) ✓ |
| consistency | navigation, help and the names of repeated functions stay the same across pages (3.2.3, 3.2.4, 3.2.6) ✓ |
| browser parts | a link is a link: it opens in a new tab and its address can be copied; text can be selected and found in page; browser shortcuts keep their meaning ◌ |

## Between screens

| item | duty |
|---|---|
| coming back | Back returns to the same scroll position, filters and tab ◌; about 1 in 10 desktop and 1 in 5 mobile page changes are back or forward ✓ web.dev, so pages stay eligible for the back/forward cache |
| address | each view worth returning to or sharing has its own address; reload keeps it ◌ |
| speed | real-visit data at the 75th percentile: main content within 2.5 s (LCP), response within 200 ms (INP), layout shift 0.1 or less (CLS) ✓ web.dev. No such data: `Not measured`; a lab run is only a hint |
| waiting | content keeps its place while it loads; a slow part never blocks the rest ◌ |
| permissions | location, camera and notifications are asked when the feature is used, never on arrival ✓ web.dev |
| signing out | a session that ends mid-task warns first and keeps the input (2.2.1) ✓ for the warning, ◌ for the input |
| offline | installed web apps show their own page, not the browser's error ✓ web.dev; other sites say what failed and offer a retry (`UX-H5`) |
