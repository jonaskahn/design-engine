import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { core, root } from './edition.mjs';
import { checkPage, checkMarkup, checkNative, clickPage, loadJsdom } from '../skills/design-engine/scripts/controls.mjs';

const script = join(core, 'scripts/controls.mjs');
function temporary(t, files) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-controls-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  return dir;
}
const page = (body, code = '', style = '') => `<!DOCTYPE html><html><head><style>${style}</style></head><body>${body}${code ? `<script>${code}</script>` : ''}</body></html>`;
const names = (list) => list.map((d) => d.control);
const run = (dir, ...args) => spawnSync(process.execPath, [script, '.', ...args], { cwd: dir, encoding: 'utf8' });

// an editor whose one script jumps between screens by label: Save works, the other tools only look like tools
const EDITOR = page(
  `<button aria-label="Save">Save</button><button aria-label="Undo">Undo</button><button aria-label="Flash off">F</button>
   <div role="slider" aria-label="Strength" tabindex="0"></div><a href="#">More</a>`,
  `var GO={'Save':'library'};document.addEventListener('click',function(e){var t=e.target.closest('button,.tile');if(!t)return;var to=GO[t.getAttribute('aria-label')];if(to)location.hash=to;});`,
  'button{background:#eee}',
);

test('read as text: a control that no script picks out is dead, a styled button with no :active has no pressed state', (t) => {
  const r = checkPage(EDITOR, join(temporary(t, {}), 'a.html'));
  assert.deepEqual(names(r.dead), ['<button> Undo', '<button> Flash off', '<div> Strength', '<a> More']);
  assert.deepEqual(names(r.flat), ['<button> Save', '<button> Undo', '<button> Flash off']);
});

test('a handler, a hook, a form, a real link and a pressed rule leave nothing to report', (t) => {
  const ok = page(
    `<nav class="tabs"><button>One</button><button>Two</button></nav><button id="go">Go</button><button data-act="undo">U</button>
     <button onclick="x()">X</button><form><input type="text"><button>Send</button></form><a href="/about">About</a><button disabled>Redo</button>
     <button popovertarget="m">Menu</button>`,
    `document.querySelectorAll('.tabs button').forEach(f);document.getElementById('go').onclick=f;document.querySelector('[data-act]');`,
    'button:active{opacity:.6}',
  );
  const r = checkPage(ok, join(temporary(t, {}), 'a.html'));
  assert.deepEqual(names(r.dead), []);
  assert.deepEqual(names(r.flat), []);
});

test('a pressed rule for one kind of button leaves the others without one', (t) => {
  const r = checkPage(page('<button class="primary" onclick="x()">Buy</button><button onclick="x()">Back</button>', '', 'button{border:0}.primary:active{opacity:.6}'), join(temporary(t, {}), 'a.html'));
  assert.deepEqual(names(r.flat), ['<button> Back']);
});

test('a script or stylesheet that is not here keeps it quiet', (t) => {
  const html = '<link rel="stylesheet" href="https://x.test/a.css"><button>Go</button><script src="https://x.test/a.js"></script><style>button{border:0}</style>';
  const r = checkPage(html, join(temporary(t, {}), 'a.html'));
  assert.equal(r.dead.length + r.flat.length, 0);
});

test('local scripts and styles are read with the page', (t) => {
  const dir = temporary(t, { 'app.js': "document.querySelector('#go').onclick = go;", 'app.css': 'button:active{opacity:.5}' });
  const r = checkPage('<link rel="stylesheet" href="app.css"><button id="go">Go</button><button id="no">No</button><script src="app.js"></script>', join(dir, 'a.html'));
  assert.deepEqual(names(r.dead), ['<button> No']);
  assert.deepEqual(r.flat, []);
});

test('markup: a button without a handler and an empty handler are dead; a spread, a trigger and a submit are not', () => {
  const r = checkMarkup(`export const A = () => (<div>
    <button>Undo</button>
    <button onClick={() => {}}>Crop</button>
    <button onClick={save}>Save</button>
    <button {...props}>P</button>
    <Menu.Trigger asChild><button>Menu</button></Menu.Trigger>
    <form><button>Send</button></form>
  </div>);`, '.tsx');
  assert.deepEqual(r.dead.map((d) => d.why).sort(), ['empty handler', 'no handler']);
});

test('native: an empty handler is dead, one in a preview is not', () => {
  assert.equal(checkNative('fun Bar() {\n  IconButton(onClick = {}) { Undo() }\n}\n', '.kt').dead.length, 1);
  assert.equal(checkNative('@Preview\nfun BarPreview() {\n  Bar(onClick = {})\n}\n', '.kt').dead.length, 0);
  assert.equal(checkNative('var body: some View {\n  Button("Undo") { }\n  Button("Save") { save() }\n}\n', '.swift').dead.length, 1);
  assert.equal(checkNative('#Preview {\n  Button("Undo") { }\n}\n', '.swift').dead.length, 0);
  assert.equal(checkNative('IconButton(onPressed: () {}, icon: x); TextButton(onPressed: null, child: y);', '.dart').dead.length, 1);
});

test('exit codes: 1 with a dead control, 0 with none, 2 with nothing to read; --click says when it could not run', (t) => {
  const bad = temporary(t, { 'a.html': EDITOR });
  assert.equal(run(bad).status, 1);
  assert.match(run(bad, '--click').stdout, /--click did not run/);
  assert.equal(run(temporary(t, { 'a.html': page('<button onclick="x()">Go</button>') })).status, 0);
  assert.equal(run(temporary(t, { 'a.txt': 'x' })).status, 2);
  assert.equal(run(bad, '--nope').status, 2);
});

// needs jsdom, which this repo does not depend on: JSDOM_FROM=<folder with node_modules/jsdom> runs it
const jsdom = loadJsdom(process.env.JSDOM_FROM ?? root);
test('--click uses each control once and names those that change nothing', { skip: !jsdom && 'no jsdom here' }, async (t) => {
  const html = page(
    `<button id="a">Works</button><button id="b">Does nothing</button><button aria-pressed="true">1x</button><button aria-pressed="false" id="two">2x</button>
     <input type="range" id="r" value="3" max="10" aria-label="Amount"><p id="out"></p><button aria-current="page">Here</button><button disabled>Off</button>`,
    `var out=document.getElementById('out');document.getElementById('a').addEventListener('click',function(){out.textContent+='.'});
     document.getElementById('b').addEventListener('click',function(){});document.getElementById('two').onclick=function(){this.setAttribute('aria-pressed','true')};
     document.getElementById('r').oninput=function(){out.textContent=this.value};`,
  );
  const r = await clickPage(jsdom, html, join(temporary(t, {}), 'a.html'));
  assert.deepEqual(names(r.dead), ['<button> Does nothing']);
  assert.equal(r.clicked, 4);
});

// a screen drawn only once its picture has loaded and its fonts are ready
const LATE = (screen) => page(
  '<a href="b.html">Other page</a><div id="screen"></div>',
  `var im=new Image();var got=new Promise(function(done){im.onload=done});im.src='data:image/png;base64,AAAA';
   got.then(function(){return document.fonts.ready}).then(function(){var s=document.getElementById('screen');${screen}});`,
);

test('--click draws a screen that waits for its pictures and fonts, and reads a repainted canvas as a change', { skip: !jsdom && 'no jsdom here' }, async (t) => {
  const html = LATE(`s.innerHTML='<canvas></canvas><button id="paint">Warmer</button><button id="no">Share</button>';
    var c=s.querySelector('canvas').getContext('2d');document.getElementById('paint').onclick=function(){c.fillRect(0,0,1,1)};`);
  const r = await clickPage(jsdom, html, join(temporary(t, {}), 'a.html'));
  assert.deepEqual(names(r.dead), ['<button> Share']);
  assert.equal(r.unchecked, false);
});

test('--click: a canvas that repaints on its own does not make a dead button look alive', { skip: !jsdom && 'no jsdom here' }, async (t) => {
  const html = page('<canvas></canvas><button onclick="void 0">Share</button>', `var c=document.querySelector('canvas').getContext('2d');(function draw(){c.fillRect(0,0,1,1);requestAnimationFrame(draw)})();`);
  const r = await clickPage(jsdom, html, join(temporary(t, {}), 'a.html'));
  assert.deepEqual(names(r.dead), ['<button> Share']);
});

// run as the command, which is where a dropped promise would end the process
test('--click: a screen that never draws its buttons is not checked (exit 2), and a dropped promise is named, not fatal', { skip: !jsdom && 'no jsdom here' }, (t) => {
  const dir = temporary(t, { 'a.html': LATE(`Promise.reject(new Error('no camera here'));if(window.never)s.innerHTML='<button>Shoot</button>';`) });
  const r = spawnSync(process.execPath, [script, join(dir, 'a.html'), '--click'], { cwd: process.env.JSDOM_FROM ?? root, encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stdout, /not checked, its scripts draw buttons and none appeared/);
  assert.match(r.stdout, /no camera here/);
});

test('a screen shown as a picture holds no controls; the same screen shown as a live one does', (t) => {
  const screen = (attrs) => page(`<figure ${attrs}><div><button>Shoot</button></div></figure>`, '', 'button{border:0}');
  const dir = temporary(t, {});
  const pictured = checkPage(screen('aria-hidden="true"'), join(dir, 'a.html'));
  assert.equal(pictured.dead.length + pictured.flat.length, 0);
  const live = checkPage(screen('class="demo"'), join(dir, 'a.html'));
  assert.deepEqual(names(live.dead), ['<button> Shoot']);
});
