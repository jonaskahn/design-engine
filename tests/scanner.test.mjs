// One test per repaired scanner bug: the false alarm is gone, and the real defect beside it is still found.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scanner = join(root, 'skills/design-engine/scripts/slop-scan.mjs');
const run = (cwd, ...args) => spawnSync(process.execPath, [scanner, ...args, '--json'], { cwd, encoding: 'utf8', maxBuffer: 1 << 28 });
function project(t, files) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-scan-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [name, text] of Object.entries(files)) { mkdirSync(dirname(join(dir, name)), { recursive: true }); writeFileSync(join(dir, name), text); }
  return dir;
}
// the Floor and Hard findings that count, as "id file:line"
function serious(t, files, ...args) {
  const r = run(project(t, files), '.', ...args);
  assert.ok(r.status === 0 || r.status === 1, r.stderr);
  return JSON.parse(r.stdout).findings.filter((f) => !f.waived && /floor|hard/.test(f.tier)).map((f) => `${f.id} ${f.file}:${f.line}`).sort();
}

test('a folder of good code gives no Floor and no Hard finding', () => {
  const r = run(join(root, 'evals/scanner'), 'good');
  const out = JSON.parse(r.stdout);
  assert.deepEqual(out.findings.filter((f) => /floor|hard/.test(f.tier)).map((f) => `${f.id} ${f.file}:${f.line}`), []);
  assert.equal(r.status, 0);
  assert.ok(out.files >= 45, `${out.files} files`);
});

test('comments are not judged, in any language, and line numbers hold', (t) => {
  assert.deepEqual(serious(t, {
    'a.css': '/* .old {\n  border-left: 4px solid red } */\n.new { border-left: 4px solid red; }\n',
    'b.tsx': '// 🚀 border-l-4\nexport const A = () => <p>Don\'t {/* 🚀 */} isn\'t</p>\nconst u = "https://x.test/🚀"\n',
    'c.html': '<!-- 🚀\nTrusted by 10,000 teams -->\n<p>🚀</p>\n<style>/* 🎉 */ .a { color: red }</style>\n<script>\n// 🎉\n</script>\n',
    'd.kt': '/* 🚀 */ // "Something went wrong"\nText("Something went wrong")\n',
    'e.swift': '/// 🎉\nText("🎉")\n',
    'f.scss': '// border-left: 4px solid red;\n.a { background: url(//cdn.test/a.png); }\n.b { border-left: 4px solid red; }\n',
  }), ['emoji-icon b.tsx:3', 'emoji-icon c.html:3', 'emoji-icon e.swift:2', 'generic-error d.kt:2', 'one-sided-accent a.css:3', 'one-sided-accent f.scss:3']);
});

test('a comment opener inside a string, a pattern or a glob hides nothing after it', (t) => {
  assert.deepEqual(serious(t, {
    'a.tsx': 'const re = /["\'`]\\/*/\nexport const A = () => <p>🚀</p>\nconst end = "*/"\n',
    'b.ts': 'export const globs = [`src/**/*.ts`, "a/*"]\nexport const title = "🚀 Launch"\nexport const z = "*/"\n',
    'c.tsx': 'export const F = () => <><input type="file" accept="image/*" aria-label="Photo" /><p>🚀</p><p>*/</p></>\n',
  }), ['emoji-icon a.tsx:2', 'emoji-icon b.ts:2', 'emoji-icon c.tsx:1']);
});

test('a waiver in a comment still counts after comments are left out', (t) => {
  assert.deepEqual(serious(t, {
    'a.css': '/* slop-ok: one-sided-accent — brand rule from the client */\n.a { border-left: 4px solid red; }\n.b { border-left: 4px solid red; }\n',
  }), ['one-sided-accent a.css:3']);
});

test('tooltip arrows, spinners and full borders are shapes; stripes and underline tabs are still found', (t) => {
  assert.deepEqual(serious(t, {
    'arrow.css': '.arrow { width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 6px solid #111; }\n.arrow-2 { border-inline: 6px solid transparent; border-top: 6px solid #111; }\n.spin { border: 2px solid #ddd; border-top-color: #111; border-radius: 50%; animation: spin 1s infinite; }\n',
    'arrow.tsx': 'export const A = () => <i className="h-0 w-0 border-x-8 border-x-transparent border-t-8 border-t-ink" />\nexport const B = () => <i className="animate-spin rounded-full border-b-2" />\n',
    'stripe.css': '.note { border-left: 4px solid color-mix(in srgb, red 80%, transparent); }\n.hair { border-bottom: color-mix(in oklab, red 30%, transparent); }\n',
    'tabs.css': '.tab { border-bottom: 2px solid transparent; }\n.tab.active { border-bottom-color: blue; }\n',
    'note.tsx': 'export const N = () => <div className="border-l-4 border-l-amber-500">Note</div>\n',
  }), ['one-sided-accent note.tsx:1', 'one-sided-accent stripe.css:1', 'one-sided-accent stripe.css:2', 'one-sided-accent tabs.css:2']);
});

test('log lines and thrown messages are not copy; the same words on the screen are', (t) => {
  assert.deepEqual(serious(t, {
    'job.py': 'def run():\n    log.info("✅ done")\n    raise RuntimeError("Something went wrong")\n',
    'a.ts': 'console.error(`🔥 ${fn("x)")}`, "Something went wrong")\nthrow new Error("An error occurred")\n',
    'b.tsx': 'toast.error("Something went wrong")\nexport const A = () => <button onClick={() => console.log("🚀")}>Save 🚀</button>\n',
    'app.py': 'from gi.repository import Gtk\nlabel = Gtk.Label(label="🚀 Launch")\n',
  }), ['emoji-icon app.py:2', 'emoji-icon b.tsx:2', 'generic-error b.tsx:1']);
});

test('an arrow function in an attribute does not hide an unnamed icon button', (t) => {
  assert.deepEqual(serious(t, {
    'bad.tsx': 'export const A = () => <button onClick={() => close()}><X /></button>\nexport const B = () => (\n  <button\n    className="[&>svg]:size-4"\n    onClick={() => { if (a > b) { close() } }}\n  >\n    <Trash size={14} />\n  </button>\n)\n',
    'bad.vue': '<template><button @click="() => close()"><XIcon /></button></template>\n',
    'good.tsx': 'export const A = () => <button onClick={() => close()} aria-label="Close"><X /></button>\nexport const B = () => <button onClick={() => save()}><FormattedMessage id="save" /></button>\nexport const C = () => <button onClick={() => save()}><Check /> Save</button>\nconst [s] = useState<string>(null)\n',
  }), ['icon-no-name bad.tsx:1', 'icon-no-name bad.tsx:3', 'icon-no-name bad.vue:1']);
});

test('the same tag reader serves labels, click handlers and small targets', (t) => {
  assert.deepEqual(serious(t, {
    'good.tsx': 'export const A = () => <input onChange={(e) => set(e)} placeholder="Order" aria-label="Order" />\nexport const B = () => (\n  <label>\n    <span>\n      City\n    </span>\n    <input placeholder="Hanoi" />\n  </label>\n)\nexport const C = (props) => <textarea placeholder="Note" {...props} />\nexport const D = () => <td onClick={(e) => e.stopPropagation()}>x</td>\n',
    'bad.tsx': 'export const A = () => <input onChange={(e) => set(e)} placeholder="Order" />\nexport const B = () => <input placeholder="Email" {...register("email")} />\nexport const C = () => <div onMouseEnter={() => a()} onClick={() => open()}>Open</div>\nexport const D = () => <button onClick={() => go()} className="size-4">z</button>\nexport const E = () => <div onClick={(e) => { e.stopPropagation(); open() }}>Open</div>\n',
  }), ['div-button bad.tsx:3', 'div-button bad.tsx:5', 'placeholder-label bad.tsx:1', 'placeholder-label bad.tsx:2', 'small-target bad.tsx:4']);
});

test('a session expiry and a step count are not urgency; a sale timer and a stock count are', (t) => {
  assert.deepEqual(serious(t, {
    'session.ts': 'export const session = { expiresAt: Date.now() + 900000 }\n',
    'steps.tsx': 'export const A = () => <p>Only 3 remaining steps are shown.</p>\n',
    'sale.tsx': 'const endsAt = Date.now() + 900000\nexport const A = () => <Countdown to={endsAt} />\nexport const B = () => <p>Only 3 left!</p>\n',
  }), ['fake-urgency sale.tsx:1', 'fake-urgency sale.tsx:3']);
});

test('a closed menu or scrim is not hidden content; a reveal class is', (t) => {
  assert.deepEqual(serious(t, {
    'a.css': '.fade-overlay { opacity: 0; pointer-events: none; }\n.menu-fade { opacity: 0; }\n.reveal { opacity: 0; }\n',
  }), ['hidden-at-rest a.css:3']);
});

test('tests and minified bundles are left out of a folder, and read when named', (t) => {
  const dir = project(t, {
    'src/a.test.tsx': 'expect(screen.queryByText("🎉"))\n', 'src/__tests__/b.tsx': 'x("🎉")\n', 'src/latest.tsx': 'export const A = () => <p>🎉</p>\n',
    'lib/v.js': '!function(e){e.a="border-left:4px solid red"}(window);\n',
  });
  const ids = (...a) => JSON.parse(run(dir, ...a).stdout).findings.map((f) => `${f.id} ${f.file}`);
  assert.deepEqual(ids('.'), ['emoji-icon src/latest.tsx']);
  assert.deepEqual(ids('src/a.test.tsx'), ['emoji-icon src/a.test.tsx']);
  const only = run(dir, 'lib');
  assert.equal(only.status, 2);
  assert.match(only.stderr, /^Nothing was scanned/);
});

test('Windows line endings and a byte-order mark change nothing', (t) => {
  const design = '---\nsettings:\n  density: compact\n  range: bold\n  icons: none\n  icon-set: phosphor\nspacing:\n  sm: 8px\ntypography:\n  body:\n    fontFamily: Manrope\n---\n\n## Anti-slop ledger\n\n**Deliberate exceptions**\n\n- `one-sided-accent`: border-left — the client asked · user · 2026-12-01\n';
  const files = {
    'DESIGN.md': design, 'screen.md': '---\nrange: safe\n---\n',
    'a.css': '.a {\n  border-left: 4px solid red;\n  font-family: Manrope;\n}\n/* 🚀\n 🚀 */\n.b {\n  border-right: 4px solid red;\n}\n',
    'b.tsx': 'export const A = () => (\n  <button\n    onClick={() => x()}\n  >\n    <X />\n  </button>\n)\n',
  };
  const read = (fs) => { const r = run(project(t, fs), 'a.css', 'b.tsx', '--screen', 'screen.md'); return JSON.parse(r.stdout); };
  const unix = read(files), windows = read(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, '\uFEFF' + v.replaceAll('\n', '\r\n')])));
  assert.deepEqual(windows, unix);
  assert.equal(unix.range, 'safe');
  assert.equal(unix.level, 'compact');
  assert.deepEqual(unix.findings.filter((f) => !f.waived && f.tier !== 'cal').map((f) => `${f.id} ${f.file}:${f.line}`), ['one-sided-accent a.css:8', 'icon-no-name b.tsx:2']);
});

test('the <style> of one page does not beat a button on another page', (t) => {
  const reset = '<style>.app button { padding: 0 }</style>', btn = '<style>.btn { padding: 12px 20px; background: #135 }</style>', use = '<div class="app"><button class="btn">Save</button></div>';
  assert.deepEqual(serious(t, { 'a.html': reset, 'b.html': btn + use }), []);
  assert.deepEqual(serious(t, { 'a.html': reset + btn + use }), ['cascade-floor a.html:1']);
  assert.deepEqual(serious(t, { 'reset.css': '.app button { padding: 0 }', 'b.html': btn + use }), ['cascade-floor reset.css:1']);
});

// Before 4.1.1 the work grew with rules × tags × rules: this project did not finish in 110 seconds.
test('a large folder is scanned in seconds', (t) => {
  const files = {};
  for (let i = 0; i < 300; i++) {
    files[`c${i}.css`] = Array.from({ length: 30 }, (_, k) => `.c${i}-${k} { padding: 12px 20px; background: #135; color: #fff; }`).join('\n') + `\n.w${i} button { color: red; }\n`;
    files[`p${i}.tsx`] = `export const P${i} = () => <main className="w${i}">\n${Array.from({ length: 30 }, (_, k) => `<button className="c${i}-${k}" onClick={() => go(${k})}>Go</button>`).join('\n')}\n</main>\n`;
  }
  const started = Date.now();
  const r = run(project(t, files), '.');
  const took = Date.now() - started;
  const out = JSON.parse(r.stdout);
  assert.equal(out.files, 600);
  assert.equal(out.findings.filter((f) => f.id === 'cascade-override').length, 9000);
  assert.ok(took < 20000, `${took} ms`);
});

// The false alarms found on 34 public projects (evals/accuracy): each is quiet, and the real defect beside it still counts.
test('rows, joined boxes and drawn shapes are not stripes; a panel edge and a quote bar are', (t) => {
  assert.deepEqual(serious(t, {
    'a.tsx': 'export const A = () => <><div key={x.id} className="border-b p-2">{x.name}</div><aside className="border-l p-4">{x.more}</aside></>\n',
    'b.css': '.start { border-left: 3px solid var(--c); border-bottom: 3px solid var(--c); border-bottom-left-radius: 100%; }\nblockquote { border-left: 3px solid var(--c); }\n.header { border-bottom: 1px solid var(--c); }\n',
    'c.tsx': 'const Search = styled(TextInput)`\n  border-bottom: 1px solid red;\n`\nconst SearchInput = styled.input`\n  border-bottom: 1px solid red;\n`\nconst Bar = styled.div`\n  border-bottom: 1px solid red;\n`\n',
    'd.css': '.border-end { border-right: 1px solid red; }\n.sheet { border-right: 1px solid red; }\n',
  }), ['one-sided-accent b.css:2', 'one-sided-accent c.tsx:2', 'one-sided-accent c.tsx:8', 'one-sided-accent d.css:2']);
});

test('an emoji that is data, content or a message to elsewhere is quiet; one used as an icon is found once', (t) => {
  const table = Array.from({ length: 45 }, (_, i) => `["${String.fromCodePoint(0x1F400 + i)}", "animal ${i}"],`).join('\n');
  assert.deepEqual(serious(t, {
    'data.ts': `export const animals = [\n${table}\n]\n`,
    'a.tsx': 'export const A = () => <><p>We answered all of your questions 🎉 and then some more of them</p><h2>🚀 Launch 🚀</h2></>\n',
    'server/mail.ts': 'export const title = "🚀 Deployed"\n',
    'b.ts': 'export const names = { "👍": "thumbs up" }\nexport const saved = "Saved ✅"\n',
    'tests/fixture.ts': 'export const x = "🚀 Launch"\n',
    'src/components/test/Result.tsx': 'export const R = () => <p>🚀 Passed</p>\n',
  }), ['emoji-icon a.tsx:1', 'emoji-icon b.ts:2', 'emoji-icon src/components/test/Result.tsx:1']);
});

test('a control that gets its name from around it is quiet; one with no name is found', (t) => {
  assert.deepEqual(serious(t, {
    'a.dart': 'final a = Tooltip(\n  message: t(\n    context,\n  ).add,\n  child: IconButton(icon: const Icon(Icons.add), onPressed: add),\n);\nfinal b = IconButton(icon: const Icon(Icons.close), onPressed: close);\n',
    'b.tsx': 'import { Trash } from "lucide-react"\nimport { Avatar } from "./Avatar"\nexport const B = () => <><button onClick={open}><Avatar /></button><button onClick={del}><Trash /></button></>\n',
    'c.tsx': 'export const C = () => <><Field label="Name"><Input placeholder="Ada" /></Field><Input placeholder="City" /></>\n',
    'd.kt': 'IconButton(onClick = up) {\n  Icon(Icons.Default.Add, contentDescription = null)\n  Text("Add")\n}\nIconButton(onClick = up) {\n  Icon(Icons.Default.Add, contentDescription = null)\n}\n',
    'e.tsx': 'export const E = () => <><div className="fixed inset-0" onClick={close} /><div className="card" onClick={open}>Open</div></>\n',
  }), ['div-button e.tsx:1', 'icon-no-name a.dart:7', 'icon-no-name b.tsx:3', 'icon-no-name d.kt:5', 'placeholder-label c.tsx:1']);
});

test('build output and known libraries are left out, and a long stylesheet with no block is read at once', (t) => {
  const rule = '.x { border-left: 4px solid red; }\n';
  assert.deepEqual(serious(t, { 'site.g.css': rule, 'scss/bootstrap/_type.scss': rule, 'tw.css': `/*! tailwindcss v4.0.0 */\n${rule}`, 'own.css': rule }), ['one-sided-accent own.css:1']);
  const dir = project(t, { 'font.scss': `$range: (${'U+2600c, '.repeat(12000)});\n` }), from = Date.now();
  assert.equal(run(dir, '.').status, 0);
  assert.ok(Date.now() - from < 5000, `${Date.now() - from} ms`);
});

// everything found, as "tier id line match", the waived ones as "ok"
const found = (r) => JSON.parse(r.stdout).findings.map((f) => `${f.waived ? 'ok' : f.tier} ${f.id} ${f.line} ${f.match}`);

test('one comment waives one match, also where a rule groups its matches', (t) => {
  const css = '/* slop-ok: small-text */\n.a{font-size:9px}\n.b{font-size:8px}\n.c{font-size:7px}\n', dir = project(t, { 'a.css': css });
  const [ok, open] = found(run(dir, 'a.css'));
  assert.match(ok, /^ok small-text 2 1 small \(\.a /); assert.match(open, /^cal small-text 3 2 small \(\.b /);
  const text = spawnSync(process.execPath, [scanner, 'a.css'], { cwd: dir, encoding: 'utf8' }).stdout;
  assert.match(text, /a\.css:4 {2}\.c /, 'the second open match is printed too');
  assert.match(text, /covers one line; for the whole project, write it under "Deliberate exceptions" in DESIGN\.md/);
  // blank lines and other comments are stepped over, code is not
  const at = project(t, { 'b.css': '/* slop-ok: small-text — print */\n\n/* the legal line */\n.a{font-size:9px}\n.x{color:#333}\n.b{font-size:8px}\n' });
  assert.deepEqual(found(run(at, 'b.css')).map((f) => f.split(' (')[0]), ['ok small-text 4 1 small', 'cal small-text 6 1 small']);
  // a pattern needs its number of open matches
  const eyebrow = '.e{text-transform:uppercase}\n', four = project(t, { 'c.css': `/* slop-ok: eyebrow-everywhere — kept */\n${eyebrow.repeat(4)}`, 'd.css': eyebrow.repeat(4) });
  assert.deepEqual(JSON.parse(run(four, '.').stdout).findings.filter((f) => !f.waived).map((f) => `${f.id} ${f.file}`), ['eyebrow-everywhere d.css']);
});

test('centring and equal sides are fine in right-to-left pages; a lonely left is not', (t) => {
  const rtl = (files) => found(run(project(t, { 'DESIGN.md': '---\nsettings:\n  text-direction: ltr + rtl\n---\n', ...files }), '.')).filter((f) => f.includes('rtl-physical'));
  assert.deepEqual(rtl({
    'a.css': '.a{position:absolute;left:50%;transform:translateX(-50%)}\n.b{left:0;right:0}\n.c{right:50%;transform:translate(50%,-50%)}\n',
    'b.tsx': 'export const A = () => <div className="left-1/2 -translate-x-1/2" /> \nexport const B = () => <div className="left-0 right-0 ml-auto mr-auto" />\n',
  }), []);
  assert.deepEqual(rtl({ 'a.css': '.a{margin-left:12px}\n' }), ['soft rtl-physical 1 1 physical (margin-left: 12px)']);
  assert.deepEqual(rtl({ 'a.css': '.a{left:50%}\n.b{left:12px;transform:translateX(-50%)}\n.c{left:0;right:12px}\n' }).map((f) => f.split(' (')[0]), ['soft rtl-physical 1 4 physical']);
  assert.deepEqual(rtl({ 'b.tsx': 'export const A = () => <div className="left-1/2 ml-2" />\n' }).map((f) => f.split(' (')[0]), ['soft rtl-physical 1 1 physical']);
});

test('a named file that is not there stops the scan', (t) => {
  const dir = project(t, { 'a.css': '.a{color:red}\n' });
  for (const flag of ['--design', '--measures', '--baseline', '--screen']) {
    const r = spawnSync(process.execPath, [scanner, 'a.css', flag, 'nope.md'], { cwd: dir, encoding: 'utf8' });
    assert.equal(r.status, 2, flag); assert.equal(r.stdout, ''); assert.match(r.stderr, new RegExp(`${flag} names nope\\.md`));
  }
  assert.equal(spawnSync(process.execPath, [scanner, 'a.css', '--design'], { cwd: dir }).status, 2);
  assert.equal(run(dir, 'a.css').status, 0, 'no option and no DESIGN.md is fine');
});

test('a color behind a variable is judged like the color itself, and an unknown one never', (t) => {
  const body = 'body{color:var(--ink);background:var(--paper)}\n', pairs = (files) => found(run(project(t, files), '.')).filter((f) => f.includes('pure-black-white'));
  const [hit] = pairs({ 'tokens.css': ':root{--ink:#000;--paper:#fff}\n', 'a.css': body });
  assert.match(hit, /color: var\(--ink\) = #000; background: var\(--paper\) = #fff/, 'the name is shown, the value too, across files');
  assert.equal(pairs({ 'a.css': `:root{--k:#000;--ink:var(--k)}\n${body.replace('var(--paper)', 'var(--paper, #fff)')}` }).length, 1, 'a chain and a fallback');
  assert.equal(pairs({ 'a.css': `:root{--ink:#222;--paper:#fff}\n.dark{--ink:#fff;--paper:#000}\n${body}` }).length, 1, 'only the dark theme is pure');
  assert.equal(pairs({ 'a.css': 'body{color:light-dark(#000, #eee);background:light-dark(#fff, #111)}\n' }).length, 1);
  assert.deepEqual(pairs({ 'a.css': `.a{--ink:#000}\n.b{--ink:#333}\n:root{--paper:#fff}\n${body}` }), [], 'two values in one theme');
  assert.deepEqual(pairs({ 'a.css': `:root{--paper:#fff}\n${body}` }), [], 'no value');
  assert.deepEqual(pairs({ 'a.css': `:root{--ink:var(--b);--b:var(--ink);--paper:#fff}\n${body}` }), [], 'a circle ends');
  assert.equal(pairs({ 'a.vue': `<style>:root{--ink:#000;--paper:#fff}\n${body}</style>` }).length, 1);
});

test('a thin line in a border color is Soft; a stripe, an accent color or strict borders make it Hard', (t) => {
  const files = {
    'a.css': ':root{--line:#dcdfe3;--brand:#226766}\n.a{border-bottom:1px solid #ddd}\n.b{border-bottom:1px solid var(--line)}\n.c{border-bottom:1px solid var(--unknown)}\n.d{border-left:4px solid #226766}\n.e{border-bottom:1px solid var(--brand)}\n.f{border-bottom:1px solid var(--text-primary)}\n.g{border-bottom:1px solid var(--color-primary)}\n',
    'b.tsx': 'export const A = () => <header className="border-b border-gray-200" />\nexport const B = () => <header className="border-b border-primary" />\nexport const C = () => <header className="border-b hover:border-primary" />\nexport const D = () => <header className="border-b border-b-blue-500" />\n',
    'c.dart': 'final a = Border(bottom: BorderSide(color: Colors.grey));\nfinal b = Border(bottom: BorderSide(color: Colors.blue));\nfinal c = Border(left: BorderSide(color: Colors.grey, width: 4));\n',
    'd.swift': 'Text("Hi").overlay(Rectangle().frame(height: 1), alignment: .bottom)\nText("Hi").overlay(Rectangle().fill(.blue).frame(height: 1), alignment: .bottom)\nText("Hi").overlay(Rectangle().frame(width: 3), alignment: .leading)\n',
    'e.xaml': '<Border BorderThickness="0,0,0,1" BorderBrush="{ThemeResource DividerStrokeColorDefaultBrush}" />\n<Border BorderThickness="3,0,0,0" />\n<Border BorderThickness="0,0,0,1" BorderBrush="#0F6CBD" />\n',
  };
  const say = (design) => JSON.parse(run(project(t, { ...files, 'DESIGN.md': design }), '.').stdout).findings.filter((f) => f.id.startsWith('one-sided')).map((f) => `${f.tier} ${f.file}:${f.line}`).sort();
  const soft = ['a.css:2', 'a.css:3', 'a.css:4', 'a.css:7', 'b.tsx:1', 'b.tsx:3', 'c.dart:1', 'd.swift:1', 'e.xaml:1'], hard = ['a.css:5', 'a.css:6', 'a.css:8', 'b.tsx:2', 'b.tsx:4', 'c.dart:2', 'c.dart:3', 'd.swift:2', 'd.swift:3', 'e.xaml:2', 'e.xaml:3'];
  assert.deepEqual(say(''), [...hard.map((f) => `hard ${f}`), ...soft.map((f) => `soft ${f}`)]);
  assert.deepEqual(say('---\nsettings:\n  borders: strict\n---\n'), [...hard, ...soft].map((f) => `hard ${f}`).sort());
});

const DRIFT = '---\ncolors:\n  accent: "#226766"\n  ink: \'#1b1f23\'\n  surface: #ffffff # cards\n---\n';
const all = (t, files, ...args) => JSON.parse(run(project(t, files), '.', ...args).stdout).findings.filter((f) => !f.waived);
test('a color that DESIGN.md does not list is reported with the nearest token, once for each file', (t) => {
  const found = all(t, { 'DESIGN.md': DRIFT, 'a.css': '.a{color:#226766}\n.b{background:#ff00aa}\n.c{color:#1b1f24;border:1px solid #cccccc}\n' });
  assert.deepEqual(found.map((f) => [f.id, f.tier, f.line, f.places.length]), [['off-token-color', 'cal', 2, 2]]);
  assert.match(found[0].match, /#ff00aa, nearest `accent` #226766/);
});
test('a DESIGN.md that belongs to something else, or lists no color, reports nothing', (t) => {
  assert.deepEqual(all(t, { 'DESIGN.md': DRIFT, 'a.css': '.b{background:#ff00aa}\n' }), []);
  assert.deepEqual(all(t, { 'DESIGN.md': '---\nname: x\n---\n', 'a.css': '.b{background:#ff00aa}\n' }), []);
  assert.equal(all(t, { 'DESIGN.md': DRIFT, 'a.css': ':root{--accent:#226766}\n.b{background:#ff00aa}\n' }).length, 1, 'a variable shows that the file is ours');
});
test('the colors of a token file that DESIGN.md names are listed too', (t) => {
  const files = { 'DESIGN.md': `${DRIFT}\nTokens: \`src/tokens.css\`\n`, 'src/tokens.css': ':root{--accent:#226766;--rose:#ff00aa}\n', 'src/a.css': '.b{background:#ff00aa}\n' };
  assert.deepEqual(all(t, files), []);
});
test('corners, text sizes and fonts are compared with DESIGN.md too', (t) => {
  const design = `${DRIFT.slice(0, -4)}rounded:\n  md: 8px\ntypography:\n  body:\n    fontFamily: "Work Sans", sans-serif\n    fontSize: 1rem\n---\n`;
  const ids = (css) => all(t, { 'DESIGN.md': design, 'a.css': css }).map((f) => f.id).sort();
  assert.deepEqual(ids('.a{color:#226766;border-radius:13px;font-family:Georgia;font-size:17px}\n'), ['off-token-font', 'off-token-radius', 'off-token-size']);
  assert.deepEqual(ids('.a{color:#226766;border-radius:8px;font-family:Work Sans;font-size:16px}\n'), []);
});
test('--waivers lists the comments and ledger lines that match nothing', (t) => {
  const dir = project(t, {
    'DESIGN.md': '## Anti-slop ledger\n**Deliberate exceptions:**\n- `one-sided-accent`: teal \u2014 brand \u00b7 user\n- `gradient-text` \u2014 poster \u00b7 user\n- `UX-S5` \u2014 read by people \u00b7 user\n',
    'a.css': '/* slop-ok: glow-blob, one-sided-accent \u2014 quote mark */\n.q { border-left: 4px solid red; }\n.s { border-left: 4px solid teal; }\n.t { color: red } /* slop-ok: small-text \u2014 old */\n',
  });
  assert.deepEqual(JSON.parse(run(dir, '.', '--waivers').stdout).unused, ['a.css:1  glow-blob', 'a.css:4  small-text', 'DESIGN.md  gradient-text']);
});
test('a page that leaves its DESIGN.md and holds clear faults gives each of them once', (t) => {
  const page = `<!doctype html><html lang="en"><style>
.card{background:#ff00aa;border-radius:13px;font-family:Georgia;font-size:17px;padding:16px}
.card::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#226766}
.pale{color:#aaaaaa;background:#ffffff}
button:focus{outline:none}
.row:hover{border:2px solid #226766}
</style><h1>Orders</h1><h4>Late</h4><img src="" alt=""><table><tr><th>Name</th></tr></table></html>
`;
  const design = '---\ncolors:\n  accent: "#226766"\n  ink: "#1b1f23"\nrounded:\n  md: 8px\ntypography:\n  body:\n    fontFamily: Work Sans\n    fontSize: 16px\n---\n';
  const ids = all(t, { 'DESIGN.md': design, 'page.html': page }).map((f) => f.id).sort();
  for (const id of ['drawn-stripe', 'low-contrast', 'missing-image', 'no-focus-style', 'off-token-color', 'off-token-font', 'off-token-radius', 'off-token-size', 'skipped-heading']) assert.ok(ids.includes(id), id);
});
test('empty error phrases are found in a page and in a translation file, with the key', (t) => {
  assert.deepEqual(all(t, { 'm.html': '<p>Something went wrong. Please try again.</p><p>Failed to load</p><p>Lorem ipsum dolor</p>' }).map((f) => f.id).sort(), ['generic-error', 'generic-error', 'lorem-ipsum']);
  assert.deepEqual(all(t, { 'en.arb': '{"err":"Failed to load","ok":"Failed to load orders"}' }).map((f) => f.match), ['err: Failed to load']);
});
test('--changed reads what git reports as changed, and --github prints it beside the code', (t) => {
  const dir = project(t, { 'a.css': '.a{color:red}\n.o{border-left:4px solid red}\n' });
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
  const git = (...args) => assert.equal(spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args], { cwd: dir, env }).status, 0, args.join(' '));
  const scan = (...args) => spawnSync(process.execPath, [scanner, ...args], { cwd: dir, env, encoding: 'utf8' });
  git('init', '-q'); git('add', '.'); git('commit', '-qm', 'a');
  assert.match(scan('--changed').stdout, /no changed file/);
  writeFileSync(join(dir, 'b, c.css'), '.s{border-left:4px solid teal}\n');
  const one = scan('--changed', '--github');
  assert.equal(one.status, 1);
  assert.deepEqual(one.stdout.split('\n').filter((l) => l.startsWith('::')).map((l) => l.split('::')[1]), ['error file=b%2C c.css,line=1,title=one-sided-accent']);
  git('add', '.'); git('commit', '-qm', 'b');
  assert.equal(JSON.parse(scan('--changed=HEAD~1', '--json').stdout).files, 1);
  assert.equal(scan('--changed=nope').status, 2);
});
test('--changed tells the lines you just wrote from older ones, and counts both', (t) => {
  const stripe = (n) => `.${n}{border-left:4px solid teal}\n`, dir = project(t, { 'a.css': `${stripe('old')}.b{color:red}\n\n\n\n\n.e{color:red}\n` });
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
  const git = (...args) => assert.equal(spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args], { cwd: dir, env }).status, 0, args.join(' '));
  const scan = (...args) => spawnSync(process.execPath, [scanner, '--changed', ...args], { cwd: dir, env, encoding: 'utf8' });
  git('init', '-q'); git('add', '.'); git('commit', '-qm', 'a');
  // the old line moves down by one: git says it is no new line, and neither do we
  writeFileSync(join(dir, 'a.css'), `.top{color:red}\n${stripe('old')}.b{color:red}\n\n\n\n\n${stripe('fresh')}.e{color:red}\n`);
  writeFileSync(join(dir, 'new file.css'), stripe('n'));
  const { findings, hard } = JSON.parse(scan('--json').stdout);
  assert.deepEqual(findings.filter((f) => f.id === 'one-sided-accent').map((f) => [f.file, f.line, f.yours]), [['a.css', 2, false], ['a.css', 8, true], ['new file.css', 1, true]]);
  assert.equal(hard, 3);
  const out = scan().stdout;
  assert.ok(out.indexOf('On lines this change wrote (2)') < out.indexOf('a.css:8') && out.indexOf('a.css:8') < out.indexOf('Older, in the same files (1)') && out.indexOf('Older, in') < out.indexOf('a.css:2'), out);
  assert.doesNotMatch(spawnSync(process.execPath, [scanner, 'a.css'], { cwd: dir, env, encoding: 'utf8' }).stdout, /this change wrote/);
});
test('the same unlisted color again and again is told once, as a DESIGN.md that is behind', (t) => {
  const design = '---\ncolors:\n  accent: "#226766"\n  ink: "#1b1f23"\n---\n', two = (n, c) => `.${n}{color:${c}}\n.${n} b{border-color:${c}}\n.${n} i{color:#226766}\n`;
  const drift = (files) => all(t, { 'DESIGN.md': design, ...files }).filter((f) => /^off-token|^design-behind/.test(f.id)).map((f) => [f.id, f.file, f.match]);
  const often = { 'a.css': two('a', '#d9480f'), 'b.css': two('b', '#D9480F'), 'c.css': `${two('c', '#d9480f')}.c u{color:#7048e8}\n` };
  assert.deepEqual(drift(often), [['design-behind', 'DESIGN.md', '1 repeated in the code (#d9480f ×6 in 3 files)'], ['off-token-color', 'c.css', '1 not in DESIGN.md (#7048e8, nearest `accent` #226766)']]);
  delete often['c.css'];
  assert.deepEqual(drift(often).map((d) => d[0]), ['off-token-color', 'off-token-color'], 'two files are no decision yet');
});
// 5.4.4: the largest h1 against the largest h2 of a page, from its CSS
const flat = (t, files, ...args) => all(t, files, ...args).filter((f) => f.id === 'flat-headline').map((f) => f.match);
const pageOf = (css, body = '<h1>Bread</h1><h2>Today</h2>', head = '') => `<!doctype html><html lang="en"><head>${head}<style>\n${css}\n</style></head><body>${body}</body></html>`;
test('a headline that its section headings overtake between two clamp ends is found, with sizes and widths', (t) => {
  const css = 'h1{font-size:clamp(2rem,4vw,3.6rem)}\nh2{font-size:3.5rem}\n@media (width < 700px){h2{font-size:34px}}';
  assert.deepEqual(flat(t, { 'a.html': pageOf(css) }), ['h1 51px, h2 56px at 1280px (0.91 ×), too flat at 390 and 1440px too']);
  assert.deepEqual(flat(t, { 'a.html': pageOf('html{font-size:62.5%}h1{font-size:calc(2.5rem + 2vw)}h2{font-size:4rem}') }), ['h1 33px, h2 40px at 390px (0.82 ×)']);
  assert.deepEqual(flat(t, { 'a.html': pageOf('.lead{font-size:20px}.lead h1{font-size:2em}h2{font-size:36px}', '<div class="lead"><h1>Bread</h1></div><h2>Today</h2>') }), ['h1 40px, h2 36px at 390px (1.11 ×), too flat at 1280 and 1440px too']);
});
test('the winner is the rule the browser takes: weight, order, layers, the largest words inside', (t) => {
  assert.deepEqual(flat(t, { 'a.html': pageOf('.hero h1{font-size:60px}h1{font-size:40px}h2{font-size:40px}', '<div class="hero"><h1>Bread</h1></div><h2>Today</h2>') }), []);
  assert.deepEqual(flat(t, { 'a.html': pageOf('h1{font-size:60px}@layer base{h1{font-size:40px}}h2{font-size:40px}') }), []);
  assert.deepEqual(flat(t, { 'a.html': pageOf('h1{font-size:30px}h1 b{font-size:64px}h2{font-size:40px}', '<h1>Our <b>bread</b></h1><h2>Today</h2>') }), []);
  assert.equal(flat(t, { 'a.html': pageOf('h1,h2{font-size:40px}', '<!-- slop-ok: flat-headline — one size on purpose -->\n<h1>Bread</h1>\n<h2>Today</h2>') }).length, 0);
});
test('it reads the sheets a page links, and stays silent about whatever it can\'t work out', (t) => {
  const link = '<link rel="stylesheet" href="css/site.css">', site = 'h1{font-size:40px}h2{font-size:40px}';
  assert.equal(flat(t, { 'a.html': pageOf('', undefined, link), 'css/site.css': site }).length, 1);
  assert.equal(flat(t, { 'App.jsx': "import './css/site.css';\nexport default () => <main><h1>Bread</h1><h2>Today</h2></main>;\n", 'css/site.css': site }).length, 1);
  const silent = {
    'a sheet that is not there': pageOf(site, undefined, '<link rel="stylesheet" href="other.css">'),
    'a sheet from elsewhere': pageOf(site, undefined, '<link rel="stylesheet" href="https://cdn.example.com/kit.css">'),
    'a container unit': pageOf('h1{font-size:12cqi}h2{font-size:40px}'),
    'a size that depends on a container': pageOf('h1{font-size:40px}h2{font-size:40px}@container (width > 40rem){h1{font-size:80px}}'),
    'a width nobody knows': pageOf('h1{font-size:40px}h2{font-size:40px}@media (min-aspect-ratio: 1/3){h1{font-size:80px}}'),
    'a class for the size': pageOf(site, '<h1 class="text-7xl">Bread</h1><h2>Today</h2>'),
    'no size for the headline': pageOf('h2{font-size:40px}'),
    'a headline only for screen readers': pageOf(site, '<h1 class="sr-only">Bread</h1><h2>Today</h2>'),
    'an unknown name': pageOf('h1{font-size:var(--gone)}h2{font-size:40px}'),
    'the name of a screen': pageOf('h1{font-size:24px}h2{font-size:22px}'),
    'fonts are no unknown sheet, and the step is fine': pageOf('h1{font-size:60px}h2{font-size:40px}', undefined, '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter">'),
  };
  for (const [why, page] of Object.entries(silent)) assert.deepEqual(flat(t, { 'a.html': page }), [], why);
  assert.equal(flat(t, { 'a.html': pageOf(site, undefined, '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter">') }).length, 1);
});

test('a designed select with the system popup is reported; a styled popup, a list box and a plain page are not', (t) => {
  const found = (files) => JSON.parse(run(project(t, files), '.').stdout).findings.filter((f) => f.id === 'unstyled-select' && !f.waived).map((f) => `${f.tier} ${f.file}:${f.line}`);
  const css = 'select { border: 1px solid #888; border-radius: 4px; }\n';
  const page = '<label for="a">Team</label>\n<select id="a"><option>One</option></select>\n';
  assert.deepEqual(found({ 'a.css': css, 'b.html': page }), ['cal b.html:2']);
  assert.deepEqual(found({ 'b.tsx': 'export const A = () => <select className="rounded border"><option>One</option></select>\n' }), ['cal b.tsx:1']);
  assert.deepEqual(found({ 'a.css': `${css}select, select::picker(select) { appearance: base-select; }\n`, 'b.html': page }), []);
  // half done: the picker is named, but never switched on
  assert.deepEqual(found({ 'a.css': `${css}select::picker(select) { padding: 4px; }\n`, 'b.html': page }), ['cal b.html:2']);
  assert.deepEqual(found({ 'a.css': css, 'b.html': '<select multiple><option>One</option></select>\n<select size="4"><option>One</option></select>\n<select aria-hidden="true" tabindex="-1"></select>\n' }), []);
  assert.deepEqual(found({ 'a.css': css, 'b.tsx': 'export const A = () => <Select><Option /></Select>\n' }), []);
  assert.deepEqual(found({ 'b.html': page }), []);
});

// 5.4.7: both hit an app that was fine. The small thing was a picture in a large button, the strong color a warm line.
test('the control is the last part of a selector, and a quiet line stays quiet until it holds the accent', (t) => {
  assert.deepEqual(serious(t, {
    'icon.css': '.select > button svg { width: 16px; }\n.btn .badge { height: 18px; }\n.btn::after { height: 2px; }\n.chip > img { width: 12px; }\n',
    'small.css': 'button.mini { height: 16px; }\n.bar > .btn { height: 18px; }\n.x, .btn:hover { width: 12px; }\n.chip > .remove { width: 16px; }\n',
    'line.css': ':root { --line: #d8b48a; --accent: #b4451f; --rule-line: #b4451f; }\n.bar { border-bottom: 1px solid var(--line); }\n.head { border-bottom: 1px solid var(--rule-line); }\n.q { border-left: 4px solid var(--line); }\n',
  }), ['one-sided-accent line.css:3', 'one-sided-accent line.css:4', 'small-target small.css:1', 'small-target small.css:2', 'small-target small.css:3', 'small-target small.css:4']);
  // the accent under another name, in another notation, or as a wide drawn stripe
  assert.deepEqual(serious(t, {
    'brand.css': ':root { --color-brand: #6366f1; --line: rgb(99, 102, 241); --soft-line: color-mix(in srgb, var(--color-brand) 20%, white); }\n.a { border-left: 1px solid var(--line); }\n.b { border-left: 1px solid var(--soft-line); }\n',
    'triplet.css': ':root { --primary: 262 83% 58%; --border: hsl(var(--primary)); }\n.a { border-left: 1px solid var(--border); }\n',
  }), ['one-sided-accent brand.css:2', 'one-sided-accent triplet.css:2']);
  const drawn = JSON.parse(run(project(t, { 'drawn.css': ':root { --border: #6366f1; }\n.x::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--border); }\n' }), '.').stdout).findings;
  assert.ok(drawn.some((f) => f.id === 'drawn-stripe'));
});
