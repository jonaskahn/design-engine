# Component page

Contents: When · Native or HTML · Where a native page lives · What it shows · Marks · Checks · Apps without a web page · Keep in step

One place that shows every part in the locked look, in every state and shipped theme. Two forms: **native**, drawn by the project's own components in its own framework, or **HTML**, the component sheet (`extras/elements/component-sheet.md`). Quick mockups and previews stay HTML, whatever the project uses (`intake/host.md` → Output).

## When

| moment | page |
|---|---|
| direction pick, pilot, any mockup | none: look not locked |
| final decision: design confirmed in `sketch`, or in `reshape` with a new direction, and a build or docs is an output | ask, in the question asked there anyway (`extras/delivery/pilot.md`) |
| user asks for it | ask only the form, when they named none |
| page exists | keep its form and keep it in step; never ask again |
| any other run, `part` and `tune` included | none |

Backfill, `tune`, `continue`, `review`, unattended runs on a library with a page: `extras/elements/component-sheet-sync.md` → When.

## Native or HTML

The user picks, one form is **Recommended**:

- **Framework known:** native. Known means named by the user, or listed under Stack by `project.mjs facts` for the folder of the screen (`intake/project.md` → Facts first). Named beats found. Several: the one that draws the confirmed screen.
- **No framework, or unsure:** HTML. A CSS tool (Tailwind, Bootstrap), jQuery or server templates are no component framework.
- **Framework named, nothing built here:** native only when this run builds the app; else HTML.

Ask, filled with what was found: "Component page, every part in every state? 1. In Vue, inside your Storybook: your real components, so it can't drift (**Recommended**, the project uses Vue 3.5) · 2. One HTML file: opens without the project, but it is a copy · 3. None." No answer: none. Unattended: none, listed as open. Record the answer as `settings.component-page` in a DESIGN.md that exists or is written (`delivery/design-md.md`).

## Where a native page lives

1. **A parts tool the project has** (facts line `Stories`: Storybook, Histoire, Ladle): there, as one story `Component page` that draws the whole page. New components get their own story too, written the way their siblings are.
2. **None:** a page that runs only in development, by the recipe for the framework in `extras/delivery/templates/component-page.md`. Never install Storybook or another tool for it unasked.
3. **Never in the shipped app.** After a production build: `node <skill-dir>/extras/scripts/sheet-check.mjs --shipped <build folder>`. Page found in it: Hard, fix the recipe. No build possible here: say "not checked in a build".

Files: one folder `component-page/` beside the project's components. Path goes in DESIGN.md's `Component page:` line.

## What it shows

Order, groups, ids and states: `extras/elements/component-sheet.md` → What it shows, → Catalog. What differs:

- **Real parts only.** Import the components the app uses. Never a copy, never a look written on the page. Page's own classes: `.sheet-*`, for layout alone.
- **Tokens from the running theme.** No token block, no typed value. DESIGN.md against the code: `project.mjs agree`.
- **Which parts:** those in the project, those the confirmed screens and the Components index need, and `core` rows the kit in use already has. A missing part that a screen needs: find or build it by `extras/elements/part-sources.md`.
- **A `core` part nobody needs yet** is not built for the page. It stands under **Not on this page** as "not in the project yet". The report counts them and offers them once: "14 standard parts are not built yet. Should I add them?"
- **Motion is live.** A part that moves has a control that plays it: toast, dialog, accordion, a list that changes order. Reduced motion is tried on the same control.

## Marks

Same marks as the sheet, so the checks read both:

- root `data-component-page`: `--shipped` looks for it;
- part `<section data-component="<id>">`; instance `class="sheet-state" data-state="<state>"`, both needed: UI kits write their own `data-state`; left out `<li data-left-out="<id>">reason</li>`;
- hover, focus and pressed: `data-force` on the part itself, `data-force-on="hover .row"` on the instance when the part takes no attribute from outside. `extras/delivery/templates/force-states.js`, copied beside the page, gives every real rule its forced twin. App's own styles stay untouched.
- Overlay: instance `open` holds the real trigger with `data-open`, label "Press to open". A static open copy only where the part can stand in the flow.

## Checks

Page running, after each change:

1. `node <skill-dir>/extras/scripts/sheet-check.mjs --url <page address> --design <DESIGN.md> --surface <surface>`: sections, left-out reasons, index and states as on a sheet; also Hard `page-state-empty` (an instance draws nothing), Soft `page-state-same` (forced state looks like the default: no style, or `data-force` on a wrapper). Storybook address: `iframe.html?id=<story id>&viewMode=story`. Exit 3: nothing was read, never a pass.
2. `scripts/slop-scan.mjs` on the component files and the page's folder; Floor and Hard 0. Ignore stack count and `multiple-primary` on the page.
3. Probe with the sheet's spec (`extras/delivery/templates/component-sheet.md` → Probe spec), `url` the running page. Steps 4 to 6 as for a sheet: `extras/elements/component-sheet.md` → Checks.
4. `--shipped` after a build.

Score line: `Component page: Vue, in Storybook · <n> components · <n> left out · check ✓ · scan ✓ · probe ✓ · not in the build ✓`.

## Apps without a web page

`extras/scripts/sheet-check.mjs` and the probe read a web page. Here the platform's own preview shows the parts, one preview per part and state, light and dark, at the largest text size too. Names follow the catalog ids (`extras/elements/components-native.md`).

| framework | page | needs |
|---|---|---|
| SwiftUI, UIKit, AppKit | `#Preview("button, pressed")` in the component's file; sample data in Development Assets, which never ship | Mac with Xcode |
| Jetpack Compose | `@Preview` functions in the `debug` source set | Android Studio |
| Flutter | `@Preview` from `package:flutter/widget_previews.dart`; `flutter widget-preview start` opens them in a browser (stable since 3.47). Native plugins and `dart:io` don't run there | Flutter SDK |
| React Native, Expo | its Storybook when the project has one; else a screen registered only when `__DEV__` is true | simulator or device |
| others (.NET MAUI, Qt, GTK, Avalonia) | a screen that only debug builds register | that system |

- SDK here: start the preview, look at every part, capture it (`extras/checks/capture-native.md`).
- Not here: write the previews, run what can run (compile, lint, source scan). The report opens with **Not checked on screen** and names who can look and how. Never draw an HTML copy and call it checked.

## Keep in step

`extras/elements/component-sheet-sync.md` → Keep in step. Real components follow by themselves: what can fall behind is a new part, a new state, a left-out reason.
