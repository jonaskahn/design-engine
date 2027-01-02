#!/usr/bin/env node
// Reads a project before and after a change. It writes nothing in the project.
//
//   node project.mjs facts [folder ...]          what the project already has: components, tokens, icons, screens
//   node project.mjs keep <list.json> <path ...>  before a change: writes down every link, field, action and name
//   node project.mjs lost <list.json> [path ...]  after it: what of that list is gone (default: the same paths)
//   node project.mjs reach <.class|Name|--token> [folder ...]  who else changes when this one changes, up to the screens
//   node project.mjs edges <folder or file ...>  the awkward ends of real data: longest, empty, none, most; no values
//   node project.mjs agree [DESIGN.md] [folder ...]  where DESIGN.md and the code say different things, both ways
//
// Put <list.json> in a temp folder. `lost` exits 1 when something is gone, 0 when all is there; a wrong call or a
// path with no file it reads exits 2. `agree` exits 1 when it lists something. Gone is not wrong: a rename shows as one gone and one new. Read both lists.
// It reads names in the code, not behavior: menus built at run time and handlers bound from another file are not seen.
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, extname, join, relative, sep } from 'node:path';
import { walk, readText, codeOf, tagsIn, closing, iconSetsIn, rgbOf, sameColor, classesOf, VOTE, TEST_FILE, readTokens, usesToken } from './slop-scan.mjs';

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

const KITS = [['shadcn/ui', /^@radix-ui\/|^radix-ui$|^@base-ui/], ['MUI', /^@mui\/material$/], ['Chakra UI', /^@chakra-ui\//], ['Mantine', /^@mantine\/core$/], ['Ant Design', /^antd$/], ['Fluent UI', /^@fluentui\//], ['Carbon', /^@carbon\/react$/], ['React Aria', /^react-aria-components$/], ['Headless UI', /^@headlessui\//], ['Vuetify', /^vuetify$/], ['PrimeVue', /^primevue$/], ['Element Plus', /^element-plus$/], ['Nuxt UI', /^@nuxt\/ui$/], ['Angular Material', /^@angular\/material$/], ['Ionic', /^@ionic\//], ['Bootstrap', /^bootstrap$/], ['DaisyUI', /^daisyui$/], ['Reka UI', /^(?:reka-ui|radix-vue)$/], ['Bits UI', /^bits-ui$/], ['Kobalte', /^@kobalte\/core$/], ['Ark UI', /^@ark-ui\//], ['Polaris', /^@shopify\/polaris$/]];
const STACK = [['Next.js', /^next$/], ['Nuxt', /^nuxt$/], ['SvelteKit', /^@sveltejs\/kit$/], ['React Native', /^react-native$/], ['Expo', /^expo$/], ['React', /^react$/], ['Vue', /^vue$/], ['Svelte', /^svelte$/], ['Angular', /^@angular\/core$/], ['Astro', /^astro$/], ['Solid', /^solid-js$/], ['Preact', /^preact$/], ['Lit', /^lit$/], ['Tailwind', /^tailwindcss$/], ['Electron', /^electron$/], ['Tauri', /^@tauri-apps\/api$/], ['Capacitor', /^@capacitor\/core$/]];

// where the project shows its parts one by one, and what moves them
const STORIES = [['Storybook', /^storybook$|^@storybook\/(?:react|vue3|svelte|angular|web-components|react-native)(?:-|$)/], ['Histoire', /^histoire$/], ['Ladle', /^@ladle\/react$/]];
const MOVES = [['Motion', /^(?:motion|motion-v|framer-motion)$/], ['GSAP', /^gsap$/], ['React Spring', /^@react-spring\//], ['AutoAnimate', /^@formkit\/auto-animate$/], ['Reanimated', /^react-native-reanimated$/], ['React Transition Group', /^react-transition-group$/], ['VueUse Motion', /^@vueuse\/motion$/], ['Angular animations', /^@angular\/animations$/]];

function stackOf(folders, wanted = [...STACK, ...KITS]) {
  const names = new Map(), at = (dir) => { try { return readdirSync(dir); } catch { return []; } };
  for (const dir of [...folders, ...folders.flatMap((d) => ['apps', 'packages'].flatMap((g) => at(join(d, g)).map((n) => join(d, g, n))))]) {
    const list = at(dir);
    if (list.includes('package.json')) {
      let pack = {};
      try { pack = JSON.parse(readText(join(dir, 'package.json'))); } catch { /* not valid: go on without it */ }
      const deps = Object.entries({ ...pack.dependencies, ...pack.devDependencies });
      for (const [name, re] of wanted) { const hit = deps.find(([d]) => re.test(d)); if (hit && (name !== 'shadcn/ui' || list.includes('components.json'))) names.set(name, /^[~^]?\d/.test(hit[1]) ? ` ${hit[1].replace(/^[~^]/, '')}` : ''); }
    }
    if (wanted.includes(STACK[0])) for (const [name, re] of [['Flutter', /^pubspec\.yaml$/], ['Xcode project', /\.xcodeproj$/], ['Swift package', /^Package\.swift$/], ['Gradle', /^build\.gradle(\.kts)?$/], ['.NET project', /\.csproj$/]]) if (list.some((n) => re.test(n))) names.set(name, '');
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
  const folders = paths.length ? paths : ['.'], all = sources(folders);
  if (!all.length) stop(`Nothing was read: no source file at ${folders.join(', ')}`);
  // the page that shows every part uses every part: it says nothing about what the product uses
  const shows = all.filter((f) => /(?:^|\/)component-page(?:\/|\.)/.test(f.name)), files = all.filter((f) => !shows.includes(f));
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
  const tools = stackOf(folders, STORIES), moves = stackOf(folders, MOVES);
  if (tools.length) console.log(`Stories: ${tools.join(' · ')}`);
  if (shows.length) console.log(`Component page: ${short(dirname(shows.find((f) => /\/component-page\//.test(f.name))?.name ?? shows[0].name))}, not counted below`);
  if (moves.length) console.log(`Motion libraries: ${moves.join(' · ')}`);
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

// ---------- reach ----------

// Follows one name from the place that sets it to the screens that show it: token -> rules that read it -> classes ->
// components -> the components and screens that use those.
function reach([name, ...paths]) {
  if (!name || !/^(?:\.[\w-]+|--[\w-]+|[A-Z]\w*)$/.test(name)) stop('usage: node project.mjs reach <.class | Component | --token> [folder ...]');
  const folders = paths.length ? paths : ['.'], files = sources(folders).filter((f) => !TEST_FILE.test(f.name));
  if (!files.length) stop(`Nothing was read: no source file at ${folders.join(', ')}`);
  const safe = (n) => n.replace(/[$\\.*+?^{}()|[\]]/g, '\\$&'), at = (f, i) => `${f.name}:${lineOf(f.code, i)}`;
  const set = [], uses = new Map(), use = (f, n = 1) => uses.set(f, (uses.get(f) ?? 0) + n);
  const classes = new Set(), tokens = new Set(), parts = new Set();
  if (name[0] === '.') classes.add(name.slice(1)); else if (name[0] === '-') tokens.add(name); else parts.add(name);
  // a token may be read by another token, and both by rules: the classes in their selectors carry it on
  for (let grown = tokens.size > 0; grown;) {
    grown = false;
    for (const f of files) if (STYLE.has(f.ext)) for (const m of f.code.matchAll(/([^{};]*)\{([^{}]*)\}/g)) for (const d of m[2].matchAll(/([\w-]+)\s*:\s*([^;]+)/g)) {
      if (![...d[2].matchAll(/var\(\s*(--[\w-]+)/g)].some((v) => tokens.has(v[1]))) continue;
      if (d[1].startsWith('--')) { if (!tokens.has(d[1])) { tokens.add(d[1]); grown = true; } } else for (const c of m[1].matchAll(/\.([A-Za-z_][\w-]*)/g)) classes.add(c[1]);
    }
  }
  for (const f of files) {
    if (STYLE.has(f.ext)) {
      if (name[0] === '-') for (const m of f.code.matchAll(new RegExp(`(?<![\\w-])${safe(name)}\\s*:`, 'g'))) set.push(at(f, m.index));
      if (name[0] === '.') for (const m of f.code.matchAll(new RegExp(`${safe(name)}(?![\\w-])(?=[^{};]*\\{)`, 'g'))) set.push(at(f, m.index));
    }
    if (tokens.size) for (const t of tokens) use(f, [...f.code.matchAll(new RegExp(`var\\(\\s*${safe(t)}(?![\\w-])|\\((?:--color-)?${safe(t)}\\)`, 'g'))].length);
    if (classes.size && MARKUP.has(f.ext)) for (const t of tagsIn(f.code)) {
      if (t.close) continue;
      const own = attributes(t.attrs).filter((a) => /^:?class(?:Name)?$/.test(a.name)).map((a) => a.value).join(' ');
      if (own.split(/[^\w-]+/).some((c) => classes.has(c))) use(f);
    }
    for (const p of parts) if (componentsIn(f).includes(p)) set.push(f.name);
  }
  const has = new Map(files.map((f) => [f, new Set(componentsIn(f))]));
  const usersOf = (part) => files.map((f) => [f, (MARKUP.has(f.ext) ? tagsIn(f.code).filter((t) => !t.close && t.tag.split(/[.:]/).pop() === part).length : 0) + (CLOSURE.has(f.ext) && !has.get(f).has(part) ? [...f.code.matchAll(new RegExp(`(?<![\\w.])${part}\\s*[({]`, 'g'))].length : 0)]).filter(([, n]) => n);
  const isScreen = (f) => SCREEN.test(f.name) || SHELL.test(f.name) || /\.html?$/.test(f.name);
  for (const p of parts) for (const [f, n] of usersOf(p)) use(f, n);
  for (const [f, n] of uses) if (!n) uses.delete(f);
  const screens = new Set(), through = new Set(), queue = [...uses.keys()].filter((f) => !['.css', '.scss', '.sass', '.less'].includes(f.ext)), seen = new Set(queue);
  while (queue.length) {
    const f = queue.shift();
    if (isScreen(f)) { screens.add(f.name); continue; }
    for (const part of has.get(f)) { if (part !== name) through.add(part); for (const [g] of usersOf(part)) if (!seen.has(g)) { seen.add(g); queue.push(g); } }
  }
  const list = (l, n = 12) => `${l.slice(0, n).map(short).join(' · ')}${l.length > n ? ` · and ${l.length - n} more` : ''}`;
  const total = [...uses.values()].reduce((n, x) => n + x, 0);
  console.log(`${name}${set.length ? ` · set in ${list([...new Set(set)], 6)}` : ' · not set in these files'}`);
  if (!total) { console.log(`Nothing here uses it (${files.length} files read). A name built at run time is not seen: search for a part of it before you delete it.`); return 0; }
  console.log(`Used ${total} ${total === 1 ? 'time' : 'times'} in ${uses.size} ${uses.size === 1 ? 'file' : 'files'}: ${most(new Map([...uses].map(([f, n]) => [f.name, n])), 12).map(([f, n]) => `${short(f)} ×${n}`).join(' · ')}`);
  console.log(screens.size ? `Reaches ${screens.size} ${screens.size === 1 ? 'screen' : 'screens'}: ${list([...screens].sort())}${through.size ? `   (through ${list([...through].sort(), 6)})` : ''}` : 'Reaches no file that looks like a screen: look for the entry by hand.');
  return 0;
}

// ---------- edges ----------

const LOCALE = /(?:^|[\/._-])([a-z]{2}(?:[-_][A-Za-z]{2,4})?)(?=[\/._-])/g, NO_DATA = /^(?:package(?:-lock)?|tsconfig.*|jsconfig|components|composer|manifest|vercel|firebase|turbo|nx|lerna|\.?eslintrc|.*\.config|.*\.schema|.*\.tokens)\.json$/;
function dataFiles(p, out = []) {
  const st = statSync(p, { throwIfNoEntry: false });
  if (st?.isDirectory()) { for (const n of readdirSync(p).sort()) if (!/^(?:node_modules|dist|build|out|coverage|vendor)$|^\./.test(n)) dataFiles(join(p, n), out); }
  else if (st?.isFile() && /\.(?:json|csv|tsv|arb)$/i.test(p) && !NO_DATA.test(basename(p)) && st.size <= 5 << 20) out.push(p);
  return out;
}
function rowsOf(text, split) { // quoted cells may hold the separator and line ends
  const rows = [[]];
  let cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"') { if (text[i + 1] === '"') { cell += c; i++; } else quoted = false; } else cell += c; }
    else if (c === '"' && !cell) quoted = true;
    else if (c === split) { rows.at(-1).push(cell); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell.replace(/\r$/, '')); cell = ''; rows.push([]); }
    else cell += c;
  }
  if (cell || rows.at(-1).length) rows.at(-1).push(cell);
  const [head, ...rest] = rows.filter((r) => r.some(Boolean));
  return (rest ?? []).map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), /^-?\d+(?:\.\d+)?$/.test(r[i] ?? '') && !/^-?0\d/.test(r[i]) ? +r[i] : r[i] ?? ''])));
}
const size = (s) => [...s].length;
// what a list of records does to a screen; lengths and places only, because the values may be about real people
function fieldsOf(rows) {
  const names = [...new Set(rows.flatMap(Object.keys))], out = [];
  for (const n of names) {
    const all = rows.map((r) => r[n]), empty = all.filter((v) => v === null || v === undefined || v === '').length, say = [];
    const texts = all.map((v, i) => [v, i + 1]).filter(([v]) => typeof v === 'string' && v), nums = all.filter((v) => typeof v === 'number'), lists = all.filter(Array.isArray);
    if (texts.length && !texts.every(([v]) => /^\d{4}-\d\d-\d\d/.test(v))) {
      const [long, row] = texts.reduce((a, b) => (size(b[0]) > size(a[0]) ? b : a)), word = Math.max(...texts.map(([v]) => Math.max(...v.split(/\s+/).map(size)))), other = texts.filter(([v]) => /[^\p{Script=Latin}\p{N}\p{P}\p{S}\p{Z}\p{M}\p{C}]/u.test(v)).length;
      const least = Math.min(...texts.map(([v]) => size(v)));
      say.push(least === size(long) ? `text of ${least} characters` : `text of ${least} to ${size(long)} characters, the longest in row ${row}`);
      if (word >= 20) say.push(`a word of ${word}`);
      if (texts.some(([v]) => v.includes('\n'))) say.push('line breaks');
      if (other) say.push(`another script in ${other}`);
    }
    if (nums.length) {
      const whole = Math.max(...nums.map((v) => String(Math.trunc(Math.abs(v))).length)), after = Math.max(...nums.map((v) => (String(v).split('.')[1] ?? '').length));
      say.push(`number, up to ${whole} ${whole === 1 ? 'digit' : 'digits'}${after ? ` and ${after} after the point` : ''}`);
      for (const [word, k] of [['zero', nums.filter((v) => v === 0).length], ['below zero', nums.filter((v) => v < 0).length]]) if (k) say.push(`${word} in ${k}`);
    }
    if (lists.length) say.push(`list of ${Math.min(...lists.map((l) => l.length))} to ${Math.max(...lists.map((l) => l.length))}`);
    if (empty) say.push(`empty in ${empty} of ${rows.length}`);
    if (say.length) out.push([n, say.join(' · ')]);
  }
  return out;
}
const isRow = (v) => v && typeof v === 'object' && !Array.isArray(v);
function lists(v, path, out, deep = 0) {
  if (Array.isArray(v)) { if (v.length && v.every(isRow)) out.push([path || 'the list', v]); else if (!v.length) out.push([path || 'the list', v]); }
  else if (isRow(v) && deep < 4) for (const [k, x] of Object.entries(v)) lists(x, path ? `${path}.${k}` : k, out, deep + 1);
  return out;
}
const leaves = (v, path = '', out = new Map()) => { for (const [k, x] of Object.entries(v)) { const p = path ? `${path}.${k}` : k; if (typeof x === 'string') { if (!/^@/.test(k)) out.set(p, x); } else if (isRow(x) && !/^@/.test(k)) leaves(x, p, out); } return out; };
function edges(paths) {
  if (!paths.length) stop('usage: node project.mjs edges <folder or file ...>');
  const files = paths.flatMap((p) => dataFiles(p)), said = [], tongues = new Map();
  for (const path of files) {
    let raw = readFileSync(path, 'utf8').replace(/^\uFEFF/, ''), found = [];
    if (/\.[ct]sv$/i.test(path)) { const line = raw.split('\n', 1)[0]; found = [['', rowsOf(raw, /\.tsv$/i.test(path) ? '\t' : line.split(';').length > line.split(',').length ? ';' : ',')]]; }
    else {
      let data; try { data = JSON.parse(raw); } catch { said.push(`${posix(path)}\n  not read: it is not valid JSON`); continue; }
      const code = [...posix(path).matchAll(LOCALE)].at(-1), words = isRow(data) ? leaves(data) : new Map();
      found = lists(data, '', []);
      if (code && !found.length && words.size >= 2) { const group = posix(path).slice(0, code.index) + '*' + posix(path).slice(code.index + code[0].length); if (!tongues.has(group)) tongues.set(group, new Map()); tongues.get(group).set(code[1], words); continue; }
    }
    for (const [where, rows] of found) { const f = fieldsOf(rows); said.push(`${posix(path)}${where ? ` → ${where}` : ''}: ${rows.length} ${rows.length === 1 ? 'row' : 'rows'}${f.map(([n, v]) => `\n  ${n.padEnd(16)} ${v}`).join('')}`); }
  }
  for (const [group, by] of tongues) {
    if (by.size < 2) continue;
    const base = [...by.keys()].find((l) => /^en/i.test(l)) ?? [...by.keys()][0], home = by.get(base), rest = [];
    for (const [lang, words] of by) {
      if (lang === base) continue;
      const grown = [...home].filter(([k, v]) => size(v) >= 4 && words.get(k)).map(([k, v]) => [k, size(v), size(words.get(k))]).sort((a, b) => b[2] / b[1] - a[2] / a[1])[0], gone = [...home.keys()].filter((k) => !words.get(k)).length;
      rest.push(`\n  ${lang.padEnd(16)} ${grown ? `${grown[0]} grows most: ${grown[1]} to ${grown[2]} characters` : 'nothing to compare'}${gone ? ` · ${gone} of ${home.size} missing` : ''}`);
    }
    said.push(`${group}, against ${base}: ${home.size} texts${rest.join('')}`);
  }
  if (!said.length) stop(`No JSON, CSV or translation file with records at ${paths.join(', ')}`);
  console.log(`Edges of the data · ${files.length} ${files.length === 1 ? 'file' : 'files'} read · lengths and places only, no value is printed\n${said.join('\n')}`);
  return 0;
}

// ---------- agree ----------

// Two sources, neither right by itself. One way: files, components and colors that DESIGN.md names and the project no
// longer has. The other: colors and components the code uses again and again, which DESIGN.md does not name. A name that
// went and a value that came are often one change: such a pair is told once, as moved.
function agree(args) {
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
  for (const t of color) if (!used.includes(t)) gone.push(['color', `${t.name} ${t.raw}`, 'no file uses it', null, t]);
  const strays = new Map();
  for (const f of files) if (!/\.(?:json|xml|svg)$/.test(f.ext)) for (const m of f.code.matchAll(COLOR)) {
    const v = /var\(/.test(m[0]) ? null : rgbOf(m[0]);
    if (!v || color.some((t) => sameColor(t.value, v)) || (Math.max(...v) - Math.min(...v) < 3 && (v[0] < 3 || v[0] > 252))) continue; // plain black and white are no decision
    const s = strays.get(String(v)) ?? { raw: m[0].toLowerCase(), v, n: 0, files: new Set() };
    s.n++; s.files.add(f.name); strays.set(String(v), s);
  }
  const far = (a, b) => a.reduce((n, x, k) => n + [2, 4, 3][k] * (x - b[k]) ** 2, 0);
  const extra = [...strays.values()].filter((s) => s.n >= VOTE.uses && s.files.size >= VOTE.files).sort((a, b) => b.n - a.n).slice(0, 8).map((s) => {
    const near = [...color].sort((a, b) => far(a.value, s.v) - far(b.value, s.v))[0];
    return ['color', s.raw, `×${s.n} in ${s.files.size} files${near && far(near.value, s.v) < 6000 ? `, close to ${near.name} ${near.raw}` : ''}`];
  });
  if (/^\s*\|\s*component\b/im.test(text)) {
    const own = new Map(files.flatMap((f) => componentsIn(f).filter(() => !SCREEN.test(f.name) && !SHELL.test(f.name)).map((n) => [n, new Set()]))), times = new Map();
    for (const f of files) if (MARKUP.has(f.ext)) for (const t of tagsIn(f.code)) { const n = t.tag.split(/[.:]/).pop(); if (!t.close && own.has(n)) { own.get(n).add(f.name); count(times, n); } }
    const named = plain(text);
    for (const [n, c] of most(times, 30)) if (c >= VOTE.uses && own.get(n).size >= VOTE.files && !named.includes(plain(n))) extra.push(['component', n, `×${c} in ${own.get(n).size} files`]);
  }
  const moved = [];
  for (const g of [...gone]) {
    const [kind, name, why, line, token] = g;
    const paths = kind === 'file' ? [name] : why.replace(/ is not there$/, '').split(', ').filter((x) => /[/.]/.test(x));
    const now = token ? [...strays.values()].filter((s) => s.n > 1 && far(token.value, s.v) < 6000).sort((a, b) => far(token.value, a.v) - far(token.value, b.v)).slice(0, 1).map((s) => `${s.raw} ×${s.n}`)
      : paths.flatMap((x) => files.filter((f) => basename(f.path) === basename(x)).map((f) => posix(f.name)));
    if (now.length !== 1) continue; // none, or several that could be meant
    moved.push([kind, name, now[0], line]); gone.splice(gone.indexOf(g), 1);
    const twin = token ? extra.findIndex((e) => now[0].startsWith(`${e[1]} `)) : -1;
    if (twin >= 0) extra.splice(twin, 1);
  }
  if (!gone.length && !extra.length && !moved.length) { console.log(`${posix(design)} and ${files.length} files agree: what it names is there, and what the code repeats is in it.`); return 0; }
  if (moved.length) console.log(`Looks moved, ${posix(design)} still has the old one (${moved.length}):`);
  for (const [kind, name, now, line] of moved) console.log(`  ${kind.padEnd(9)} ${name} → ${now}${line ? `   ${posix(design)}:${line}` : ''}`);
  if (gone.length) console.log(`${posix(design)} names, the project no longer has (${gone.length}):`);
  for (const [kind, name, why, line] of gone) console.log(`  ${kind.padEnd(9)} ${name}${why ? `   ${why}` : ''}${line ? `   ${posix(design)}:${line}` : ''}`);
  if (extra.length) console.log(`The code repeats, ${posix(design)} does not name (${extra.length}):`);
  for (const [kind, name, why] of extra) console.log(`  ${kind.padEnd(9)} ${name}   ${why}`);
  console.log('Which side is right is the user\'s to say: one line now, one question when this work touches it. Never repaired during other work.');
  return 1;
}

function stop(message) { console.error(message); process.exit(2); }
const [command, ...rest] = process.argv.slice(2);
if (command === 'facts') process.exitCode = facts(rest);
else if (command === 'keep') process.exitCode = keep(rest);
else if (command === 'lost') process.exitCode = lost(rest);
else if (command === 'reach') process.exitCode = reach(rest);
else if (command === 'edges') process.exitCode = edges(rest);
else if (command === 'agree') process.exitCode = agree(rest);
else {
  const head = readText(new URL(import.meta.url)).split('\n').slice(1);
  console.log(head.slice(0, head.findIndex((l) => !l.startsWith('//'))).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exitCode = command === undefined || /^(?:-h|--help)$/.test(command) ? 0 : 2;
}
