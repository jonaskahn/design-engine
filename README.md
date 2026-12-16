# Design Engine site

The landing page and docs for [Design Engine](https://github.com/jonaskahn/design-engine), served by GitHub Pages from this branch.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

```text
index.html          landing page
docs/               usage guide: getting started, modes, platforms, output, checks
sources/            interactive HTML demos, separated Cover Flow previews, and DESIGN.md specs
assets/css/site.css one stylesheet, light and dark
assets/js/site.js   menu, copy buttons, tabs, demo coverflow, screenshot viewer, docs contents
assets/img/         logo, favicon, demo screenshots (WebP, resized from assets/demo on main)
```

Preview locally: `python3 -m http.server -d .` and open http://localhost:8000.

To publish: Settings → Pages → Build and deployment → Deploy from a branch → `gh-pages`, folder `/ (root)`.
