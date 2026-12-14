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
    var control = document.querySelector('.theme-control');
    if (control) {
      control.dataset.preference = preference;
      control.title = 'Color theme: ' + preference;
    }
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
    label.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g data-theme-icon="auto"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></g><g data-theme-icon="light"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></g><g data-theme-icon="dark"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></g></svg><select data-theme-select aria-label="Color theme"><option value="auto">Auto</option><option value="light">Light</option><option value="dark">Dark</option></select>';
    var github = document.querySelector('.github-link');
    (github || nav).after(label);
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
