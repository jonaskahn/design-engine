# Design Engine site

The home page, docs and live demos of [Design Engine](https://github.com/jonaskahn/design-engine), served by GitHub Pages from this branch.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

```text
index.html              home page: line-up, gallery by kind, install
docs/                   usage guide: getting started, modes, platforms, output, checks
sources/index.html      live viewer: every demo, its DESIGN.md and its prompt
sources/apps.js         the list of demos that the viewer shows
sources/design-docs.js  a copy of every DESIGN.md; update it when a DESIGN.md changes
sources/<kind>/<app>/   one demo: HTML screens, DESIGN.md, prompt.txt
assets/css/site.css     one stylesheet, light and dark
assets/js/theme.js      light, dark or the device's setting; loads before the page is drawn
assets/js/site.js       menu, copy buttons, line-up, install tabs, current kind
assets/js/viewer.js     the live viewer
assets/fonts/           Anek Latin, SIL Open Font License (OFL.txt)
assets/img/demo/        screenshots (WebP), each in two sizes
```

Icons: [Phosphor](https://phosphoricons.com), MIT license.

Preview locally: `python3 -m http.server -d .` and open http://localhost:8000.

To publish: Settings → Pages → Build and deployment → Deploy from a branch → `gh-pages`, folder `/ (root)`.
