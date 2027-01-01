/* Menu, copy buttons, line-up, install tabs, current kind and docs section. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Menu on narrow screens
  var menu = $('.menu-btn'), nav = $('#site-nav');
  if (menu && nav) {
    var setMenu = function (open) { menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); };
    menu.addEventListener('click', function () { setMenu(menu.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menu.focus(); }
    });
  }

  // Copy buttons. data-copy names an element; empty means the code beside the button.
  var live = document.createElement('p');
  live.className = 'vh'; live.setAttribute('role', 'status');
  document.body.appendChild(live);
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (done, fail) {
      var t = document.createElement('textarea');
      t.value = text; t.className = 'vh'; t.setAttribute('aria-hidden', 'true');
      document.body.appendChild(t); t.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      t.remove();
      if (ok) done(); else fail(new Error('copy'));
    });
  }
  all('[data-copy]').forEach(function (b) {
    var label = $('[data-label]', b), rest = label.textContent, timer;
    b.hidden = false;
    b.addEventListener('click', function () {
      var from = b.dataset.copy, text;
      if (from === 'spec') text = window.currentSpec || '';
      else text = (from ? $(from) : $('pre', b.parentNode)).textContent;
      copyText(text.trim()).then(function () {
        b.classList.add('is-done'); label.textContent = 'Copied'; live.textContent = 'Copied';
      }, function () {
        label.textContent = 'Select the text'; live.textContent = 'Copying is blocked here. Select the text and copy it yourself.';
      }).then(function () {
        clearTimeout(timer);
        timer = setTimeout(function () { b.classList.remove('is-done'); label.textContent = rest; live.textContent = ''; }, 2000);
      });
    });
  });

  // Line-up: buttons scroll by most of its width
  var strip = $('.lineup ul');
  if (strip) {
    var slides = all('[data-slide]');
    var ends = function () {
      var max = strip.scrollWidth - strip.clientWidth - 2;
      slides[0].disabled = strip.scrollLeft <= 2;
      slides[1].disabled = strip.scrollLeft >= max;
    };
    slides.forEach(function (b) {
      b.hidden = false;
      b.addEventListener('click', function () {
        var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        strip.scrollBy({ left: Number(b.dataset.slide) * strip.clientWidth * .8, behavior: calm ? 'auto' : 'smooth' });
      });
    });
    strip.addEventListener('scroll', ends, { passive: true });
    window.addEventListener('resize', ends);
    window.addEventListener('load', ends);
    ends();
  }

  // Marks the link of the section that is being read
  function follow(links, margin) {
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.hash.slice(1)] = a; });
    var seen = {};
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (x) { seen[x.target.id] = x.isIntersecting; });
      var now = Object.keys(map).filter(function (id) { return seen[id]; }).pop();
      if (!now) return;
      links.forEach(function (a) { a.removeAttribute('aria-current'); });
      var a = map[now], row = a.closest('ul');
      a.setAttribute('aria-current', 'true');
      if (row.scrollWidth > row.clientWidth) row.scrollLeft = a.offsetLeft - row.clientWidth / 2 + a.offsetWidth / 2;
    }, { rootMargin: margin });
    Object.keys(map).forEach(function (id) { var t = document.getElementById(id); if (t) io.observe(t); });
  }
  follow(all('.kinds a'), '-30% 0px -60% 0px');
  follow(all('.toc a'), '0px 0px -75% 0px');

  // Install: without this script all four methods stand below each other
  var tabs = all('[role="tab"]');
  if (tabs.length) {
    var pick = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs[0].parentNode.hidden = false;
    tabs.forEach(function (t, i) {
      var p = document.getElementById(t.getAttribute('aria-controls'));
      p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', t.id);
      t.addEventListener('click', function () { pick(t); });
      t.addEventListener('keydown', function (e) {
        var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault(); pick(tabs[(to + tabs.length) % tabs.length], true);
      });
    });
    pick(tabs[0]);
  }
})();
