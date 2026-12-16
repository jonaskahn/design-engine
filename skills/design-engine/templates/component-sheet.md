# Component sheet template

Contents: Page · Probe spec

The skeleton for `previews/components.html` (`apps/web/component-sheet.md`). Only the sheet's own frame is fixed here. Every component style comes from the product's stylesheet, and every value from DESIGN.md. Change the frame's look to sit quietly under the product's: it uses the product's tokens too.

## Page

```html
<!DOCTYPE html>
<html lang="<market language>">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><Product> component sheet</title>
<style>
/* tokens:begin — generated from DESIGN.md <status>; never edit by hand */
/* write this block with: node <skill-dir>/scripts/sheet-check.mjs --print-tokens --design DESIGN.md */
:root {
  color-scheme: light dark;
  --color-surface: light-dark(<colors.surface>, <colors.surface-dark>);
  --color-on-surface: light-dark(<colors.on-surface>, <colors.on-surface-dark>);
  --color-primary: light-dark(<colors.primary>, <colors.primary-dark>);
  /* … one line per color role; a role with no -dark key repeats its value */
  --type-body-family: <typography.body.fontFamily>;
  --type-body-size: <typography.body.fontSize>;
  --type-body-leading: <typography.body.lineHeight>;
  /* … --type-<token>-family | -size | -weight | -leading | -tracking per typography token */
  --radius-sm: <rounded.sm>;
  --space-md: <spacing.md>;
}
:root[data-theme=light] { color-scheme: light; }
:root[data-theme=dark] { color-scheme: dark; }
/* tokens:end */

/* the product's component stylesheet: linked or pasted whole, never edited for the sheet */
</style>
<style>
/* sheet frame only: .sheet-* classes */
.sheet-group { padding-block: var(--space-xl); }
.sheet-component { display: grid; gap: var(--space-md); padding-block: var(--space-lg); }
.sheet-states { display: flex; flex-wrap: wrap; gap: var(--space-lg); align-items: start; }
.sheet-state { display: grid; gap: var(--space-xs); justify-items: start; }
.sheet-label { font-size: var(--type-caption-size); color: var(--color-on-surface-variant); }
.sheet-phone { inline-size: 360px; max-inline-size: 100%; }
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to the components</a>
<header class="sheet-head">
  <h1><Product> components</h1>
  <p>Generated from DESIGN.md <status> · density <level> · market <locale> · icons <set>, <level></p>
  <fieldset class="sheet-theme"><legend>Theme</legend><!-- radio: system, light, dark, high contrast when shipped --></fieldset>
  <nav aria-label="Groups"><!-- one link per group: Foundations, Actions, Inputs, Navigation, Feedback, Overlays, Layout, Data, then the surface's groups --></nav>
</header>
<main id="main">
  <section class="sheet-group" id="actions" aria-labelledby="g-actions">
    <h2 id="g-actions">Actions</h2>

    <section class="sheet-component" data-component="button" aria-labelledby="c-button">
      <h3 id="c-button">Button</h3>
      <p>Primary for the one main action in a region; secondary and tertiary for the rest.</p>
      <div class="sheet-states">
        <div class="sheet-state" data-state="default"><button class="btn btn-primary">Log reading</button><span class="sheet-label">Default</span></div>
        <div class="sheet-state" data-state="hover"><button class="btn btn-primary" data-force="hover">Log reading</button><span class="sheet-label">Hover</span></div>
        <div class="sheet-state" data-state="focus"><button class="btn btn-primary" data-force="focus">Log reading</button><span class="sheet-label">Focus</span></div>
        <div class="sheet-state" data-state="pressed"><button class="btn btn-primary" data-force="pressed">Log reading</button><span class="sheet-label">Pressed</span></div>
        <div class="sheet-state" data-state="disabled"><button class="btn btn-primary" disabled>Log reading</button><span class="sheet-label">Disabled: no tank picked</span></div>
        <div class="sheet-state" data-state="pending"><button class="btn btn-primary" aria-busy="true" aria-disabled="true">Saving…</button><span class="sheet-label">Pending</span></div>
      </div>
      <!-- then one row per variant the library defines: secondary, tertiary, destructive, icon and label, sizes -->
    </section>
  </section>
  <!-- … every group, every catalog component the sheet carries -->

  <section class="sheet-group" id="left-out" aria-labelledby="g-left-out">
    <h2 id="g-left-out">Not on this sheet</h2>
    <ul>
      <li data-left-out="carousel">Carousel: no screen uses one.</li>
    </ul>
  </section>
</main>
<script>
// theme switch: sets data-theme on <html>; "system" removes it. Remembered only for this viewer, never required.
</script>
</body>
</html>
```

Forced states in the product's stylesheet, one selector list each:

```css
.btn-primary:is(:hover, [data-force~=hover]) { background: var(--color-primary-hover); }
.btn:is(:focus-visible, [data-force~=focus]) { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.btn:is(:active, [data-force~=pressed]) { background: var(--color-primary-pressed); }
```

## Probe spec

Saved as `.design-engine/probes/components.probe.mjs` (`templates/probe-spec.md`). Most states sit on the page at once, so one `default` run per theme and device covers them; the overlay states open the real ones. For component review run it with `--units`: each `<section data-component>` is a unit and each instance's `data-state` is its state label, so the sheet needs no `units` map. The phone device has `touch: true`, so targets there are checked at the coarse-pointer size.

```js
export const spec = {
  name: 'components',
  url: '<library>/previews/components.html',
  density: '<settings.density>',
  devices: [
    { name: 'phone', width: 360, height: 800, touch: true },
    { name: 'desktop small', width: 1280, height: 720 },
  ],
  themes: [
    { name: 'light', actions: [{ attr: ['html', 'data-theme', 'light'] }] },
    { name: 'dark', actions: [{ attr: ['html', 'data-theme', 'dark'] }] },
  ],
  states: [
    { name: 'default' },
    { name: 'toast open', actions: [{ click: '[data-component=toast] [data-open]' }, { wait: 300 }] },
    { name: 'sheet open', actions: [{ click: '[data-component=dialog] [data-open]' }, { wait: 300 }] },
    { name: 'menu open', actions: [{ click: '[data-component=menu] [aria-haspopup=menu]' }] },
  ],
  noStates: {
    pressed: 'shown on the page with data-force=pressed',
    selected: 'shown on the page',
    disabled: 'shown on the page',
    empty: 'shown on the page',
    loading: 'shown on the page',
    error: 'shown on the page',
  },
  roles: { '.sheet-label': 'text' },
  exceptions: [],
  bottomLine: [],
};
export default spec;
```
