// Design Engine site: plain JS, no build step. Every feature works as a
// progressive layer; the pages read fine with scripts off.
(function () {
  'use strict';

  // Shared header controls on the home page and every docs page.
  var siteNav = document.querySelector('#site-nav ul');
  if (siteNav) {
    var github = siteNav.querySelector('a[href="https://github.com/jonaskahn/design-engine"]');
    if (github) {
      github.setAttribute('aria-label', 'GitHub');
      github.title = 'GitHub';
      github.classList.add('icon-btn', 'github-link');
      document.getElementById('site-nav').after(github);
      github.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.62 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/></svg>';
    }
  }

  // ---------- mobile menu ----------
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus();
      }
    });
  }

  // ---------- copy buttons ----------
  document.querySelectorAll('.codebox').forEach(function (box) {
    var pre = box.querySelector('pre');
    if (!pre || !navigator.clipboard) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy command');
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(pre.innerText.replace(/\n$/, '')).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
      }, function () {
        btn.textContent = 'Press Ctrl+C';
      });
    });
    box.appendChild(btn);
  });

  // ---------- tabs (WAI-ARIA tabs pattern, manual activation by click, arrows move) ----------
  document.querySelectorAll('.tabs').forEach(function (group) {
    var list = group.querySelector('[role="tablist"]');
    if (!list) return;
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t, false); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') n = tabs[0];
        else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    var first = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    if (first) select(first, false);
  });

  // ---------- demo coverflow ----------
  // Without this script the demos are a plain horizontal scroller.
  var cf = document.querySelector('.cf');
  if (cf) (function () {
    var stage = cf.querySelector('.cf-stage');
    var all = Array.prototype.slice.call(stage.querySelectorAll('.cf-item'));
    var prev = cf.querySelector('.cf-prev'), next = cf.querySelector('.cf-next');
    var title = cf.querySelector('.cf-status .t'), detail = cf.querySelector('.cf-status .d');
    var filters = Array.prototype.slice.call(cf.querySelectorAll('[data-filter]'));
    var shown = all.slice(), active = 0, VISIBLE = 4;

    function ratio(item) {
      var img = item.querySelector('img');
      return (+img.getAttribute('width') || 16) / (+img.getAttribute('height') || 10);
    }

    function layout() {
      var h = stage.clientHeight - 24, sw = stage.clientWidth;
      if (h <= 0 || !sw) return;
      // Covers keep the stage height, but no cover is wider than 62% of the
      // stage, so neighbours stay in view on narrow screens.
      var maxW = sw * 0.62;
      var gap = Math.min(h * 0.14, sw * 0.05), step = Math.min(h * 0.2, sw * 0.06), angle = 48;
      function size(item) {
        var r = ratio(item);
        var w = Math.round(Math.min(h * r, maxW));
        return { w: w, h: Math.round(w / r) };
      }
      var cw = size(shown[active]).w;
      all.forEach(function (item) { item.hidden = shown.indexOf(item) === -1; });
      shown.forEach(function (item, i) {
        var d = i - active, ad = Math.abs(d), s = size(item), w = s.w;
        var card = item.querySelector('.cf-card');
        item.style.width = w + 'px';
        item.style.height = s.h + 'px';
        item.style.top = Math.round((h - s.h) / 2) + 'px';
        var t;
        if (d === 0) {
          item.style.transformOrigin = '50% 50%';
          t = 'translateX(' + Math.round(-w / 2) + 'px) translateZ(0) rotateY(0deg)';
        } else {
          var off = Math.round(cw / 2 + gap + (ad - 1) * step);
          var z = -80 - (ad - 1) * 40;
          if (d > 0) {
            item.style.transformOrigin = '0% 50%';
            t = 'translateX(' + off + 'px) translateZ(' + z + 'px) rotateY(-' + angle + 'deg)';
          } else {
            item.style.transformOrigin = '100% 50%';
            t = 'translateX(' + (-off - w) + 'px) translateZ(' + z + 'px) rotateY(' + angle + 'deg)';
          }
        }
        item.style.transform = t;
        item.style.zIndex = String(100 - ad);
        item.classList.toggle('on', d === 0);
        item.classList.toggle('far', ad > VISIBLE);
        item.setAttribute('aria-hidden', String(d !== 0));
        card.tabIndex = d === 0 ? 0 : -1;
        if (d === 0) card.setAttribute('aria-label', 'Open larger: ' + item.querySelector('img').alt);
        else card.removeAttribute('aria-label');
      });
      var cur = shown[active];
      title.textContent = cur.dataset.name + ' · ' + cur.dataset.platform;
      detail.textContent = cur.dataset.desc + ' · ' + (active + 1) + ' of ' + shown.length;
      prev.disabled = active === 0;
      next.disabled = active === shown.length - 1;
    }

    function go(i) {
      active = Math.max(0, Math.min(shown.length - 1, i));
      layout();
    }

    filters.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.dataset.filter;
        filters.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        shown = all.filter(function (it) { return f === 'all' || it.dataset.kind === f; });
        go(Math.floor((shown.length - 1) / 2));
      });
    });
    prev.addEventListener('click', function () { go(active - 1); });
    next.addEventListener('click', function () { go(active + 1); });

    cf.addEventListener('keydown', function (e) {
      if (e.target.closest('.segmented')) return;
      var n = null;
      if (e.key === 'ArrowRight') n = active + 1;
      else if (e.key === 'ArrowLeft') n = active - 1;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = shown.length - 1;
      if (n === null) return;
      e.preventDefault();
      go(n);
      var card = shown[active].querySelector('.cf-card');
      if (document.activeElement && document.activeElement.classList.contains('cf-card')) card.focus({ preventScroll: true });
    });

    // A side cover comes to the front; only the front one opens the lightbox.
    var dragged = false;
    stage.addEventListener('click', function (e) {
      var item = e.target.closest('.cf-item');
      if (!item) return;
      if (dragged || !item.classList.contains('on')) {
        e.preventDefault();
        e.stopPropagation();
        if (!dragged) go(shown.indexOf(item));
      }
      dragged = false;
    }, true);

    // swipe and drag
    var x0 = null;
    stage.addEventListener('pointerdown', function (e) { x0 = e.clientX; dragged = false; });
    stage.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 30) {
        dragged = true;
        go(active - Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / 140)));
      }
    });
    stage.addEventListener('pointercancel', function () { x0 = null; });

    // sideways trackpad scroll
    var acc = 0, lock = 0;
    stage.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      var now = Date.now();
      if (now < lock) return;
      acc += e.deltaX;
      if (Math.abs(acc) > 40) { go(active + Math.sign(acc)); acc = 0; lock = now + 260; }
    }, { passive: false });

    all.forEach(function (it) {
      it.querySelector('.cf-card').draggable = false;
      it.querySelector('img').draggable = false;
    });
    cf.classList.add('cf-on');
    active = Math.floor((shown.length - 1) / 2);
    layout();
    var raf = 0;
    window.addEventListener('resize', function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(layout);
    });
  })();

  // ---------- screenshot lightbox ----------
  var shots = document.querySelectorAll('.shot');
  if (shots.length && typeof HTMLDialogElement === 'function') {
    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Screenshot');
    dlg.innerHTML =
      '<img alt="">' +
      '<div class="lb-bar"><span class="lb-cap"></span>' +
      '<span><a class="lb-full" target="_blank" rel="noopener">Full size on GitHub</a></span>' +
      '<button type="button" class="icon-btn lb-close" aria-label="Close">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
      '</button></div>';
    document.body.appendChild(dlg);
    var img = dlg.querySelector('img'), cap = dlg.querySelector('.lb-cap'), full = dlg.querySelector('.lb-full');
    dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    shots.forEach(function (s) {
      s.addEventListener('click', function (e) {
        e.preventDefault();
        var inner = s.querySelector('img');
        img.src = inner.currentSrc || inner.src;
        img.alt = inner.alt;
        cap.textContent = inner.alt;
        full.href = s.getAttribute('href') || s.dataset.full || '#';
        dlg.showModal();
      });
    });
  }

  // ---------- docs: on-page contents + current section ----------
  var toc = document.querySelector('.toc ul');
  var doc = document.querySelector('.doc');
  if (toc && doc) {
    var heads = Array.prototype.slice.call(doc.querySelectorAll('h2[id], h3[id]'));
    var links = heads.map(function (h) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      if (h.tagName === 'H3') a.className = 'sub';
      li.appendChild(a);
      toc.appendChild(li);
      return a;
    });
    if (!heads.length) document.querySelector('.toc').hidden = true;
    if ('IntersectionObserver' in window && heads.length) {
      var visible = new Map();
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { visible.set(en.target, en.isIntersecting); });
        var idx = -1;
        heads.forEach(function (h, i) { if (visible.get(h)) { if (idx === -1) idx = i; } });
        if (idx === -1) return;
        links.forEach(function (a, i) { a.classList.toggle('active', i === idx); });
      }, { rootMargin: '-80px 0px -60% 0px' });
      heads.forEach(function (h) { io.observe(h); });
    }
  }
})();
