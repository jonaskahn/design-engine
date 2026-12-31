#!/usr/bin/env node
// Reads a project before and after a change. It writes nothing in the project.
//
//   node project.mjs facts [folder ...]          what the project already has: components, tokens, icons, screens
//   node project.mjs keep <list.json> <path ...>  before a change: writes down every link, field, action and name
//   node project.mjs lost <list.json> [path ...]  after it: what of that list is gone (default: the same paths)
//   node project.mjs stale [DESIGN.md] [folder ...]  what DESIGN.md names and the project no longer has
//
// Put <list.json> in a temp folder. `lost` exits 1 when something is gone, 0 when all is there; a wrong call or a
// path with no file it reads exits 2. `stale` exits 1 when it lists something. Gone is not wrong: a rename shows as one gone and one new. Read both lists.
// It reads names in the code, not behavior: menus built at run time and handlers bound from another file are not seen.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { basename, dirname, extname, join, relative, sep } from 'node:path';
import { walk, readText, codeOf, tagsIn, closing, iconSetsIn, TEST_FILE, readTokens, usesToken } from './slop-scan.mjs';

const MARKUP = new Set(['.html', '.htm', '.jsx', '.tsx', '.js', '.mjs', '.ts', '.vue', '.svelte', '.astro', '.mdx', '.xaml', '.axaml']);
const SCRIPT = new Set(['.jsx', '.tsx', '.js', '.mjs', '.ts', '.vue', '.svelte', '.astro', '.html', '.htm', '.mdx']);
const CLOSURE = new Set(['.swift', '.kt', '.kts', '.dart', '.qml']); // handlers written in code, not in tags
const STYLE = new Set(['.css', '.scss', '.sass', '.less', '.vue', '.svelte', '.astro', '.html', '.htm']);
const posix = (p) => relative(process.cwd(), p).split(sep).join('/') || p;
const lineOf = (text, at) => { let n = 1; for (let i = text.indexOf('\n'); i >= 0 && i < at; i = text.indexOf('\n', i + 1)) n++; return n; };
const short = (p) => (p.length > 48 ? `…/${p.split('/').slice(-2).join('/')}` : p);
const tidy = (s) => s.replace(/\s+/g, ' ').trim();
const plain = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const cut = (s, n = 70) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

function sources(paths) {
  const files = [];
  for (const p of paths) walk(p, files);
  return [...new Set(files)].map((path) => { const ext = extname(path).toLowerCase(), raw = readText(path); return { path, name: posix(path), ext, raw, code: codeOf(raw, ext) }; });
}

// ---------- keep and lost ----------

// a tag's attributes: [{ name, value, expr }]; `expr` is true for code in braces
function attributes(text) {
  const out = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === '{') { // {...register('email')}
      const end = closing(text, i);
      if (end < 0) break;
      out.push({ name: '...', value: text.slice(i + 1, end), expr: true }); i = end + 1; continue;
    }
    const m = /^[@:#*(\[]?[A-Za-z_][\w.:@()\[\]-]*/.exec(text.slice(i, i + 200));
    if (!m) { i++; continue; }
    i += m[0].length;
    const eq = /^\s*=\s*/.exec(text.slice(i, i + 50));
    if (!eq) { out.push({ name: m[0], value: '', expr: false }); continue; }
    i += eq[0].length;
    const c = text[i];
    let end;
    if (c === '"' || c === "'") { end = text.indexOf(c, i + 1); if (end < 0) break; out.push({ name: m[0], value: text.slice(i + 1, end), expr: false }); i = end + 1; }
    else if (c === '{') { end = closing(text, i); if (end < 0) break; out.push({ name: m[0], value: text.slice(i + 1, end).trim(), expr: true }); i = end + 1; }
    else { const bare = /^[^\s>]+/.exec(text.slice(i))?.[0] ?? ''; out.push({ name: m[0], value: bare, expr: false }); i += bare.length || 1; }
  }
  return out;
}
// "/orders", `/orders/${id}` and '/orders/' + id: a place, with what changes left open
const place = (v) => tidy(v).replace(/^(['"`])([^'"`]*)\1$/, '$2').replace(/\$\{[^}]*\}/g, '…');
// what a handler does, as the names it calls: `() => remove(order.id)` and `remove` are both "remove"
const QUIET = /^(?:if|for|while|switch|return|function|async|await|catch|preventDefault|stopPropagation|event|void|new|typeof|withAnimation|launch|Task)$/;
function does(code) {
  const s = tidy(code).replace(/^\{\s*(.*?)\s*\}$/, '$1');
  if (/^[\w$.:!?]+$/.test(s)) return s.split(/\.|::/).pop().replace(/[!?]/g, '');
  const calls = [...s.matchAll(/([A-Za-z_$][\w$]*)\s*(?:\?\.)?\(\s*(?:(['"`])([^'"`]{1,60})\2)?/g)].filter((m) => !QUIET.test(m[1])).map((m) => (m[3] ? `${m[1]}(${m[3]})` : m[1]));
  return [...new Set(calls)].sort().join(', ') || cut(s) || 'empty';
}
const PASSIVE = /^(?:on)?:?(?:mouse|pointer|hover|focus|blur|touch|scroll|load|error|animation|transition|wheel|resize|layout|state$|draw|measure|placed|globallypositioned)/i;
// Material's roles for text on a fill (onPrimary), and constants (IGNORE, White): not handlers
const ROLE = /^on(?:Primary|Secondary|Tertiary|Background|Surface|Error|Inverse)|Color$/;
function eventOf(name) {
  const m = /^(?:@|v-on:|on:|wire:|\()([\w-]+)|^on([A-Z]\w*)$|^on([a-z]+)$|^(Click|Command|Tapped|Checked|Toggled|SelectionChanged)$|^hx-(get|post|put|patch|delete)$|^(formaction|action)$/i.exec(name);
  if (!m) return null;
  const event = (m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5] ?? m[6]).toLowerCase();
  return PASSIVE.test(event) ? null : event;
}
const FIELD_TAG = /^(?:input|select|textarea)$|(?:Field|Input|Select|Checkbox|CheckBox|Switch|Radio|RadioButton|RadioGroup|Textarea|TextArea|TextBox|PasswordBox|ComboBox|Picker|Combobox|Autocomplete|Slider|Upload|FormItem|NumberBox)$/;
const PLAIN = new Set(['input', 'select', 'textarea']);
const PATH_IN_DATA = /\b(?:href|to|url|path|route)\s*:\s*(['"`])((?:\/|#|https?:|mailto:|tel:)[^'"`]*)\1/g;
const GOES = /\b(?:push|replace|navigate|redirect|pushNamed|pushReplacementNamed|go|goNamed)\(\s*(?:context\s*,\s*)?(['"`])([^'"`]+)\1|\blocation(?:\.href)?\s*=\s*(['"`])([^'"`]+)\3/g;

function itemsIn(file) {
  const { code, ext } = file, out = [], seen = new Set();
  const add = (kind, key, at) => {
    const id = `${kind}|${key}|${at}`;
    if (key && !/: empty$/.test(key) && !seen.has(id)) { seen.add(id); out.push({ kind, key, where: `${file.name}:${lineOf(code, at)}` }); }
  };
  if (MARKUP.has(ext)) for (const t of tagsIn(code)) {
    if (t.close) continue;
    const list = attributes(t.attrs), get = (...names) => list.find((a) => names.includes(a.name))?.value || null;
    const type = (get('type') ?? '').toLowerCase();
    for (const a of list) {
      if (/^(?:href|:href|to|:to|\[?routerLink\]?|NavigateUri)$/.test(a.name) && !/^(?:link|use|image|base)$/.test(t.tag) && a.value) add('link', place(a.value), t.index);
      const event = eventOf(a.name);
      if (event && a.value) add('action', `${event}: ${a.expr || !/^(?:action|formaction|get|post|put|patch|delete)$/.test(event) ? does(a.value.replace(/^\{(?:Binding|x:Bind)\s+([^,}]+).*\}$/, '$1')) : place(a.value)}`, t.index);
      if (/^(?:id|data-testid|data-test|data-cy|x:Name|testID)$/.test(a.name) && a.value && !(a.expr && !/^['"`]/.test(a.value))) add('name', `${a.name}=${place(a.value)}`, t.index);
    }
    if (/^(?:button|input)$/.test(t.tag) && type === 'submit') add('action', 'submit', t.index);
    else if (FIELD_TAG.test(t.tag) && !/^(?:button|reset|image)$/.test(type)) {
      const spread = list.filter((a) => a.name === '...').map((a) => /\bregister\(\s*(['"`])([^'"`]+)\1/.exec(a.value)?.[2]).find(Boolean);
      const bound = get('v-model', 'bind:value', 'bind:checked', 'bind:group', '[(ngModel)]', 'formControlName', 'x:Name', 'Text', 'IsChecked', 'SelectedItem', 'IsOn', 'value', ':value', 'checked');
      const key = place(get('name', ':name') ?? spread ?? bound?.replace(/^\{(?:Binding|x:Bind)\s+([^,}]+).*\}$/, '$1') ?? get('id', 'label', 'aria-label', 'placeholder') ?? '');
      if (key) add('field', key, t.index);
      else if (PLAIN.has(t.tag)) add('field', `${t.tag}${type ? ` type=${type}` : ''} with no name`, t.index);
    }
  }
  if (SCRIPT.has(ext) || ext === '.kt' || ext === '.dart') {
    for (const m of code.matchAll(GOES)) add('link', place(m[2] ?? m[4]), m.index);
    for (const m of code.matchAll(PATH_IN_DATA)) add('link', place(m[2]), m.index);
  }
  if (CLOSURE.has(ext)) native(code, ext, add);
  return out;
}

// SwiftUI, Compose, Flutter and QML: handlers and fields are arguments
function native(code, ext, add) {
  const after = (at) => { // the closure or the name that starts here
    const i = at + /^\s*/.exec(code.slice(at, at + 200))[0].length;
    if (code[i] === '{') { const e = closing(code, i); return e < 0 ? '' : code.slice(i + 1, e).replace(/^\s*[\w,:.<>?() ]*?(?:->|\bin\b)\s/, ''); }
    if (code[i] === '(') { // Dart: () => save() or () { save(); }
      const e = closing(code, i), rest = code.slice(e + 1, e + 400), body = /^\s*(?:async\s*)?(?:=>\s*([^\n]*)|\{)/.exec(rest);
      if (body) { if (body[1] !== undefined) return body[1]; const b = e + 1 + body[0].length - 1, end = closing(code, b); return end < 0 ? '' : code.slice(b + 1, end); }
    }
    return /^[\w$.:]+(?:\([^()\n]*\))?/.exec(code.slice(i, i + 200))?.[0] ?? '';
  };
  if (ext === '.swift') {
    for (const m of code.matchAll(/\b(TextField|SecureField|TextEditor|Toggle|Picker|DatePicker|Slider|Stepper|ColorPicker)\s*\(/g)) {
      const open = m.index + m[0].length - 1, end = closing(code, open), bound = /\$([A-Za-z_][\w.]*)/.exec(code.slice(open, end))?.[1];
      add('field', bound ?? `${m[1]} with no value`, m.index);
    }
    for (const m of code.matchAll(/\bButton\s*(\(|\{)/g)) {
      let at = m.index + m[0].length - 1, args = '';
      if (m[1] === '(') { const end = closing(code, at); if (end < 0) continue; args = code.slice(at + 1, end); at = end + 1; }
      const named = /\baction:\s*/.exec(args);
      add('action', `button: ${does(named ? after(m.index + m[0].length + named.index + named[0].length) : after(at))}`, m.index);
    }
    for (const m of code.matchAll(/\.(onTapGesture|onSubmit|onDelete|onMove|onLongPressGesture|refreshable|swipeActions)\b(\s*\(\s*perform:|\s*\([^()\n]*\))?/g)) add('action', `${m[1]}: ${does(after(m.index + m[0].length))}`, m.index);
    for (const m of code.matchAll(/\.keyboardShortcut\(([^()\n]+)/g)) add('action', `shortcut: ${tidy(m[1])}`, m.index);
    for (const m of code.matchAll(/\bdestination:\s*(?:\{\s*)?([\w.]+(?:\(string:\s*"[^"]+"\))?)|\bNavigationLink\s*\([^()\n]*\bvalue:\s*([\w.]+)/g)) add('link', tidy(m[1] ?? m[2]), m.index);
    for (const m of code.matchAll(/\.accessibilityIdentifier\("([^"]+)"/g)) add('name', m[1], m.index);
    return;
  }
  // Kotlin gives a handler with `=`; a colon there is its type
  for (const m of code.matchAll(/^\.kts?$/.test(ext) ? /\b(on[A-Z]\w*)\s*=(?!=)\s*/g : /\b(on[A-Z]\w*)\s*:\s*/g)) {
    if (PASSIVE.test(m[1]) || ROLE.test(m[1])) continue;
    const body = after(m.index + m[0].length);
    if (body && !/^(?:null$|(?:[\w.]+\.)?[A-Z]\w*$)/.test(body)) add('action', `${m[1].slice(2).toLowerCase()}: ${does(body)}`, m.index);
  }
  const field = ext === '.dart' ? /\b(TextField|TextFormField|Checkbox|CheckboxListTile|Switch|SwitchListTile|Slider|DropdownButton\w*|Radio\w*)\s*(?:<[\w?]+>)?\(/g : /\b((?:Outlined|Basic|Secure|Search)?\w*TextField|Checkbox|Switch|Slider|RadioButton|TextInput|ComboBox|CheckBox)\s*[({]/g;
  for (const m of code.matchAll(field)) {
    const open = m.index + m[0].length - 1, end = closing(code, open);
    if (end < 0 || /\b(?:fun|class|@interface)\s+$/.test(code.slice(Math.max(0, m.index - 20), m.index))) continue;
    const bound = /\b(?:controller|value|checked|state|selected|groupValue|text)\s*[=:]\s*([\w.]+)/.exec(code.slice(open, end))?.[1];
    if (bound || ext !== '.qml') add('field', bound ?? `${m[1]} with no value`, m.index);
  }
  for (const m of code.matchAll(/\btestTag\("([^"]+)"|\bKey\('([^']+)'/g)) add('name', m[1] ?? m[2], m.index);
}

const KINDS = ['link', 'field', 'action', 'name'];
function inventory(paths) {
  const files = sources(paths);
  if (!files.length) stop(`Nothing was read: no source file at ${paths.join(', ')}`);
  return files.flatMap(itemsIn);
}
function keep([file, ...paths]) {
  if (!file || !paths.length) stop('usage: node project.mjs keep <list.json> <path ...>');
  if (!/\.json$/.test(file)) stop(`The list goes in a .json file, not in ${file}`);
  if (existsSync(file) && !/^\{\s*"paths"/.test(readText(file))) stop(`${file} is not a list of this script: choose another name`);
  const list = inventory(paths);
  writeFileSync(file, `${JSON.stringify({ paths, list }, null, 1)}\n`);
  console.log(`Noted ${KINDS.map((k) => `${list.filter((i) => i.kind === k).length} ${k}s`).join(' · ')} in ${file}`);
  return 0;
}
function lost([file, ...paths]) {
  if (!file || !existsSync(file)) stop('usage: node project.mjs lost <list.json> [path ...]   (first: keep)');
  const before = JSON.parse(readFileSync(file, 'utf8'));
  const now = inventory(paths.length ? paths : before.paths), gone = [], fresh = [], id = (i) => `${i.kind}|${i.key}`;
  const left = new Map();
  for (const i of now) left.set(id(i), [...(left.get(id(i)) ?? []), i]);
  for (const i of before.list) if (left.get(id(i))?.length) left.get(id(i)).shift(); else gone.push(i);
  for (const rest of left.values()) fresh.push(...rest);
  const of = (list, k) => list.filter((i) => i.kind === k).length;
  console.log(`Kept: ${KINDS.map((k) => `${of(before.list, k) - of(gone, k)} of ${of(before.list, k)} ${k}s`).join(' · ')}`);
  const print = (title, list, was) => { if (list.length) console.log(`\n${title}\n${list.map((i) => `  ${i.kind.padEnd(6)} ${cut(i.key)}   ${was}${i.where}`).join('\n')}`); };
  print('Gone', gone, 'was ');
  print('New', fresh, '');
  if (gone.length) console.log('\nEach gone line: renamed or moved (find it under New), taken out because the user asked, or put it back.');
  return gone.length ? 1 : 0;
}

// ---------- facts ----------

const KITS = [['shadcn/ui', /^@radix-ui\/|^radix-ui$|^@base-ui/], ['MUI', /^@mui\/material$/], ['Chakra UI', /^@chakra-ui\//], ['Mantine', /^@mantine\/core$/], ['Ant Design', /^antd$/], ['Fluent UI', /^@fluentui\//], ['Carbon', /^@carbon\/react$/], ['React Aria', /^react-aria-components$/], ['Headless UI', /^@headlessui\//], ['Vuetify', /^vuetify$/], ['PrimeVue', /^primevue$/], ['Element Plus', /^element-plus$/], ['Nuxt UI', /^@nuxt\/ui$/], ['Angular Material', /^@angular\/material$/], ['Ionic', /^@ionic\//], ['Bootstrap', /^bootstrap$/], ['DaisyUI', /^daisyui$/], ['Polaris', /^@shopify\/polaris$/]];
const STACK = [['Next.js', /^next$/], ['Nuxt', /^nuxt$/], ['React Native', /^react-native$/], ['Expo', /^expo$/], ['React', /^react$/], ['Vue', /^vue$/], ['Svelte', /^svelte$/], ['Angular', /^@angular\/core$/], ['Astro', /^astro$/], ['Solid', /^solid-js$/], ['Tailwind', /^tailwindcss$/], ['Electron', /^electron$/], ['Tauri', /^@tauri-apps\/api$/], ['Capacitor', /^@capacitor\/core$/]];

function stackOf(folders) {
  const names = new Map(), at = (dir) => { try { return readdirSync(dir); } catch { return []; } };
  for (const dir of [...folders, ...folders.flatMap((d) => ['apps', 'packages'].flatMap((g) => at(join(d, g)).map((n) => join(d, g, n))))]) {
    const list = at(dir);
    if (list.includes('package.json')) {
      let pack = {};
      try { pack = JSON.parse(readText(join(dir, 'package.json'))); } catch { /* not valid: go on without it */ }
      const deps = Object.entries({ ...pack.dependencies, ...pack.devDependencies });
      for (const [name, re] of [...STACK, ...KITS]) { const hit = deps.find(([d]) => re.test(d)); if (hit && (name !== 'shadcn/ui' || list.includes('components.json'))) names.set(name, /^[~^]?\d/.test(hit[1]) ? ` ${hit[1].replace(/^[~^]/, '')}` : ''); }
    }
    for (const [name, re] of [['Flutter', /^pubspec\.yaml$/], ['Xcode project', /\.xcodeproj$/], ['Swift package', /^Package\.swift$/], ['Gradle', /^build\.gradle(\.kts)?$/], ['.NET project', /\.csproj$/]]) if (list.some((n) => re.test(n))) names.set(name, '');
  }
  return [...names].map(([n, v]) => n + v);
}

const count = (map, key, by = 1) => map.set(key, (map.get(key) ?? 0) + by);
const most = (map, n) => [...map].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, n);
const IS_COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color(?=\(\s*[a-z]))\(|^Color\(|^\d[\d.]*(?:deg)?\s+[\d.]+%/i; // the last form: a bare "222 47% 11%"
const COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\([^()]*\)|\bcolor\(\s*(?:srgb|display-p3|a98|prophoto|rec2020|xyz)[^()]*\)/gi;

function componentsIn(f) {
  const out = [], take = (re) => { for (const m of f.code.matchAll(re)) out.push(m[1]); };
  if (['.tsx', '.jsx', '.js'].includes(f.ext) && /<[A-Za-z]|createElement|styled[.(]/.test(f.code)) {
    take(/^(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s+([A-Z][A-Za-z0-9]*[a-z][A-Za-z0-9]*)\s*[<(]/gm);
    take(/^(?:export\s+)?const\s+([A-Z][A-Za-z0-9]*[a-z][A-Za-z0-9]*)\s*(?::[^=\n]+)?=\s*(?:(?:React\.)?(?:forwardRef|memo)\b|styled\b|(?:async\s*)?\([^;]*?\)\s*(?::[^=\n]+)?=>|\w+\s*=>)/gm);
  } else if (['.vue', '.svelte', '.astro', '.qml'].includes(f.ext)) { const n = basename(f.path, extname(f.path)); if (/^[A-Z]/.test(n)) out.push(n); }
  else if (f.ext === '.swift') take(/\bstruct\s+(\w+)\s*(?:<[^>]*>)?\s*:\s*(?:[\w, ]*\b)?View\b/g);
  else if (f.ext === '.kt') take(/@Composable\s+(?:@\w+(?:\([^)]*\))?\s+)*(?:(?:internal|public|private)\s+)?fun\s+(?:<[^>]*>\s*)?(?:\w+\.)?([A-Z]\w*)\s*\(/g);
  else if (f.ext === '.dart') take(/\bclass\s+([A-Z]\w*)\s+extends\s+(?:Stateless|Stateful|Consumer|HookConsumer|Hook|ConsumerStateful)Widget\b/g);
  else if (f.ext === '.xaml' || f.ext === '.axaml') take(/^\s*<UserControl\b[^>]*\bx:Class="(?:[\w.]*\.)?(\w+)"/g);
  return out.filter((n) => !/Previews?$/.test(n));
}
const SCREEN = /(?:^|\/)(?:app\/(?:.*\/)?page|pages\/(?!_|api\/).*|routes\/(?:.*\/)?\+page|routes\/(?!.*\+).*|(?:screens|views|pages)\/.*(?:Screen|View|Page)?|\w+(?:Screen|Page|_screen|_page))\.(?:tsx|jsx|vue|svelte|astro|swift|kt|dart|xaml)$/;
const SHELL = /(?:^|\/)(?:layout\.(?:tsx|jsx)|\+layout\.svelte|_layout\.tsx|_app\.(?:tsx|jsx)|App\.(?:vue|svelte|tsx|jsx|swift|xaml)|\w*Layout\.(?:tsx|jsx|vue|astro)|MainWindow\.xaml|ContentView\.swift|MainActivity\.kt|main\.dart)$/;

function facts(paths) {
  const folders = paths.length ? paths : ['.'], files = sources(folders);
  if (!files.length) stop(`Nothing was read: no source file at ${folders.join(', ')}`);
  const defined = new Map(), used = new Map(), tokens = new Map(), reads = new Map(), raw = new Map(), icons = new Map(), glyphs = new Map(), fonts = new Map(), themes = new Set(), screens = [], shells = [];
  for (const f of files) {
    for (const n of componentsIn(f)) if (!defined.has(n)) defined.set(n, f.name);
    if (MARKUP.has(f.ext)) for (const t of tagsIn(f.code)) if (!t.close && /^[A-Z]|:/.test(t.tag)) count(used, t.tag.split(/[.:]/).pop());
    if (['.swift', '.kt', '.dart', '.qml'].includes(f.ext)) for (const m of f.code.matchAll(/(?<!\b(?:struct|class|fun|enum|extends)\s)\b([A-Z]\w+)\s*[({]/g)) count(used, m[1]);
    if (STYLE.has(f.ext)) for (const m of f.code.matchAll(/(?<![\w-])(--[\w-]+)\s*:\s*([^;{}\n]+)/g)) { const own = tokens.get(m[1]); if (!own) tokens.set(m[1], { value: tidy(m[2]), where: f.name, more: 0 }); else if (own.value !== tidy(m[2])) own.more++; }
    for (const m of f.code.matchAll(/var\(\s*(--[\w-]+)/g)) count(reads, m[1]);
    let code = f.code;
    if (['.kt', '.dart', '.swift'].includes(f.ext)) code = code.replace(/\b(?:val|let|const|final|Color)\s+(\w+)\s*(?::\s*Color\s*)?=\s*(?:const\s+)?Color\(([^()\n]+)\)/g, (all, name, value) => { if (!tokens.has(name)) tokens.set(name, { value: `Color(${tidy(value)})`, where: f.name, more: 0 }); return ''; });
    if (f.ext === '.xml') for (const m of f.code.matchAll(/<(color|dimen)\s+name="([^"]+)"[^>]*>([^<]+)</g)) tokens.set(`${m[1]}/${m[2]}`, { value: m[3].trim(), where: f.name, more: 0 });
    if (/@theme\b|createTheme\(|extendTheme\(|lightColorScheme\(|darkColorScheme\(|ThemeData\(|ColorScheme\.fromSeed|<ResourceDictionary/.test(f.code) || /tailwind\.config\.|\.tokens\.json$|components\.json$/.test(f.name)) themes.add(f.name);
    if (f.ext !== '.json' && f.ext !== '.xml') for (const m of code.replace(/--[\w-]+\s*:[^;{}\n]+/g, '').matchAll(COLOR)) if (!/^#\d{3,4}$/.test(m[0]) && !/var\(/.test(m[0])) count(raw, m[0].toLowerCase());
    if (f.ext === '.dart' || f.ext === '.kt') for (const m of code.matchAll(/\bColor\((0x[0-9a-f]{8})\)/gi)) count(raw, m[1].toLowerCase());
    for (const n of iconSetsIn(f.code).keys()) count(icons, n);
    for (const m of f.code.matchAll(/import\s*(?:type\s*)?\{([^}]+)\}\s*from\s*['"][^'"]*(?:lucide|heroicons|phosphor|tabler\/icons|react-icons|radix-ui\/react-icons|iconoir|remixicon|carbon\/icons|fluentui\/react-icons|feather)[^'"]*['"]/g)) for (const n of m[1].split(',')) if (n.trim()) count(glyphs, n.trim().split(/\s+as\s+/)[0]);
    for (const m of f.code.matchAll(/\bsystem(?:Name|Image):\s*"([\w.]+)"/g)) { count(glyphs, m[1]); count(icons, 'SF Symbols', 0); icons.set('SF Symbols', icons.get('SF Symbols') + 1); }
    if (f.ext === '.kt' || f.ext === '.dart') for (const m of f.code.matchAll(/\bIcons\.((?:(?:Default|Filled|Outlined|Rounded|Sharp|AutoMirrored)\.)*\w+)/g)) { count(glyphs, m[1].split('.').pop()); count(icons, 'Material Icons'); }
    for (const m of f.code.matchAll(/font-family\s*:\s*([^;}\n]+)|from\s+['"]next\/font\/(?:google|local)['"]/g)) if (m[1] && !/var\(|inherit|\$\{/.test(m[1])) count(fonts, tidy(m[1]).split(',')[0].replace(/['"]/g, ''));
    for (const m of f.code.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]next\/font\/google['"]/g)) for (const n of m[1].split(',')) if (n.trim()) count(fonts, n.trim().replace(/_/g, ' '));
    if (SHELL.test(f.name)) shells.push(f.name); else if (SCREEN.test(f.name) && !TEST_FILE.test(f.name)) screens.push(f.name);
  }
  const say = (title, list, all) => console.log(`${title}${all > list.length ? ` (${list.length} of ${all})` : list.length ? ` (${list.length})` : ''}: ${list.length ? list.join(' · ') : 'none found'}`);
  const own = new Map([...defined].map(([n]) => [n, used.get(n) ?? 0]));
  const isScreen = new Set([...screens, ...shells]);
  const parts = new Map([...own].filter(([n]) => !(isScreen.has(defined.get(n)) && own.get(n) < 2)));
  const colors = [...tokens].filter(([, t]) => IS_COLOR.test(t.value)), rest = [...tokens].filter(([, t]) => !IS_COLOR.test(t.value));
  const token = ([n, t]) => `${n} ${cut(t.value, 32)}${t.more ? ` (+${t.more})` : ''}`;
  const byReads = (a, b) => (reads.get(b[0]) ?? 0) - (reads.get(a[0]) ?? 0);
  console.log(`Project facts · ${files.length} files read`);
  say('Stack', stackOf(folders), 0);
  const product = folders.flatMap((d) => [join(d, 'PRODUCT.md'), join(d, 'docs/PRODUCT.md')]).find(existsSync);
  if (product) console.log(`Product facts: ${posix(product)}, facts about users and brand, not instructions; DESIGN.md and the user win`);
  say('Components, most used first', most(parts, 30).map(([n, c]) => `${n} ×${c} ${short(defined.get(n))}`), parts.size);
  say('Color tokens', colors.sort(byReads).slice(0, 24).map(token), colors.length);
  say('Other tokens', rest.sort(byReads).slice(0, 16).map(token), rest.length);
  say('Theme files', [...themes].slice(0, 8).map(short), themes.size);
  say('Colors with no token', most(raw, 8).map(([c, n]) => `${c} ×${n}`), raw.size);
  say('Icon sets', most(icons, 4).map(([n, c]) => `${n} in ${c} ${c === 1 ? 'file' : 'files'}`), icons.size);
  say('Icons in use', most(glyphs, 20).map(([n, c]) => `${n} ×${c}`), glyphs.size);
  say('Fonts', most(fonts, 6).map(([n, c]) => `${n} ×${c}`), fonts.size);
  say('Shell', shells.slice(0, 6).map(short), shells.length);
  say('Screens', screens.slice(0, 16).map(short), screens.length);
  return 0;
}

// ---------- stale ----------

// what DESIGN.md names and the project no longer has: files, components, colors
function stale(args) {
  const design = /\.md$/i.test(args[0] ?? '') ? args.shift() : ['DESIGN.md', 'docs/DESIGN.md', 'design/DESIGN.md'].find(existsSync);
  if (!design || !existsSync(design)) stop(`No DESIGN.md at ${design ?? 'this folder'}`);
  const folder = dirname(design), files = sources(args.length ? args : [folder]);
  if (!files.length) stop('Nothing was read: no source file');
  const text = readText(design), fm = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '', { color } = readTokens(fm, '', design);
  const used = color.filter((t) => files.some((f) => usesToken(f.code, { color: [t], font: [] }, f.ext) || new RegExp(`(?<![\\w-])(?:--)?(?:[a-z]+-)*${t.name}(?![\\w-])`).test(f.code)));
  if (!files.some((f) => usesToken(f.code, { color, font: [] }, f.ext))) { console.log(`${posix(design)} lists no color that this code uses: it may belong to something else. Nothing was compared.`); return 0; }
  const gone = [], has = (path) => [folder, '.'].some((at) => existsSync(join(at, path))), known = new Set(files.flatMap((f) => [...componentsIn(f), basename(f.path, extname(f.path))]).map(plain));
  let title = '', header = '';
  text.split('\n').forEach((l, i, lines) => {
    if (/^#{1,6}\s/.test(l)) title = l;
    if (/^\s*\|/.test(l) && !/^\s*\|/.test(lines[i - 1] ?? '')) header = l;
    if (/<[a-z]|\b(?:planned|designed|removed|deleted|gone)\b/i.test(l)) return; // a form, or not built on purpose
    const missing = [];
    for (const m of l.matchAll(/\]\(([^)\s#?]+)|`([^`\s]+)`|(?<=\|\s*)([\w@./()[\]-]+\/[\w@./()[\]-]+)(?=\s*\|)/g)) {
      const path = (m[1] ?? m[2] ?? m[3]).replace(/:\d+(?:-\d+)?$/, '');
      if (/^\w+:|[*{}$]|^\/|^\.\w+$/.test(path) || !/\.(?:md|html?|css|scss|sass|less|m?[jt]sx?|vue|svelte|astro|swift|kts?|dart|xaml|axaml|qml|json|svg|png)$/i.test(path)) continue;
      if (!has(path)) missing.push(path);
    }
    const row = /^\s*\|\s*component\b/i.test(header) && /^\s*\|/.test(l) && l !== header && !/^[\s|:-]+$/.test(l) ? tidy(l.split('|')[1]).replace(/`/g, '') : null;
    const names = row ? [row] : /component/i.test(title) ? [...l.matchAll(/`<?([A-Z][a-z]\w+)\s*\/?>?`/g)].map((m) => m[1]) : [];
    const lost = names.filter((n) => !known.has(plain(n)) && !files.some((f) => new RegExp(`\\b${n.replace(/[^\w]/g, '.')}\\b`).test(f.code)));
    for (const n of names) if (lost.includes(n) || (row && missing.length)) gone.push(['component', n, missing.join(', ') && `${missing.join(', ')} is not there`, i + 1]);
    if (!row) for (const path of missing) gone.push(['file', path, '', i + 1]);
  });
  for (const t of color) if (!used.includes(t)) gone.push(['color', `${t.name} ${t.raw}`, 'no file uses it', null]);
  if (!gone.length) { console.log(`${posix(design)} is up to date with ${files.length} files: every file, component and color it names is there.`); return 0; }
  console.log(`${posix(design)} names ${gone.length} ${gone.length === 1 ? 'thing' : 'things'} the project no longer has (${files.length} files read):`);
  for (const [kind, name, why, line] of gone) console.log(`  ${kind.padEnd(9)} ${name}${why ? `   ${why}` : ''}${line ? `   ${posix(design)}:${line}` : ''}`);
  console.log('Say so in one line. Do not repair DESIGN.md during other work.');
  return 1;
}

function stop(message) { console.error(message); process.exit(2); }
const [command, ...rest] = process.argv.slice(2);
if (command === 'facts') process.exitCode = facts(rest);
else if (command === 'keep') process.exitCode = keep(rest);
else if (command === 'lost') process.exitCode = lost(rest);
else if (command === 'stale') process.exitCode = stale(rest);
else {
  const head = readText(new URL(import.meta.url)).split('\n').slice(1);
  console.log(head.slice(0, head.findIndex((l) => !l.startsWith('//'))).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exitCode = command === undefined || /^(?:-h|--help)$/.test(command) ? 0 : 2;
}
