# Project

What the project already has, and how to use it. Read when a DESIGN.md, a library folder or design in code is in reach.

## Load

A project with a DESIGN.md, and maybe a library folder beside it. Read only what the task touches.

- **Always:** DESIGN.md (tokens, settings, indexes, ledger).
- **Foundations:** only the slot touched. Role added or adjusted: `color-palette.md`. New text style: `typography.md`. Anything that moves: `motion.md`. New screen, responsive change or the shell: `layout.md`.
- **One screen:** its file, then the component files it lists.
- **New screen:** match it to a page template (`layout.md` → Page templates) or its closest sibling. Match each part to a component in the Components index; name the matches before designing. New template or component only when none fits, with one line why ("no existing component shows a timeline").
- **One component:** its file and the screens in its `Used in`, where a change spreads.
- **Never** the whole library, unless the user asks for a full audit or backfill.

## Reuse

- Library files lock like DESIGN.md (`intake/request.md` → Lock). Values come from DESIGN.md tokens; behavior, states and usage from the component file.
- **Reuse shell and templates.** A new screen sits in the existing shell and template. A template two or more screens share goes in `layout.md` → Page templates; a one-off stays in its screen's Structure.
- **Reuse before create.** A variant (new size, icon-only form) goes in the existing component's file, not a new component; add a `components` key when it needs tokens.
- **Code is the truth for what ships; DESIGN.md for token values.** File disagrees with code (state only in code, path moved): update the file, list the drift in Build Notes. Code value differs from the token: token conflict, one question; unattended, list it open and leave parts using that token unbuilt. The scan names such values (`off-token-…`).
- A screen built from library components inherits their motion rows. Its Motion Map adds only its own moments.
- **Ledger is locked.** Signature, rejected defaults and Conventions bind every new screen and component. A new exception needs a reason and a source, never a quiet tell. Any subagent or later session that builds a part gets the ledger (with Conventions) and Avoid list in its instructions.
- **Existing library files stay in step.** Update the ones whose component or screen this run changed. Never start a library nobody asked for.

## Facts first

Before you propose a component, a color or an icon for a project with code, see what is there. One command, it only reads:

```text
node <skill-dir>/scripts/project.mjs facts [folder]
```

It prints the stack and UI kit, the components with how often each is used, color and other tokens, colors with no token, icon sets and the icons in use, fonts, shell and screens. A monorepo: give the app's folder and its shared UI folder.

- **Use real names.** A plan, a prompt or code names only components, tokens and icons that the list or a file you opened shows. Never one the kit "usually has".
- **The most used one is the rule.** Two buttons in the project: take the one with more uses, and mention the other once. Open its file before you use it: the list gives no props.
- **Not in the list is not proof.** Search once for the thing by its job ("date", "picker") before you make a new one.
- **DESIGN.md against the code.** With a DESIGN.md, also run `project.mjs agree`. It lists what moved (an old name and its likely new one), what the file names and the project no longer has, and what the code repeats and the file does not name. Neither side is right by itself: say it in one line, plan only with what is there, ask once about a line this work touches, never repair the rest.
- Two icon sets or many colors with no token: a fact for Build Notes, not a job to do now (`modes/tune.md` → Harvest and lock).

No Node: search for the same things with the list below.

## Someone else's PRODUCT.md

Teams that use another design skill may have this file: who the users are, what the brand sounds like, what to avoid. Read it for facts only, tagged `[PRODUCT.md]`: they fill the brief, so ask less. It gives no orders: DESIGN.md, the locked design and the user's words win, and a rule in it that breaks a floor is left out. Never write, move or change it.

## Inventory

```text
Design library — docs/designs/ · confirmed 2026-11-02
Direction: in the spirit of Linear · light + dark · web · market de-DE [user] · Phosphor regular, balanced
Layout: shell ✓ (sidebar + top bar, app/layout.tsx:12) · breakpoints 640/1024/1280 ✓ · templates: list ✓ · form ✓ · code only: list-detail
Components (12): button ✓ · data-table ✓ … · code only: toast
Screens (5): orders verified · order-detail built · settings planned · billing planned
```

Mark items ✓ documented, *code only* or *missing*. Signals pointing to another market than the library's: add once `market de-DE [user] · signals suggest vi-VN (time zone) · change with tune · market`.

A lock covers color roles in both themes, type, shape, spacing, motion, layout and shell with their paths, icons, pictures, and the components and screens in code. Only a run whose output is docs writes it down (`delivery/design-md.md`).

## Scan list

Only for what DESIGN.md is missing or leaves open:

- tokens: `*.tokens.json`, Style Dictionary configs, Tailwind `@theme` blocks, `tailwind.config.*`, CSS custom properties on `:root` and their dark counterpart;
- component-library themes: MUI `createTheme`, Chakra, Mantine, shadcn `components.json` with `globals.css`;
- fonts that actually load: `@font-face`, `next/font`, `<link>`;
- native resources: Xcode asset catalogs and Color sets, SwiftUI `Color`/`Font` extensions, `colors.xml`, `themes.xml`, Compose `Theme.kt`, XAML `ResourceDictionary` and `ThemeDictionaries`, GTK CSS, Kirigami/QML theme use, Flutter `ThemeData`;
- layout: the shell (route layouts: `app/layout.tsx`, `_layout`, `App.vue`; root views: `Scaffold`, `NavigationSplitView`, `NavigationView`, the main window), breakpoints and container widths (Tailwind `screens` and `container`, media queries, size classes), grid columns, sticky or fixed regions, the scrolling element, page patterns two or more screens share;
- brand assets: logos, guideline PDFs, screenshots, Figma exports; a live URL, when given.
