# Component sheet

Contents: When · What it shows · Catalog · Rules · Keep in step · Checks

One page that shows every standard web component in the locked look, in every state it can reach, in every shipped theme. The user keeps it as the reference: "what does a disabled select look like here?" is answered by opening one file, not by reading tokens. Other names for it: kitchen sink, component gallery, UI style sheet. Not a mood board or pinboard: those collect inspiration before the look exists; this page shows the look after it is locked.

Web targets only for now. A native target uses its platform's own gallery (`platforms/<platform>.md`) and gets no sheet.

## When

| moment | sheet |
|---|---|
| direction pick, pilot | none: the look is not locked yet. Sample pages and the pilot do this job |
| pilot confirmed (`sketch`, `reshape` with a new direction) | built with the library, in the same response (`library/library.md` → Write) |
| first write into a code-only design (backfill) | built from the locked inventory only when the user asks, or when the run builds more than one new component |
| `tune` on a library that has a sheet | the sections the change touches are updated; `tune · color`, `tune · density`, `tune · icons` and token changes re-render the whole sheet (Keep in step) |
| `continue`, build | each new component gets its section when it is built |
| `review` | read the sheet first when it exists: one page shows drift faster than every screen |
| user asks ("show me all the components", "make a style sheet") | built from the confirmed library; on a `draft` library, say that the look is not locked and offer the pilot first |
| unattended | only on a confirmed library. Never on a draft |

Review of the sheet is the isolation tier of component review (`quality/review/component.md`); its triggers are in `quality/review/page.md` → When.

Saved as `previews/components.html` in the library folder (`settings.library`, else `docs/designs/`). No writable project: delivered as a file or artifact. It is a design file, never shipped in the product build.

## What it shows

Order on the page: header, index, foundations, then the groups below in this order, then **Not on this sheet**.

- **Header:** product name, `Generated from DESIGN.md <status>`, density, market, icon set and level, a theme switch (light, dark, high contrast when shipped). The page also follows `prefers-color-scheme` and a `data-theme` on `<html>`.
- **Index:** one row of jump links, one per group.
- **Foundations:** color roles with their contrast pair and ratio, both themes side by side; the type ramp with each token's name; spacing and radius scales drawn to size; elevation; the icon set at each size of its ramp; the focus ring on a plain control.
- **Each component:** its name, a one-line "use for", the variants the library defines, then a state row: one instance per state, each labelled under it. Real copy from the product's own world, never lorem ipsum. Placeholders are labelled.
- **Responsive:** a component whose form changes by width (navigation, dialog, table, filters; `apps/web/responsive.md` → Patterns) also shows its phone form inside a labelled 360 px frame.
- **Not on this sheet:** every catalog component left out, one line each: `<name>: <reason>` ("carousel: no screen uses one").

## Catalog

The standard set. Each component's role, keyboard behavior and native equivalent live in `craft/components.md` → Per component; this table holds only tier, states and what the sheet shows. `core` is on every sheet. `use` is on the sheet when a screen, the Components index or the brief uses it. A surface named in `core on` makes it core for that surface. `out` is left out by default, with the reason shown. A component the product has that is not in the catalog is added under its group.

States: `default` `hover` `focus` (focus-visible) `pressed` `selected` `checked` `mixed` `open` `current` `visited` `filled` `disabled` `readonly` `pending` `loading` `empty` `error` `success`. `scripts/sheet-check.mjs` reads this table.

| id | group | tier | core on | states | shows |
|---|---|---|---|---|---|
| color | foundations | core | | default | roles, contrast pair and ratio, both themes |
| type | foundations | core | | default | ramp with token names, tabular numerals |
| spacing | foundations | core | | default | spacing and radius scales, elevation |
| icons | foundations | core | | default | the set at each ramp size, selected glyph |
| focus-ring | foundations | core | | focus | the ring on light, dark and accent surfaces |
| button | actions | core | | default hover focus pressed disabled pending | primary, secondary, tertiary, destructive; label, icon and label, sizes |
| icon-button | actions | core | | default hover focus pressed disabled | accessible name, tooltip, toggle form |
| link | actions | core | | default hover focus visited | in running text (underlined) and standalone |
| text-field | inputs | core | | default focus filled error disabled readonly | label, help, required or optional, error with the fix, prefix or suffix |
| textarea | inputs | core | | default focus error disabled | character count, resize |
| select | inputs | core | | default focus error disabled | native `<select>`, long option |
| checkbox | inputs | core | | default checked mixed focus error disabled | group with legend |
| radio | inputs | core | | default checked focus disabled | group with legend |
| switch | inputs | core | | default checked focus disabled | label, instant apply with saved state |
| search | inputs | core | | default focus filled | clear button, result count |
| form | inputs | core | | default pending error success | field group, error summary, one primary action named by outcome, closure |
| top-bar | navigation | core | | default current | product name, `aria-current="page"`, phone form |
| tabs | navigation | core | | default hover focus selected disabled | overflow on phone |
| breadcrumb | navigation | core | | default current | truncated middle |
| pagination | navigation | core | | default hover focus current disabled | phone form |
| menu | navigation | core | | default open focus disabled | menu button, item with icon, destructive item, divider |
| skip-link | navigation | core | | focus | shown on focus |
| badge | feedback | core | | default | neutral, info, success, warning, error; never color alone |
| alert | feedback | core | | default | info, success, warning, error; with action; dismissible |
| toast | feedback | core | | open | with Undo, pauses on hover and focus |
| progress | feedback | core | | default loading | determinate with value, indeterminate |
| spinner | feedback | core | | loading | inside a button and alone |
| skeleton | feedback | core | | loading | row, card, text block; no bright shimmer |
| empty-state | feedback | core | | empty | first run, no results, cleared list |
| tooltip | overlays | core | | open | on an icon button, never the only label |
| dialog | overlays | core | | open | default and destructive confirmation (names the object, Cancel focused), phone sheet form |
| card | layout | core | | default hover focus | static and whole-card link |
| list | layout | core | | default hover selected empty | rows with supporting text and trailing action |
| accordion | layout | core | | default open focus | `<details>`, single and multiple open |
| divider | layout | core | | default | structural row divider (unless `borders: strict`) |
| chip | inputs | use | application commerce | default hover focus selected disabled | filter, input with remove, choice |
| segmented | inputs | use | | default hover focus selected disabled | 2–5 options |
| combobox | inputs | use | application | default open focus filled error disabled | autocomplete, no results |
| date-picker | inputs | use | | default open focus filled error disabled | typed date always allowed, calendar grid |
| range | inputs | use | | default focus disabled | value shown, keyboard steps |
| number-field | inputs | use | commerce | default focus error disabled | stepper buttons, min and max |
| file-upload | inputs | use | | default hover focus pending error success | drop zone with a button, file row |
| otp | inputs | use | | default focus filled error | paste fills every box |
| password | inputs | use | | default focus error | show and hide, strength in text |
| tag-input | inputs | use | | default focus filled | add, remove, keyboard delete |
| rating | inputs | use | commerce | default focus | read-only stars with count; input form |
| color-picker | inputs | use | | default open | swatches and a text value |
| rich-text | inputs | use | | default focus | toolbar with named buttons |
| sidebar | navigation | use | application | default hover focus current | collapsed and expanded, section labels |
| bottom-bar | navigation | use | | default current | 3–5 labelled destinations, phone only |
| steps | navigation | use | commerce | default current success error | numbered with labels |
| command-palette | navigation | use | application | open | results, groups, shortcut hints, no results |
| toc | navigation | use | content | default current | scroll spy on long pages |
| scroll-top | navigation | use | | default focus | appears after the first screen |
| drawer | overlays | use | application | open | side sheet with title and close; phone form |
| popover | overlays | use | | open | anchored, light dismiss |
| context-menu | overlays | use | | open | same items as a visible menu |
| table | data | use | application | default hover selected loading empty error | sortable header, row actions, bulk bar, priority columns on phone |
| toolbar | data | use | application | default | filters, sort, view switch, applied filters |
| description-list | data | use | application | default | key and value, empty value as an em dash |
| stat | data | use | application | default loading | label, value, period; no invented change |
| avatar | data | use | | default | image, initials, group with overflow count |
| timeline | data | use | | default | dated events, current marker |
| tree | data | use | | default open selected focus | arrow keys, expand and collapse |
| calendar | data | use | | default selected current | month grid, events |
| kbd | data | use | | default | shortcut keys |
| code | data | use | content | default | inline and block with Copy |
| order-list | data | use | | default focus | reorder by drag and by buttons (single-pointer alternative) |
| pick-list | data | use | | default selected | two lists, move buttons |
| carousel | layout | use | | default focus | manual only: scroll-snap, Previous and Next, never auto-advancing |
| panel-splitter | layout | use | | default focus | keyboard resize |
| prose | content | use | content | default | headings, lists, quote, figure, inline code inside the `MEASURE` range |
| callout | content | use | content | default | note, warning |
| product-card | commerce | use | commerce | default hover focus | image, name, price, unit price |
| price | commerce | use | commerce | default | sale price with the old one, currency per market |
| cart-line | commerce | use | commerce | default pending | quantity, remove with undo |
| order-summary | commerce | use | commerce | default | every cost before the last step |
| feature | marketing | use | marketing | default | heading, text, image placeholder |
| pricing | marketing | use | marketing | default | plans with the full price |
| cta-band | marketing | use | marketing | default | one action |
| testimonial | marketing | use | marketing | default | labelled placeholder only, never invented proof |
| footer | marketing | use | marketing personal | default | links, legal |
| message | ai-chat | use | ai-chat | default pending error | user and assistant, streaming, retry |
| composer | ai-chat | use | ai-chat | default focus pending disabled | attach, send, stop |
| tool-step | ai-chat | use | ai-chat | default pending success error | what the agent did, expandable |
| citation | ai-chat | use | ai-chat | default hover focus | source chip and its popover |
| approval | ai-chat | use | ai-chat | default | action, what it changes, approve and decline |
| project-card | personal | use | personal | default hover focus | image, title, year |
| tour | overlays | out | | | prefer empty states and inline help; on use only with a skip on every step |
| speed-dial | actions | out | | | hides actions behind one button; a mobile pattern |
| dock | navigation | out | | | desktop-OS mimicry |
| knob | inputs | out | | | use `range` |
| swap | actions | out | | | an animation trick, not a component |
| signature-pad | inputs | out | | | only when the product signs; then `use` |
| mockup | layout | out | | | a device frame, not a component (`apps/mobile/devices.md`) |
| qr-code | data | out | | | an asset |
| watermark | layout | out | | | an asset |
| virtual-scroller | data | out | | | behavior, not a look: shown through `table` and `list` |

## Rules

- **Tokens only.** The sheet's `:root` token block is generated from DESIGN.md front matter between `/* tokens:begin */` and `/* tokens:end */`. Names map one to one: `colors.primary` → `--color-primary`, `colors.surface-dark` → the dark value of `--color-surface`, `rounded.md` → `--radius-md`, `spacing.lg` → `--space-lg`, `typography.body.fontSize` → `--type-body-size`. Write it with `node <skill-dir>/scripts/sheet-check.mjs --print-tokens --design <DESIGN.md>` and paste the output between the markers. Never a value typed by hand.
- **The product's own CSS.** Component styles are the ones the screens use: the pilot's stylesheet, or the code's when built. The sheet adds only its own layout (`.sheet-*` classes). A component restyled only on the sheet is drift.
- **Forced states.** A state that needs a pointer or focus (hover, focus, pressed) is shown with `data-force`, written in the same selector list as the real one: `.btn:is(:hover, [data-force~=hover])`. One rule, so the forced look can't drift from the real one. Every instance stays live too: it can be hovered, focused and used.
- **Overlays.** One static open copy inside the page flow, labelled, plus a trigger that opens the real one (`<dialog>`, `popover`, the toast).
- **Markup contract** (read by `scripts/sheet-check.mjs` and the probe): each component is `<section data-component="<id>">`, one review unit each; each instance carries `data-state="<state>"`, which the probe records as `stateLabel`; each left-out entry is `<li data-left-out="<id>">reason</li>`; a component added beyond the catalog uses its library file name as `id`.
- **Same rules as a screen.** Semantic elements, accessible names, visible focus, `UX-F1` targets, content visible at rest, both themes. The sheet is checked like a screen (Checks) with two exceptions: the stack threshold and the screen tests (five-second, swap, silhouette, trunk) don't apply, because it is not a screen.
- **Copy.** Short labels from the product ("Dump hops", "Tank FV-3"), the market's formats. `[draft copy]` rules of `craft/copy.md` apply.

## Keep in step

The sheet is a library file and follows `library/library.md` → Sync rules.

- DESIGN.md tokens or `settings` change: regenerate the token block, re-render, run Checks.
- A component file changes (new variant, new state): update its section in the same run.
- A component is added or removed in the Components index: add its section, or move it to **Not on this sheet** with `removed`.
- The header's `Generated from DESIGN.md <status>` line carries the date of the last sync.
- `node <skill-dir>/scripts/sheet-check.mjs <sheet> --design <DESIGN.md> --surface <surface>` proves it: every required catalog id has a section or a left-out reason, every Components index row (web) has a section, each section shows its catalog states, the token block matches DESIGN.md, and every forced state shares a selector with its real pseudo-class. Exit 1 on a Hard finding.

## Checks

Run on the sheet after it is built or changed, before it is shown:

1. `scripts/sheet-check.mjs` (above).
2. `scripts/slop-scan.mjs` on the sheet: Floor and Hard 0. Its stack count and `multiple-primary` are ignored (the sheet shows every variant and state at once). A Hard finding on the sheet is a finding on the design: fix it in the product stylesheet, not only on the sheet.
3. The probe (`quality/verify.md` → Probe) with the sheet's spec (`templates/component-sheet.md` → Probe spec): every theme, at phone and desktop small, plus the overlay open states. The sheet is the cheapest full run: `consistency` sees every button, field and chip on one page, `contrast` sees every state in every theme.
4. The gate's look tests that apply to parts (`quality/gate.md` → Look: 1, 2 without the stack count, 8, 10, 12, 14).
5. Component review, isolation tier (`quality/review/component.md`): every section is a unit. Run the probe with `--units` (`scripts/probe/README.md` → Units); the crops, slices and fingerprints come from it. The sheet gets no page reviewers.
6. Nothing rendered: the sheet's report opens with **Not checked on screen**, like a screen's (`quality/verify.md` → Report).

Score line, beside the pilot's: `Sheet: <n> components · <n> left out · sync ✓ · scan ✓ · probe ✓ · units: <n> reviewed · <n> skipped`.
