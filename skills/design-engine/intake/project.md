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
- **Code is the truth for what ships; DESIGN.md for token values.** File disagrees with code (state only in code, path moved): update the file, list the drift in Build Notes. Code value differs from the token: token conflict, one question; unattended, list it open and leave parts using that token unbuilt.
- A screen built from library components inherits their motion rows. Its Motion Map adds only its own moments.
- **Ledger is locked.** Signature, rejected defaults and Conventions bind every new screen and component. A new exception needs a reason and a source, never a quiet tell. Any subagent or later session that builds a part gets the ledger (with Conventions) and Avoid list in its instructions.
- **Existing library files stay in step.** Update the ones whose component or screen this run changed. Never start a library nobody asked for.

## Scan list

Only for what DESIGN.md is missing or leaves open:

- tokens: `*.tokens.json`, Style Dictionary configs, Tailwind `@theme` blocks, `tailwind.config.*`, CSS custom properties on `:root` and their dark counterpart;
- component-library themes: MUI `createTheme`, Chakra, Mantine, shadcn `components.json` with `globals.css`;
- fonts that actually load: `@font-face`, `next/font`, `<link>`;
- native resources: Xcode asset catalogs and Color sets, SwiftUI `Color`/`Font` extensions, `colors.xml`, `themes.xml`, Compose `Theme.kt`, XAML `ResourceDictionary` and `ThemeDictionaries`, GTK CSS, Kirigami/QML theme use, Flutter `ThemeData`;
- layout: the shell (route layouts: `app/layout.tsx`, `_layout`, `App.vue`; root views: `Scaffold`, `NavigationSplitView`, `NavigationView`, the main window), breakpoints and container widths (Tailwind `screens` and `container`, media queries, size classes), grid columns, sticky or fixed regions, the scrolling element, page patterns two or more screens share;
- brand assets: logos, guideline PDFs, screenshots, Figma exports; a live URL, when given.
