# Component page template

Contents: Recipe per framework · Page · Vue · React

Skeleton for a native component page; rules: `extras/elements/component-page.md`. Recipes tried on 2027-01-02 with Vite 8.4 (Vue, React, Svelte), Next 16.5, Nuxt 4.7, SvelteKit 3.7 and Astro 7.5: page opens in development, `--shipped` finds nothing in the build. Storybook 11.1 with Vue: page opens and passes its check.

## Recipe per framework

`<parts>` is the project's component folder. Path in the browser: `/component-page`, or `/component-page.html` with Vite.

| project | files | why it never ships |
|---|---|---|
| Storybook | `<parts>/component-page/ComponentPage.stories.*`, one story, `layout: 'fullscreen'`, `watchStates()` once mounted | stories are no part of the app |
| Vite app (Vue, React, Svelte, Solid, Preact, Lit) | `component-page.html` in the root beside `index.html`, its script loads `<parts>/component-page/main.*`. Import the app's global styles and plugins there | `vite build` takes `index.html` alone. `build.rollupOptions.input` set: leave the page out of it |
| Next.js | `app/component-page/page.dev.tsx`; in `next.config`: `export default (phase) => ({ ...config, pageExtensions: phase === PHASE_DEVELOPMENT_SERVER ? ['dev.tsx', 'tsx', 'ts'] : ['tsx', 'ts'] })`, constant from `next/constants.js`; keep extensions the project already has | build knows no `dev.tsx` page |
| Nuxt | `app/pages/component-page.vue`; in `nuxt.config`: `$production: { ignore: ['**/pages/component-page.vue'] }` | page is ignored in the build |
| SvelteKit | `src/routes/component-page/+page.js`: `if (import.meta.env.DEV) return { Page: (await import('<path>/ComponentPage.svelte')).default };` then `error(404, 'Not found')`; `+page.svelte` draws `<data.Page />` | import sits in the branch the build drops. Turned around (`if (!DEV) error(…)` first) the page does ship |
| Astro | page outside `src/pages`; an integration in `astro.config` calls `injectRoute` in `astro:config:setup` when `command === 'dev'` | no route in the build |
| Angular, others | Storybook when there; else a route the production configuration replaces (Angular: `fileReplacements`). Not tried: prove it with `--shipped` | |

## Page

What the framework must draw, in any syntax. Frame classes, groups and header: `extras/delivery/templates/component-sheet.md` → Page; only the layout styles are copied from there, no token block.

```html
<main class="sheet-page" data-component-page>
  <header class="sheet-head"><h1><Product> components</h1> <!-- theme switch sets the app's own theme, group links --></header>
  <section class="sheet-group" id="actions" aria-labelledby="g-actions">
    <h2 id="g-actions">Actions</h2>
    <section class="sheet-component" data-component="button" aria-labelledby="c-button">
      <h3 id="c-button">Button</h3><p>One filled button for the main action of a region.</p>
      <div class="sheet-states"><!-- State, one per instance --></div>
    </section>
  </section>
  <section class="sheet-group" id="left-out"><h2>Not on this page</h2><ul><li data-left-out="carousel">carousel: no screen uses one</li></ul></section>
</main>
```

Two small helpers, `Part` and `State`, keep the page short. Every `.sheet-*` grid gets `grid-template-columns: minmax(0, 1fr)`, or a wide part makes the page scroll sideways on a phone. No border or fill on `.sheet-group`: the probe takes it for a card. The theme switch is made of the app's own buttons.

## Vue

```vue
<!-- State.vue -->
<script setup>defineProps({ is: String, label: String });</script>
<template><div class="sheet-state" :data-state="is"><slot /><span class="sheet-label">{{ label }}</span></div></template>
```

```vue
<!-- in ComponentPage.vue -->
<Part id="button" name="Button" use="One filled button for the main action of a region.">
  <State is="default" label="Default"><AppButton>Log a harvest</AppButton></State>
  <State is="hover" label="Hover"><AppButton data-force="hover">Log a harvest</AppButton></State>
  <State is="disabled" label="Disabled: no line picked"><AppButton disabled>Log a harvest</AppButton></State>
</Part>
<Part id="list" name="Harvest list" use="Lines move to their new place.">
  <State is="hover" label="Hover" data-force-on="hover .line"><HarvestList :lines="lines" /></State>
</Part>
```

```js
// main.js, loaded by component-page.html
import { createApp } from 'vue';
import '../app.css'; // the app's own styles first, then the frame
import './frame.css';
import ComponentPage from './ComponentPage.vue';
import { watchStates } from './force-states.js';
createApp(ComponentPage).mount('#component-page');
watchStates();
```

## React

```jsx
const State = ({ is, label, children, ...rest }) => <div className="sheet-state" data-state={is} {...rest}>{children}<span className="sheet-label">{label}</span></div>;
```

`watchStates()` after `createRoot(…).render(<ComponentPage />)`; in Next.js in a `useEffect` of a client component.
