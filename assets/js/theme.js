(function () {
  'use strict';

  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var preference = 'auto';
  try { preference = localStorage.getItem('design-engine-theme') || 'auto'; } catch (_) {}
  if (!['light', 'dark', 'auto'].includes(preference)) preference = 'auto';

  function apply() {
    var theme = preference === 'auto' ? (system.matches ? 'dark' : 'light') : preference;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
      meta.content = theme === 'dark' ? '#000000' : '#ffffff';
    });
  }

  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.getElementById('site-nav');
    if (!nav) return;
    var label = document.createElement('label');
    label.className = 'theme-control';
    label.innerHTML = '<span class="visually-hidden">Color theme</span><select data-theme-select aria-label="Color theme"><option value="auto">Auto</option><option value="light">Light</option><option value="dark">Dark</option></select>';
    nav.after(label);
    var select = label.querySelector('select');
    select.value = preference;
    apply();
    select.addEventListener('change', function () {
      preference = select.value;
      try { localStorage.setItem('design-engine-theme', preference); } catch (_) {}
      apply();
    });
  });
  window.addEventListener('storage', function (event) {
    if (event.key !== 'design-engine-theme' && event.key !== null) return;
    preference = ['light', 'dark'].includes(event.newValue) ? event.newValue : 'auto';
    apply();
    var select = document.querySelector('[data-theme-select]');
    if (select) select.value = preference;
  });
})();
