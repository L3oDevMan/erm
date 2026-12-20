// kbd.js: lets keyboard users reach and press the clickable cards and rows
// that are plain <div onclick> (test rows, subject cards, theme options, tabs).
// Tab focuses them; Enter or Space presses them.
(function () {
  var SEL = '[onclick]:not(a):not(button):not(input):not(select):not(textarea):not(label):not(option)';
  function usable(el) {
    var js = el.getAttribute('onclick') || '';
    return !/event\.target\s*===?\s*this/.test(js); // overlay backdrops close on outside clicks only
  }
  function tag(root) {
    if (!root || !root.querySelectorAll) return;
    var list = Array.prototype.slice.call(root.querySelectorAll(SEL));
    if (root.matches && root.matches(SEL)) list.push(root);
    list.forEach(function (el) {
      if (!usable(el)) return;
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target;
    if (!el || !el.matches || !el.matches(SEL) || !usable(el)) return;
    e.preventDefault();
    el.click();
  });
  function start() {
    tag(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) tag(n); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

// Christmas theme (christmas/). On until the end of 1 January 2027, then it stays off.
// The theme only applies while <html> has class "xmas-on", so a page looks everyday until this runs.
// To remove it for good: delete this block, the @import line at the top of theme.css, and the christmas folder.
(function () {
  var now = new Date(), root = document.documentElement;
  if (now >= new Date(2027, 0, 2)) return;
  root.classList.add('xmas-on');
  if (now >= new Date(2026, 11, 26)) root.classList.add('xmas-ny'); // after Christmas Day the greeting reads "Happy New Year"
  var s = document.createElement('script'); s.src = 'christmas/christmas.js?v=1'; document.head.appendChild(s);
})();
