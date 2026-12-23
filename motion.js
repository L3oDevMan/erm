// motion.js: the parts of the site's motion that CSS can't do alone (see motion.css).
//   1. Press: whatever you press dips and springs back, on every page.
//   2. Reveal: on the site pages, blocks below the screen rise in as you scroll to them.
//   3. Open: a group you open (menu groups, hints, explanations) lets its contents step in.
//   4. Theme: switching light and dark cross-fades instead of snapping.
// Nothing here hides content unless it can also show it again, and none of it
// runs for people who ask their device for less motion.
// The test screens (test, drill, math, full test), Active Recall and the sample
// module only get the press dip: nothing there moves by itself.
(function () {
  if (!window.matchMedia || !document.documentElement.animate) return;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var root = document.documentElement;
  var EASE = 'cubic-bezier(.16,1,.3,1)';
  function calm() { return still.matches; }
  function focusScreen() {
    return !!document.body && (document.body.classList.contains('exam') || !!document.querySelector('.tester-badge, .top-bar'));
  }

  // ── 1. Press ────────────────────────────────────────────────
  var PRESS = 'button, a[href], summary, select, label, [role="button"], [role="tab"], [role="radio"], [role="menuitem"], [onclick], ' +
    'input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="button"]';
  var lastPress = 0;
  function pressable(t) {
    if (!t || !t.closest) return null;
    var el = t.closest(PRESS);
    if (!el || el === document.body || el === root) return null;
    if (el.closest('.dcg-container')) return null;                        // the Desmos calculator animates itself
    if (el.disabled || el.getAttribute('aria-disabled') === 'true' || el.classList.contains('pl-locked')) return null;
    if (/event\.target\s*===?\s*this/.test(el.getAttribute('onclick') || '')) return null; // a dialog's backdrop
    return el;
  }
  function dip(el) {
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    if (r.width > window.innerWidth * 0.9 && r.height > window.innerHeight * 0.5) return; // a whole panel, not a control
    // about 3px in from each side whatever the size, so a small button and a full-width row feel the same
    var s = Math.max(0.94, 1 - 6 / Math.max(r.width, r.height));
    try { el.animate([{ scale: String(s), offset: 0.35 }], { duration: 260, easing: EASE }); } catch (e) {}
  }
  document.addEventListener('pointerdown', function (e) {
    lastPress = Date.now();
    if (calm() || e.button > 0) return;
    var el = pressable(e.target);
    if (el) dip(el);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    lastPress = Date.now();
    if (calm() || e.repeat) return;
    var el = pressable(e.target);
    if (el && el === e.target) dip(el);
  }, true);
  function justPressed() { return Date.now() - lastPress < 900; }

  // ── 3. Open ─────────────────────────────────────────────────
  // Only for a group the visitor has just opened, never for groups that start open.
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (calm() || !d || d.tagName !== 'DETAILS' || !d.open || !justPressed()) return;
    if (d.closest('.dcg-container')) return;
    if (root.classList.contains('menu-open') && d.closest('.sidebar')) return; // the phone menu has its own entrance
    var parts = Array.prototype.filter.call(d.children, function (c) { return c.tagName !== 'SUMMARY'; });
    if (parts.length === 1 && parts[0].children.length > 1 && parts[0].children.length <= 8) parts = Array.prototype.slice.call(parts[0].children);
    parts.forEach(function (c, i) {
      try { c.animate([{ opacity: 0, translate: '0 -6px', offset: 0 }], { duration: 240, delay: i * 30, easing: EASE, fill: 'backwards' }); } catch (err) {}
    });
  }, true);

  // ── 4. Theme ────────────────────────────────────────────────
  // Only when the visitor has just pressed something, so a saved dark theme applied on load never fades.
  var themeTimer = 0;
  new MutationObserver(function () {
    if (calm() || !justPressed() || focusScreen()) return;
    root.classList.add('mo-theming');
    clearTimeout(themeTimer);
    themeTimer = setTimeout(function () { root.classList.remove('mo-theming'); }, 340);
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  // ── 2. Reveal ───────────────────────────────────────────────
  var BLOCKS = '.areas > h2, .area-grid > li, .mod-grid > .mod-card, .tests-list, .sec-label, .countdown-widget, .setting-row, .settings-section, ' +
    '.overview, .domain-row, .pr-grid > *, .wd-stat, .wd-w, .wd-card, .wd-again, .fd-section, .fd-card, .hist-row, ' +
    '.module-result-card, .total-score-card, .dom-break, .rev-list, .plan-option, .site-footer, ' +
    '.pr-inc, .pr-list > li, .pr-today, .pr-keep, .pr-save, .bl-sec';
  var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  var io = null;
  function show(el) {
    if (!el.classList.contains('mo-wait')) return;
    el.classList.remove('mo-wait');
    try { el.animate([{ opacity: 0, translate: '0 14px', offset: 0 }], { duration: 420, easing: EASE }); } catch (e) {}
  }
  function showAll() { Array.prototype.forEach.call(document.querySelectorAll('.mo-wait'), function (el) { el.classList.remove('mo-wait'); }); }
  function arm(scope) {
    if (!io || calm() || !scope || !scope.querySelectorAll) return;
    var vh = window.innerHeight;
    Array.prototype.forEach.call(scope.querySelectorAll(BLOCKS), function (el) {
      if (seen.has(el)) return;
      var r = el.getBoundingClientRect();
      if (!r.height) return;                               // in a section that isn't shown yet: look again when it is
      seen.add(el);
      if (r.top < vh || el.closest('.mo-wait')) return;    // already on screen, or its parent block already waits
      el.classList.add('mo-wait');
      io.observe(el);
    });
  }
  function startReveal() {
    if (focusScreen() || !seen || !('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); show(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    arm(document.body);
    // index.html and Previous Scores switch sections by class; Foundation and the lists draw themselves later
    var again = 0;
    new MutationObserver(function () {
      if (again) return;
      again = setTimeout(function () { again = 0; arm(document.body); }, 200);
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    if (still.addEventListener) still.addEventListener('change', function () { if (still.matches) showAll(); });
    window.addEventListener('beforeprint', showAll);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startReveal); else startReveal();
})();
