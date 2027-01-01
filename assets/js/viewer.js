/* Live viewer. Address: #kind/app, #kind/app/view, and /design at the end for its DESIGN.md. */
(function () {
  'use strict';
  var apps = window.DEMO_APPS, docs = window.DESIGN_DOCS;
  var $ = function (id) { return document.getElementById(id); };
  var stage = $('stage'), views = $('views'), links = Array.prototype.slice.call(document.querySelectorAll('[data-app]'));
  var appsNav = $('apps'), appsBtn = document.querySelector('.apps-btn');
  var now = { app: null, view: null, show: 'live' }, frame = null, box = null, drawn = '', fullHeight = 0;

  links.forEach(function (a) { a.href = '#' + a.dataset.app; });
  document.querySelector('.view-tools').hidden = false;

  function read() {
    var p = decodeURIComponent(location.hash.slice(1)).split('/');
    var app = apps.find(function (a) { return a.id === p[0] + '/' + p[1]; }) || apps[0];
    var rest = p.slice(2);
    var show = rest[rest.length - 1] === 'design' ? 'design' : 'live';
    var view = app.views.find(function (v) { return v.id === rest[0]; }) || app.views[0];
    return { app: app, view: view, show: show };
  }
  function address(s) {
    return '#' + s.app.id + (s.app.views.length > 1 ? '/' + s.view.id : '') + (s.show === 'design' ? '/design' : '');
  }
  function go(part) { location.hash = address(Object.assign({}, now, part)); }

  // Draws the demo at its own size, then scales it to fit the stage
  function fit() {
    if (!frame || now.show !== 'live') return;
    var v = now.view, edge = { phone: 9, tablet: 12, tv: 6, flat: 9 }[v.frame] || 0;
    if (v.frame === 'flat') edge = 9;
    var narrow = stage.clientWidth < 700;
    var air = narrow ? 14 : 28;
    var W = stage.clientWidth - 2 * (air + edge), H = stage.clientHeight - 2 * (air + edge);
    var w = v.w, h = v.h, k;
    if (v.fluid && W < w) { w = W; if (!v.tall) h = H; }        // web and email: really that narrow
    if (v.tall) { k = Math.min(1, W / w); h = w === v.w && !fullHeight ? v.h : fullHeight || v.h * 1.9; }
    else k = Math.min(1, W / w, H / h);
    frame.style.width = w + 'px'; frame.style.height = h + 'px';
    frame.style.transform = k === 1 ? '' : 'scale(' + k + ')';
    box.style.width = Math.floor(w * k) + 'px'; box.style.height = Math.floor(h * k) + 'px';
    box.style.margin = v.tall ? '28px 0' : '';
    if (v.frame === 'phone' || v.frame === 'flat') box.style.borderRadius = Math.round(52 * k) + 'px';
    if (v.frame === 'tablet') box.style.borderRadius = Math.round(24 * k) + 'px';
    var size = Math.round(w) + (v.tall ? ' px wide' : ' × ' + Math.round(h));
    $('size').textContent = v.label + ', ' + size + (k < .995 ? ', shown at ' + Math.round(k * 100) + '%. ' : ', shown at full size. ') + now.app.hint;
  }
  function letterHeight() {          // a letter stands at its full height
    try { fullHeight = frame.contentDocument.documentElement.scrollHeight; } catch (e) { fullHeight = 0; }
  }
  function drawLive() {
    var key = now.app.id + '/' + now.view.id;
    if (drawn !== key) {
      drawn = key; fullHeight = 0;
      stage.textContent = '';
      stage.classList.toggle('is-tall', now.view.tall);
      if (now.view.tall) stage.tabIndex = 0; else stage.removeAttribute('tabindex');
      stage.scrollTop = 0;
      box = document.createElement('div');
      box.className = 'screen f-' + (now.view.frame === 'flat' ? 'phone' : now.view.frame);
      frame = document.createElement('iframe');
      frame.title = now.app.name + ', ' + now.view.label + ', live demo';
      if (now.view.tall) frame.addEventListener('load', function () { fit(); letterHeight(); fit(); });
      frame.src = now.app.id + '/' + now.view.id + '.html';
      box.appendChild(frame); stage.appendChild(box);
    }
    fit();
  }

  // A small Markdown reader. It only ever makes elements and text, never HTML from the file.
  function el(tag, text) { var e = document.createElement(tag); if (text !== undefined) inline(e, text); return e; }
  function inline(parent, text) {
    var re = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/g, last = 0, m;
    while ((m = re.exec(text))) {
      parent.append(text.slice(last, m.index));
      var t = m[0], e;
      if (t[0] === '`') { e = document.createElement('code'); e.textContent = t.slice(1, -1); }
      else if (t.slice(0, 2) === '**') { e = document.createElement('b'); inline(e, t.slice(2, -2)); }
      else if (t[0] === '*') { e = document.createElement('em'); inline(e, t.slice(1, -1)); }
      else {
        var l = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(t);
        if (/^https:\/\//.test(l[2])) { e = document.createElement('a'); e.href = l[2]; } else e = document.createElement('span');
        inline(e, l[1]);
      }
      parent.append(e); last = m.index + t.length;
    }
    parent.append(text.slice(last));
  }
  function cells(line) {
    return line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(function (c) { return c.trim().replace(/\\\|/g, '|'); });
  }
  function colors(yaml, out) {
    var block = /^colors:\n((?:[ #].*\n?|\n)*)/m.exec(yaml);
    if (!block) return;
    var list = document.createElement('ul'); list.className = 'swatches'; list.setAttribute('role', 'list');
    block[1].split('\n').forEach(function (line) {
      var m = /^\s+([\w-]+):\s*"?(#[0-9a-fA-F]{3,8})"?/.exec(line);
      if (!m) return;
      var li = document.createElement('li'), i = document.createElement('i'), b = document.createElement('b'), s = document.createElement('span');
      i.style.background = m[2]; b.textContent = m[1]; s.textContent = m[2].toLowerCase();
      li.append(i, b, s); list.append(li);
    });
    if (!list.children.length) return;
    out.append(el('h2', 'Colors in this file'), list);
  }
  function code(text) { var p = document.createElement('pre'); p.tabIndex = 0; p.textContent = text; return p; }
  function render(src, out) {
    out.textContent = '';
    src = src.replace(/\r/g, '');
    var head = /^---\n([\s\S]*?)\n---\n/.exec(src);
    if (head) {
      src = src.slice(head[0].length);
      colors(head[1] + '\n', out);
      var d = document.createElement('details'), s = document.createElement('summary');
      var mark = appsBtn.querySelector('svg').cloneNode(true);
      s.append(mark, 'All tokens and settings');
      d.append(s, code(head[1])); out.append(d);
    }
    var L = src.split('\n'), i = 0, m;
    var start = /^(#{1,6} |\||```|\s*[-*] |\s*\d+\. |> )/;
    while (i < L.length) {
      var line = L[i];
      if (!line.trim()) { i++; continue; }
      if ((m = /^(#{1,6}) (.*)/.exec(line))) { out.append(el(m[1].length < 3 ? 'h2' : 'h3', m[2])); i++; continue; }
      if (/^```/.test(line)) { var c = []; i++; while (i < L.length && !/^```/.test(L[i])) c.push(L[i++]); i++; out.append(code(c.join('\n'))); continue; }
      if (/^\|/.test(line) && /^\|?[\s:|-]+$/.test(L[i + 1] || '')) {
        var w = document.createElement('div'), t = document.createElement('table'), h = document.createElement('thead'), b = document.createElement('tbody'), r = document.createElement('tr');
        w.className = 'table'; w.tabIndex = 0; w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'Table');
        cells(line).forEach(function (x) { var th = el('th', x); th.scope = 'col'; r.append(th); });
        h.append(r); i += 2;
        while (i < L.length && /^\|/.test(L[i])) { r = document.createElement('tr'); cells(L[i++]).forEach(function (x) { r.append(el('td', x)); }); b.append(r); }
        t.append(h, b); w.append(t); out.append(w); continue;
      }
      if (/^\s*([-*]|\d+\.) /.test(line)) {
        var list = document.createElement(/^\s*\d/.test(line) ? 'ol' : 'ul');
        while (i < L.length && (m = /^\s*(?:[-*]|\d+\.) (.*)/.exec(L[i]))) {
          var item = m[1]; i++;
          while (i < L.length && /^\s{2,}\S/.test(L[i]) && !start.test(L[i])) item += ' ' + L[i++].trim();
          list.append(el('li', item));
        }
        out.append(list); continue;
      }
      if (/^> /.test(line)) { var q = []; while (i < L.length && /^> ?/.test(L[i])) q.push(L[i++].replace(/^> ?/, '')); var n = document.createElement('div'); n.className = 'note'; n.append(el('p', q.join(' '))); out.append(n); continue; }
      var para = [line]; i++;
      while (i < L.length && L[i].trim() && !start.test(L[i])) para.push(L[i++]);
      if (para.join('') !== 'Details: inline') out.append(el('p', para.join(' ')));
    }
  }

  function update() {
    var old = now.app;
    if (old && location.hash === '#main') return;            // the skip link is no demo
    now = read();
    var a = now.app, root = document.querySelector('.view');
    root.style.setProperty('--wall', a.wall); root.style.setProperty('--ink', a.ink); root.style.setProperty('--fit', a.fit);
    $('app-name').textContent = a.name; $('app-say').textContent = a.say; $('prompt').textContent = a.prompt;
    document.title = a.name + ' · Design Engine demos';
    links.forEach(function (x) { if (x.dataset.app === a.id) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    appsBtn.querySelector('[data-current]').textContent = 'Demo: ' + a.name;
    var many = a.views.length > 1;
    if (old !== a) {
      views.textContent = '';
      if (many) a.views.forEach(function (v) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = v.label; b.dataset.view = v.id;
        views.append(b);
      });
    }
    views.hidden = !many || now.show === 'design';
    Array.prototype.forEach.call(views.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.view === now.view.id)); });
    document.querySelectorAll('[data-show]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.show === now.show)); });
    $('own').href = a.id + '/' + now.view.id + '.html';
    $('spec-file').href = a.id + '/DESIGN.md';
    $('live').hidden = now.show !== 'live'; $('design').hidden = now.show !== 'design';
    window.currentSpec = docs[a.id];
    if (now.show === 'design') render(docs[a.id], $('md')); else drawLive();
    if (old && old !== a) window.scrollTo(0, 0);
  }

  views.addEventListener('click', function (e) { var b = e.target.closest('[data-view]'); if (b) go({ view: now.app.views.find(function (v) { return v.id === b.dataset.view; }) }); });
  document.querySelectorAll('[data-show]').forEach(function (b) { b.addEventListener('click', function () { go({ show: b.dataset.show }); }); });
  function setApps(open) { appsBtn.setAttribute('aria-expanded', String(open)); appsNav.classList.toggle('is-open', open); }
  appsBtn.addEventListener('click', function () { setApps(appsBtn.getAttribute('aria-expanded') !== 'true'); });
  appsNav.addEventListener('click', function (e) { if (e.target.closest('a') && appsNav.classList.contains('is-open')) { setApps(false); appsBtn.focus(); } });
  appsNav.addEventListener('keydown', function (e) { if (e.key === 'Escape' && appsNav.classList.contains('is-open')) { setApps(false); appsBtn.focus(); } });
  window.addEventListener('hashchange', update);
  window.addEventListener('resize', function () { if (now.view && now.view.tall && frame) letterHeight(); fit(); });
  update();
})();
