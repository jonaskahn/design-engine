# Detect in code

Lazy: read when DESIGN.md is missing or leaves values open (`intake/request.md → Detect`, step 3).

## Scan list

- tokens: `*.tokens.json`, Style Dictionary configs, Tailwind `@theme` blocks, `tailwind.config.*`, CSS custom properties on `:root` and their dark counterpart;
- component-library themes: MUI `createTheme`, Chakra, Mantine, shadcn `components.json` with `globals.css`;
- fonts that actually load: `@font-face`, `next/font`, `<link>`;
- native resources: Xcode asset catalogs and Color sets, SwiftUI `Color`/`Font` extensions, `colors.xml`, `themes.xml`, Compose `Theme.kt`, XAML `ResourceDictionary` and `ThemeDictionaries`, GTK CSS, Kirigami/QML theme use, Flutter `ThemeData`, Qt style signals (`extras/platforms/qt/look.md → Detect`);
- layout: the shell (route layouts: `app/layout.tsx`, `_layout`, `App.vue`; root views: `Scaffold`, `NavigationSplitView`, `NavigationView`, the main window), breakpoints and container widths (Tailwind `screens` and `container`, media queries, size classes), grid columns, sticky or fixed regions, the scrolling element, page patterns two or more screens share;
- brand assets: logos, guideline PDFs, screenshots, Figma exports; a live URL, when given.
