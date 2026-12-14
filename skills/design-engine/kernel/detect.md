# Detect

Every run with a project, attachment, URL or screenshot in reach. Before any question. Read only design-bearing files. Never open `.env`, credentials or secrets.

## Look

1. **DESIGN.md**: repo root, then `docs/`, then `design/`. Read its front matter (`settings:` and tokens), the Components index and the Screens index.
2. **Library**: the folder in `settings.library`, else `docs/designs/`. List the files. Don't read them (`_shared/library/library.md` → Load).
3. **Code**, for what DESIGN.md leaves open:
   - token files (`*.tokens.json`, Style Dictionary configs);
   - Tailwind `@theme` blocks, `tailwind.config.*`;
   - CSS custom properties on `:root` and their dark counterpart;
   - component-library themes: MUI `createTheme`, Chakra, Mantine, shadcn `components.json` with `globals.css`;
   - fonts that actually load: `@font-face`, `next/font`, `<link>`;
   - native resources: Xcode asset catalogs and Color sets, SwiftUI `Color`/`Font` extensions, `colors.xml`, `themes.xml`, Compose `Theme.kt`, XAML `ResourceDictionary` and `ThemeDictionaries`, GTK CSS, Kirigami/QML theme use, Qt style sheets and the Qt Quick Controls style (`qtquickcontrols2.conf`, `QT_QUICK_CONTROLS_STYLE`, `QQuickStyle::setStyle`, a `QtQuick.Controls.<Style>` import), Flutter `ThemeData`;
   - layout: the shell (route layouts such as `app/layout.tsx`, `_layout`, `App.vue`; root views such as `Scaffold`, `NavigationSplitView`, `NavigationView`, the main window), breakpoints and container widths (Tailwind `screens` and `container`, media queries in use, size classes), grid columns, sticky or fixed regions, which element scrolls, page patterns two or more screens share;
   - brand assets: logos, guideline PDFs, screenshots, Figma exports;
   - a live URL, when given.
4. Components and screens in code that the indexes don't list.
5. Pilot leftovers: files in `previews/`, or `settings.status: draft`.
6. Market signals, below.
7. Look signals: `settings.look`, tokens or a theme in code, a brand guide, a reference or a described look in the request. Any one settles the look question (`kernel/questions.md` → Look). None, on a native target: the look is open.

### Market signals

Read to suggest a market, never to decide one (`_shared/markets/index.md` → Choose). Each signal keeps its basis.

- **Product** first: `settings.market`, the audience the request names, i18n config and locale files, strings and content, currency, payment methods, tax and legal terms, address and phone formats, the domain, store listings.
- **Environment** second: the time zone, the OS locale, a location the user states. A language alone, or a UTC offset shared by several countries, points nowhere.
- Never geolocate or look up an IP. Never save the raw signal. Only the chosen market, and a market the user rejected, go in DESIGN.md.

Untouched framework defaults are not a design: stock shadcn, Tailwind indigo, the Flutter or Compose template purple. Treat them as unset. Platform system colors used as-is are a design choice: lock them as "platform default".

## State

| found | state | next |
|---|---|---|
| DESIGN.md with `status: confirmed <date>` | confirmed library | locked; no direction pick or pilot unless reshape reopens slots |
| design in code, no DESIGN.md | code-only design | lock it; backfill when the run writes files (`_shared/library/library.md` → Write) |
| `status: draft`, or previews without DESIGN.md | pilot pending | resume at the pilot with the recorded direction |
| nothing | new design | full `sketch` with a pilot |

## Lock

A found design is locked: suggestions extend it and never replace it. No value is invented over it.

- Record every value with its source: `file:line`, URL or attachment name.
- Exact values, never "close to".
- A missing role derives from the locked set (a dark neutral from the brand hue). Label it *derived*.
- A gap the locked set can't settle becomes one question with a **Recommended** answer.
- A conflict follows `kernel/rules.md` → Precedence.
- Skip every question the lock answers. State "locked from <source>".
- Locked means not re-asked, never closed. The user can reopen any locked value at any time: `tune` for one slot, `reshape` for many. State the cost once. Nothing reopens a lock on its own.
- Partial design: lock what exists. The direction pick runs only for the open slots.

The inventory captures: color roles with dark counterparts · type families, scale, weights · radius, spacing, elevation · motion (durations, easings, springs, native transitions in use) · layout: shell regions, navigation model and capacity, container widths, breakpoints, shared page templates, with paths · component conventions and signature moves · components and screens in code, with paths · logo and imagery treatment. When the run writes files, this becomes DESIGN.md and the foundation files.

## User store

After the project. Location: `$DESIGN_ENGINE_HOME`, else `~/.design-engine/` (`%USERPROFILE%\.design-engine\` on Windows).

- No folder: say nothing, continue.
- Read `memory.md` and `index.md` only.
- Open an entry only when its index row matches the task on kind, app type and market.
- What the store may change: `kernel/rules.md` → Precedence. Writing: `_shared/library/user-store.md`.

## Inventory

Report before anything else. A statement, not a question.

```text
Route: tune · web · application · confirmed library · load 7 files
Design library — docs/designs/ · confirmed 2026-11-02
Direction: in the spirit of Linear · light + dark · web · market de-DE [user] · Phosphor regular, balanced
Foundations: palette ✓ · type ✓ · layout ✓ · motion ✓ · shapes inline
Layout: shell ✓ (sidebar + top bar, app/layout.tsx:12) · breakpoints 640/1024/1280 ✓ · templates: list ✓ · form ✓ · code only: list-detail
Components (12): button ✓ · text-field ✓ · data-table ✓ … · code only: toast, date-picker
Screens (5): orders verified · order-detail built · settings planned · billing planned
User store — memory 14 lines · 2 entries match (styles/harbour-signal, markets/de-de)
```

Mark each item ✓ documented, *code only* or *missing*. Nothing found: "No existing design", one line. No store: no store line.
The market always shows with its origin. When the signals point to another market than the library's, add it once: `market de-DE [user] · signals suggest vi-VN (time zone) · change with tune · market`.
