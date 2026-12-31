// Writes before.json, after.json, android.json, pictures.json and covered.json: hand-written records in the probe's node format (extras/scripts/probe/README.md),
// shaped after the "icon buttons touch the edge" bug. Run once after changing a fixture; check.mjs reads the JSON.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
let id = 0;
const node = (o) => ({
  id: id++, parent: 0, tag: 'button', role: 'button', size: 'default', name: '', text: '', ink: null,
  padding: [0, 0, 0, 0], border: [0, 0, 0, 0], borderColor: 'rgb(0, 0, 0)', bg: 'rgba(0, 0, 0, 0)', behind: 'rgb(255, 255, 255)',
  color: 'rgb(17, 24, 39)', font: { size: 17, weight: 500, lineHeight: 22 }, radius: 10, position: 'static', z: 0,
  overflow: { by: 0, clipped: false, ellipsis: false, scrolls: false }, interactive: true, disabled: false,
  icon: false, iconOnly: false, iconSide: null, drawsBox: true, floating: false, inlineText: false, inline: [],
  platform: null, selected: false, cascade: {}, stacked: false, ...o, hit: o.hit || { w: o.box.w, h: o.box.h },
});
const lost = (prop, value, comp, compValue, extra = {}) => ({ [prop]: { value, won: '.app button', spec: [0, 1, 1], important: false, global: true, inline: false, lost: [{ sel: comp, spec: [0, 1, 0], value: compValue, important: false, global: false, inline: false }], ...extra } });
const padLost = (comp, v) => ({ ...lost('padding-left', '0px', comp, `${v}px`), ...lost('padding-right', '0px', comp, `${v}px`) });

function before() {
  id = 0;
  const root = { ...node({ sel: 'main.app', tag: 'main', role: 'box', box: { x: 0, y: 0, w: 402, h: 874 }, interactive: false, bg: 'rgb(255, 255, 255)' }), parent: null };
  return {
    page: '/preview/ios.html', device: 'iPhone 18 Pro', platform: 'ios', theme: 'light', state: 'default',
    viewport: { w: 402, h: 874 }, scroll: { w: 402, h: 874 }, safeArea: { top: 62, bottom: 34 },
    nodes: [
      root,
      // icon button: the reset took its padding, the glyph touches the edge (visual inset 2pt)
      node({ sel: 'main.app > button.icon-btn', role: 'icon-button', iconOnly: true, icon: true, name: 'Search', box: { x: 16, y: 70, w: 44, h: 44 }, ink: { x: 18, y: 72, w: 40, h: 40 }, bg: 'rgb(238, 241, 246)', cascade: padLost('.icon-btn', 10) }),
      // text button with zero padding: the label sits on the edge
      node({ sel: 'main.app > button.btn', text: 'Save', box: { x: 70, y: 70, w: 40, h: 44 }, ink: { x: 70, y: 81, w: 40, h: 22 }, bg: 'rgb(31, 94, 255)', color: 'rgb(255, 255, 255)', cascade: padLost('.btn', 16) }),
      // the centred flex:1 button: plenty of space on screen, none guaranteed
      node({ sel: 'div.actions > button.cta', text: 'Continue', box: { x: 16, y: 780, w: 370, h: 48 }, ink: { x: 166, y: 793, w: 70, h: 22 }, bg: 'rgb(31, 94, 255)', color: 'rgb(255, 255, 255)', cascade: padLost('.cta', 16) }),
      // unselected topic: the reset took its background, so it draws nothing (cascade, Soft)
      node({ sel: 'main.app > button.topic', role: 'chip', text: 'Travel', drawsBox: false, box: { x: 16, y: 130, w: 64, h: 44 }, ink: { x: 28, y: 141, w: 40, h: 22 }, padding: [6, 12, 6, 12], cascade: lost('background-color', 'rgba(0, 0, 0, 0)', '.topic', 'rgb(238, 241, 246)') }),
      // three selected topics: one is padded twice as wide as the others (consistency, Soft)
      node({ sel: 'main.app > button.topic.on:nth(1)', role: 'chip', text: 'Food', box: { x: 90, y: 130, w: 64, h: 44 }, ink: { x: 102, y: 141, w: 40, h: 22 }, padding: [6, 12, 6, 12], bg: 'rgb(31, 94, 255)', color: 'rgb(255, 255, 255)', radius: 999, selected: true }),
      node({ sel: 'main.app > button.topic.on:nth(2)', role: 'chip', text: 'Art', box: { x: 164, y: 130, w: 64, h: 44 }, ink: { x: 176, y: 141, w: 40, h: 22 }, padding: [6, 12, 6, 12], bg: 'rgb(31, 94, 255)', color: 'rgb(255, 255, 255)', radius: 999, selected: true }),
      node({ sel: 'main.app > button.topic.on:nth(3)', role: 'chip', text: 'Music', box: { x: 238, y: 130, w: 96, h: 44 }, ink: { x: 266, y: 141, w: 40, h: 22 }, padding: [6, 28, 6, 28], bg: 'rgb(31, 94, 255)', color: 'rgb(255, 255, 255)', radius: 999, selected: true }),
      // FAB: the inline bottom beats .fab { bottom: 96px } and drops it onto the CTA (floating, Hard; cascade, Soft)
      node({ sel: 'main.app > button.fab', role: 'fab', iconOnly: true, icon: true, name: 'New', position: 'fixed', floating: true, box: { x: 330, y: 760, w: 56, h: 56 }, ink: { x: 346, y: 776, w: 24, h: 24 }, padding: [16, 16, 16, 16], bg: 'rgb(31, 94, 255)', color: 'rgb(255, 255, 255)', radius: 16,
        inline: ['bottom'], cascade: { bottom: { value: '58px', won: 'style', spec: [1, 0, 0], important: false, global: false, inline: true, lost: [{ sel: '.fab', spec: [0, 1, 0], value: '96px', important: false, global: false, inline: false }] } } }),
      // toast across the bottom: it overlaps the FAB and reaches into the home indicator area
      node({ sel: 'div.toast', role: 'toast', tag: 'div', interactive: false, text: 'Saved', position: 'fixed', floating: true, box: { x: 16, y: 800, w: 370, h: 48 }, padding: [12, 16, 12, 16], bg: 'rgb(32, 33, 36)', color: 'rgb(255, 255, 255)' }),
      // the pile: two cards stacked with fills too close to tell apart
      node({ sel: 'div.stack > div.pile-1', role: 'card', tag: 'div', interactive: false, box: { x: 24, y: 200, w: 354, h: 160 }, padding: [16, 16, 16, 16], bg: 'rgb(244, 245, 247)', behind: 'rgb(255, 255, 255)' }),
      node({ sel: 'div.stack > div.pile-2', role: 'card', tag: 'div', interactive: false, stacked: true, box: { x: 32, y: 210, w: 338, h: 160 }, padding: [16, 16, 16, 16], bg: 'rgb(236, 238, 242)', behind: 'rgb(244, 245, 247)' }),
      // a close button under the iOS hit area, and a caption too faint to read
      node({ sel: 'header > button.close', role: 'icon-button', iconOnly: true, icon: true, name: 'Close', box: { x: 360, y: 70, w: 28, h: 28 }, ink: { x: 366, y: 76, w: 16, h: 16 }, bg: 'rgb(238, 241, 246)', radius: 14 }),
      node({ sel: 'p.caption', role: 'text', tag: 'p', interactive: false, drawsBox: false, text: 'Updated two minutes ago', box: { x: 16, y: 380, w: 200, h: 18 }, color: 'rgb(170, 175, 182)', font: { size: 13, weight: 400, lineHeight: 18 } }),
      // a label longer than its button, cut with no ellipsis
      node({ sel: 'main.app > button.btn.wide', text: 'Add to reading list', box: { x: 16, y: 420, w: 120, h: 44 }, ink: { x: 28, y: 431, w: 96, h: 22 }, padding: [11, 12, 11, 12], bg: 'rgb(31, 94, 255)', color: 'rgb(255, 255, 255)', overflow: { by: 38, clipped: true, ellipsis: false, scrolls: false } }),
    ],
  };
}

function after() {
  const r = before();
  const fix = (sel, o) => Object.assign(r.nodes.find((n) => n.sel === sel), o, o.box ? { hit: { w: o.box.w, h: o.box.h } } : {});
  fix('main.app > button.icon-btn', { ink: { x: 26, y: 80, w: 24, h: 24 }, padding: [10, 10, 10, 10], cascade: {} });
  fix('main.app > button.btn', { box: { x: 70, y: 70, w: 72, h: 44 }, ink: { x: 86, y: 81, w: 40, h: 22 }, padding: [11, 16, 11, 16], cascade: {} });
  fix('div.actions > button.cta', { padding: [13, 16, 13, 16], box: { x: 16, y: 700, w: 370, h: 48 }, ink: { x: 166, y: 713, w: 70, h: 22 }, cascade: {} });
  fix('main.app > button.topic', { drawsBox: true, bg: 'rgb(238, 241, 246)', radius: 999, cascade: {} });
  fix('main.app > button.topic.on:nth(3)', { box: { x: 238, y: 130, w: 64, h: 44 }, ink: { x: 250, y: 141, w: 40, h: 22 }, padding: [6, 12, 6, 12] });
  fix('main.app > button.fab', { box: { x: 330, y: 620, w: 56, h: 56 }, ink: { x: 346, y: 636, w: 24, h: 24 }, inline: [], cascade: {} });
  fix('div.toast', { box: { x: 16, y: 760, w: 370, h: 48 } });
  fix('div.stack > div.pile-2', { border: [1, 1, 1, 1], borderColor: 'rgb(118, 123, 133)' });
  fix('header > button.close', { box: { x: 346, y: 62, w: 44, h: 44 }, ink: { x: 360, y: 76, w: 16, h: 16 } });
  fix('p.caption', { color: 'rgb(95, 99, 104)' });
  fix('main.app > button.btn.wide', { box: { x: 16, y: 420, w: 180, h: 44 }, overflow: { by: 0, clipped: false, ellipsis: false, scrolls: false } });
  r.state = 'default (fixed)';
  return r;
}

// Android (M3 table in platforms/android/look.md): a filled button at 16dp sides is above the COMFORT floor but under the
// platform's 24dp (Soft); a button with a leading icon at 16 / 24 is the table's own icon side (no balance finding);
// a button at 12 / 28 is lopsided (Soft); an icon button at 40dp with a 48dp hit area passes.
function android() {
  id = 0;
  const root = { ...node({ sel: 'main', tag: 'main', role: 'box', box: { x: 0, y: 0, w: 412, h: 915 }, interactive: false, bg: 'rgb(255, 251, 254)' }), parent: null };
  const btn = (sel, x, pad, extra = {}) => node({ sel, text: 'Share', box: { x, y: 100, w: 100, h: 40 }, ink: { x: x + pad[3], y: 110, w: 100 - pad[1] - pad[3], h: 20 }, padding: [10, pad[1], 10, pad[3]], bg: 'rgb(103, 80, 164)', color: 'rgb(255, 255, 255)', radius: 20, hit: { w: 100, h: 48 }, ...extra });
  return {
    page: '/preview/android.html', device: 'Pixel 11', platform: 'android', theme: 'light', state: 'default',
    viewport: { w: 412, h: 915 }, scroll: { w: 412, h: 915 }, safeArea: { top: 52, bottom: 24 },
    nodes: [
      root,
      btn('main > button.narrow', 16, [10, 16, 10, 16]),
      btn('main > button.with-icon', 130, [10, 24, 10, 16], { icon: true, iconSide: 'start' }),
      btn('main > button.lopsided', 250, [10, 28, 10, 12]),
      node({ sel: 'main > button.more', role: 'icon-button', iconOnly: true, icon: true, name: 'More', box: { x: 360, y: 100, w: 40, h: 40 }, hit: { w: 48, h: 48 }, ink: { x: 368, y: 108, w: 24, h: 24 }, padding: [8, 8, 8, 8], bg: 'rgb(232, 222, 248)', color: 'rgb(29, 25, 43)', radius: 20 }),
    ],
  };
}

// What the picture shows, on the fixed screen: the right one, and four that nobody may judge (extras/scripts/probe/picture.mjs)
function pictures() {
  const right = { address: 'http://app.test/orders', asked: 'http://app.test/orders', wants: 'light', chars: 120, controls: 8, pictures: 0, boxes: 12, password: false, background: 'rgb(255, 255, 255)', frame: null, flat: 0.7, light: 0.8, dark: 0.02 };
  const run = (state, shown) => ({ ...after(), nodes: after().nodes.slice(0, 3), state, shown: { ...right, ...shown } });
  return [
    run('normal'),
    run('blank', { chars: 0, controls: 0, boxes: 0, flat: 1, light: 1, dark: 0 }),
    run('asks who you are', { chars: 40, controls: 3, boxes: 3, password: true }),
    run('redirected', { address: 'http://app.test/welcome' }),
    run('light instead of dark', { wants: 'dark' }),
  ];
}

// The fixed screen again: what answers a click on its wide button (extras/scripts/probe/invariants/covered.mjs)
function covered() {
  const five = ['middle', 'top left', 'top right', 'bottom left', 'bottom right'];
  const run = (state, sel, role, box, at, more = {}) => {
    const r = after(), layer = { ...node({ sel, tag: 'div', role, box, interactive: false, drawsBox: false }), id: r.nodes.length };
    r.nodes = [r.nodes[0], r.nodes[r.nodes.length - 1], layer].map((n, i) => ({ ...n, id: i }));
    r.nodes[1].hits = at.map((a) => ({ at: a, sel, node: 2, around: false, beside: false, layer: null, modal: false, box, layerBox: null, ...more }));
    return { ...r, state };
  };
  return [
    run('a bar over the button', 'div.cookies', 'box', { x: 0, y: 400, w: 402, h: 80 }, five),
    run('a dialog over the page', 'dialog', 'dialog', { x: 20, y: 200, w: 362, h: 400 }, five, { layer: 'dialog', modal: true }),
    run('a badge on its corner', 'span.badge', 'badge', { x: 180, y: 410, w: 24, h: 20 }, ['top right']),
  ];
}

writeFileSync(join(here, 'covered.json'), JSON.stringify(covered(), null, 1));
writeFileSync(join(here, 'pictures.json'), JSON.stringify(pictures(), null, 1));
writeFileSync(join(here, 'android.json'), JSON.stringify(android(), null, 1));
writeFileSync(join(here, 'before.json'), JSON.stringify(before(), null, 1));
writeFileSync(join(here, 'after.json'), JSON.stringify(after(), null, 1));
console.log('wrote android.json, before.json, after.json, pictures.json and covered.json');
