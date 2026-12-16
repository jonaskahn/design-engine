# Component sheet

Contents: When · What it shows · Catalog · Rules · Keep in step · Checks

One page: every standard web component in the locked look, in every reachable state and shipped theme. It answers "what does a disabled select look like here?" Also called kitchen sink, component gallery, UI style sheet; not a mood board. Web only: native targets use the platform's gallery (`platforms/<platform>.md`).

## When

| moment | sheet |
|---|---|
| direction pick, pilot | none: look not locked |
| pilot confirmed (`sketch`, `reshape` with a new direction) | with the library, same response (`library/library.md` → Write) |
| backfill: first write into a code-only design | from the locked inventory, only if asked or the run builds over one new component |
| `tune` on a library with a sheet | touched sections; `tune · color`, `tune · density`, `tune · icons`, token changes: all (Keep in step) |
| `continue`, build | a section per new component, when built |
| `review` | read it first: drift shows fastest |
| user asks ("show me all the components", "make a style sheet") | from the confirmed library; on a `draft` one, say the look is not locked, offer the pilot first |
| unattended | only on a confirmed library, never a draft |

Saved as `previews/components.html` in the library folder (`settings.library`, else `docs/designs/`); no writable project: a file or artifact. Never in the product build.

## What it shows

In this order:

- **Header:** product name, `Generated from DESIGN.md <status>`, density, market, icon set and level, theme switch (light, dark, high contrast if shipped); also follows `prefers-color-scheme` and `data-theme` on `<html>`.
- **Index:** jump links, one per group.
- **Foundations:** color roles with contrast pair and ratio, both themes side by side; type ramp with token names; spacing and radius scales to size; elevation; icon set at each ramp size; focus ring on a plain control.
- **Each component**, by group: name, one-line "use for", variants, a state row of labelled instances. Real product copy, never lorem ipsum; placeholders labelled.
- **Responsive:** width-dependent components (navigation, dialog, table, filters; `apps/web/responsive.md` → Patterns) add their phone form in a labelled 360 px frame.
- **Not on this sheet:** each left-out catalog component as `<name>: <reason>` ("carousel: no screen uses one").

## Catalog

Role, keyboard, native equivalent: `craft/components.md` → Per component. `core`: every sheet. `use`: when a screen, the Components index or the brief uses it; core for a surface in `core on`. `out`: left out by default, reason shown. Add a product component missing here under its group.

States: `default` `hover` `focus` (focus-visible) `pressed` `selected` `checked` `mixed` `open` `current` `visited` `filled` `disabled` `readonly` `pending` `loading` `empty` `error` `success`. Read by `scripts/sheet-check.mjs`.

| id | group | tier | core on | states | shows |
|---|---|---|---|---|---|
| color | foundations | core | | default | |
| type | foundations | core | | default | tabular numerals |
| spacing | foundations | core | | default | |
| icons | foundations | core | | default | selected glyph |
| focus-ring | foundations | core | | focus | on light, dark, accent surfaces |
| button | actions | core | | default hover focus pressed disabled pending | primary, secondary, tertiary, destructive; icon and label; sizes |
| icon-button | actions | core | | default hover focus pressed disabled | toggle form |
| link | actions | core | | default hover focus visited | inline and standalone |
| text-field | inputs | core | | default focus filled error disabled readonly | help, prefix or suffix |
| textarea | inputs | core | | default focus error disabled | character count, resize |
| select | inputs | core | | default focus error disabled | long option |
| checkbox | inputs | core | | default checked mixed focus error disabled | group with legend |
| radio | inputs | core | | default checked focus disabled | group with legend |
| switch | inputs | core | | default checked focus disabled | saved state |
| search | inputs | core | | default focus filled | |
| form | inputs | core | | default pending error success | field group, error summary |
| top-bar | navigation | core | | default current | product name |
| tabs | navigation | core | | default hover focus selected disabled | overflow on phone |
| breadcrumb | navigation | core | | default current | |
| pagination | navigation | core | | default hover focus current disabled | |
| menu | navigation | core | | default open focus disabled | icon item, destructive item, divider |
| skip-link | navigation | core | | focus | shown on focus |
| badge | feedback | core | | default | neutral and each status |
| alert | feedback | core | | default | each status; action; dismissible |
| toast | feedback | core | | open | with Undo |
| progress | feedback | core | | default loading | determinate, indeterminate |
| spinner | feedback | core | | loading | inside a button and alone |
| skeleton | feedback | core | | loading | row, card, text block |
| empty-state | feedback | core | | empty | |
| tooltip | overlays | core | | open | on an icon button |
| dialog | overlays | core | | open | default, destructive confirmation, phone sheet form |
| card | layout | core | | default hover focus | static and whole-card link |
| list | layout | core | | default hover selected empty | supporting text, trailing action |
| accordion | layout | core | | default open focus | single and multiple open |
| divider | layout | core | | default | row divider (unless `borders: strict`) |
| chip | inputs | use | application commerce | default hover focus selected disabled | filter, input with remove, choice |
| segmented | inputs | use | | default hover focus selected disabled | 2–5 options |
| combobox | inputs | use | application | default open focus filled error disabled | autocomplete, no results |
| date-picker | inputs | use | | default open focus filled error disabled | |
| range | inputs | use | | default focus disabled | |
| number-field | inputs | use | commerce | default focus error disabled | steppers, min, max |
| file-upload | inputs | use | | default hover focus pending error success | |
| otp | inputs | use | | default focus filled error | paste fills every box |
| password | inputs | use | | default focus error | show and hide, strength in text |
| tag-input | inputs | use | | default focus filled | add, remove, keyboard delete |
| rating | inputs | use | commerce | default focus | read-only with count; input |
| color-picker | inputs | use | | default open | swatches, text value |
| rich-text | inputs | use | | default focus | toolbar with named buttons |
| sidebar | navigation | use | application | default hover focus current | collapsed, expanded, section labels |
| bottom-bar | navigation | use | | default current | 3–5 labelled destinations, phone only |
| steps | navigation | use | commerce | default current success error | numbered with labels |
| command-palette | navigation | use | application | open | groups, shortcut hints, no results |
| toc | navigation | use | content | default current | scroll spy |
| scroll-top | navigation | use | | default focus | after the first screen |
| drawer | overlays | use | application | open | title and close |
| popover | overlays | use | | open | |
| context-menu | overlays | use | | open | items of a visible menu |
| table | data | use | application | default hover selected loading empty error | sortable header, row actions, bulk bar, phone priority columns |
| toolbar | data | use | application | default | filter, sort, view switch, applied filters |
| description-list | data | use | application | default | empty value as em dash |
| stat | data | use | application | default loading | label, value, period; no invented change |
| avatar | data | use | | default | image, initials, overflow group |
| timeline | data | use | | default | dated events, current marker |
| tree | data | use | | default open selected focus | arrow keys, expand, collapse |
| calendar | data | use | | default selected current | month grid, events |
| kbd | data | use | | default | shortcut keys |
| code | data | use | content | default | inline, block with Copy |
| order-list | data | use | | default focus | drag and buttons (single-pointer alternative) |
| pick-list | data | use | | default selected | two lists, move buttons |
| carousel | layout | use | | default focus | manual: scroll-snap, Previous and Next, never auto-advancing |
| panel-splitter | layout | use | | default focus | keyboard resize |
| prose | content | use | content | default | headings, lists, quote, figure, code, within `MEASURE` |
| callout | content | use | content | default | note, warning |
| product-card | commerce | use | commerce | default hover focus | image, name, price, unit price |
| price | commerce | use | commerce | default | sale and old price, market currency |
| cart-line | commerce | use | commerce | default pending | quantity, remove with undo |
| order-summary | commerce | use | commerce | default | all costs before the last step |
| feature | marketing | use | marketing | default | heading, text, image placeholder |
| pricing | marketing | use | marketing | default | full price per plan |
| cta-band | marketing | use | marketing | default | one action |
| testimonial | marketing | use | marketing | default | labelled placeholder only |
| footer | marketing | use | marketing personal | default | links, legal |
| message | ai-chat | use | ai-chat | default pending error | user, assistant, streaming, retry |
| composer | ai-chat | use | ai-chat | default focus pending disabled | attach, send, stop |
| tool-step | ai-chat | use | ai-chat | default pending success error | expandable |
| citation | ai-chat | use | ai-chat | default hover focus | source chip, popover |
| approval | ai-chat | use | ai-chat | default | what it changes, approve, decline |
| project-card | personal | use | personal | default hover focus | image, title, year |
| tour | overlays | out | | | prefer empty states, inline help; if used, skip on every step |
| speed-dial | actions | out | | | hides actions behind a button; mobile pattern |
| dock | navigation | out | | | desktop-OS mimicry |
| knob | inputs | out | | | use `range` |
| swap | actions | out | | | animation trick |
| signature-pad | inputs | out | | | `use` only when the product signs |
| mockup | layout | out | | | device frame (`apps/mobile/devices.md`) |
| qr-code | data | out | | | asset |
| watermark | layout | out | | | asset |
| virtual-scroller | data | out | | | behavior: shown via `table` and `list` |

## Rules

- **Tokens only.** The `:root` block between `/* tokens:begin */` and `/* tokens:end */` is generated from DESIGN.md front matter, names one to one: `colors.primary` → `--color-primary`, `colors.surface-dark` → dark value of `--color-surface`, `rounded.md` → `--radius-md`, `spacing.lg` → `--space-lg`, `typography.body.fontSize` → `--type-body-size`. Paste in the output of `node <skill-dir>/scripts/sheet-check.mjs --print-tokens --design <DESIGN.md>`; never hand-type a value.
- **Product CSS:** the screens' own styles (pilot stylesheet, then the code's); the sheet adds only `.sheet-*` layout. Restyling only on the sheet is drift.
- **Forced states.** Hover, focus, pressed show via `data-force` in the real rule's selector list (`.btn:is(:hover, [data-force~=hover])`), so they can't drift. Every instance stays live.
- **Overlays.** A static labelled open copy in the flow, plus a trigger for the real one (`<dialog>`, `popover`, toast).
- **Markup contract** (`scripts/sheet-check.mjs` and probe read it): component = `<section data-component="<id>">`, one review unit; instance = `data-state="<state>"` (probe `stateLabel`); left out = `<li data-left-out="<id>">reason</li>`; a non-catalog component's `id` is its library file name.
- **Screen rules apply** (semantic elements, accessible names, visible focus, `UX-F1` targets, content visible at rest, both themes), not the stack threshold or screen tests (five-second, swap, silhouette, trunk).
- **Copy:** short product labels ("Dump hops", "Tank FV-3"), market formats, `[draft copy]` per `craft/copy.md`.

## Keep in step

Library file: `library/library.md` → Sync rules.

- DESIGN.md tokens or `settings` change: regenerate the token block, re-render, run Checks.
- A component file gains a variant or state: update its section the same run.
- Components index adds one: add a section; removes one: move it to **Not on this sheet** with `removed`.
- The header's `Generated from DESIGN.md <status>` line carries the sync date.
- Proof: `node <skill-dir>/scripts/sheet-check.mjs <sheet> --design <DESIGN.md> --surface <surface>` checks each required catalog id has a section or left-out reason, each Components index row (web) a section, each section its catalog states, the token block against DESIGN.md, and each forced state shares a selector with its real pseudo-class. Exit 1 on a Hard finding.

## Checks

Before showing, after each change:

1. `scripts/sheet-check.mjs` (above).
2. `scripts/slop-scan.mjs`: Floor and Hard 0; ignore stack count and `multiple-primary`. Fix a Hard finding in the product stylesheet, not only the sheet.
3. Probe (`quality/verify.md` → Probe), spec `templates/component-sheet.md` → Probe spec: every theme, phone and desktop small, overlay open states. `consistency` and `contrast` see every part and state at once.
4. Gate look tests for parts (`quality/gate.md` → Look: 1, 2 without the stack count, 8, 10, 12, 14).
5. Component review, isolation tier (`quality/review/component.md`; triggers: `quality/review/page.md` → When): each section a unit; probe `--units` (`scripts/probe/README.md` → Units) gives crops, slices, fingerprints. No page reviewers.
6. Nothing rendered: report opens **Not checked on screen** (`quality/verify.md` → Report).

Score line, beside the pilot's: `Sheet: <n> components · <n> left out · sync ✓ · scan ✓ · probe ✓ · units: <n> reviewed · <n> skipped`.
