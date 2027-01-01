/* Runs before the page is drawn, so the chosen theme never flashes. */
(function () {
  'use strict';
  var KEY = 'design-engine-theme', root = document.documentElement, choice = 'auto';
  root.classList.add('js');
  try { choice = localStorage.getItem(KEY) || 'auto'; } catch (e) { /* private mode: follow the device */ }
  if (['light', 'dark', 'auto'].indexOf(choice) < 0) choice = 'auto';

  function apply() {
    if (choice === 'auto') delete root.dataset.theme; else root.dataset.theme = choice;
    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.themeSet === choice));
    });
  }
  apply();
  document.addEventListener('DOMContentLoaded', function () {
    var group = document.getElementById('theme');
    if (!group) return;
    group.hidden = false;
    apply();
    group.addEventListener('click', function (e) {
      var b = e.target.closest('[data-theme-set]');
      if (!b) return;
      choice = b.dataset.themeSet;
      try { localStorage.setItem(KEY, choice); } catch (err) { /* keeps for this page only */ }
      apply();
    });
  });
})();
