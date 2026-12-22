/* The shared side menu.
   On secondary pages (weakness, settings, previous scores, …) this file builds the menu.
   index.html has the menu in its own markup, so there this file only wires it up.
   Wiring, on every page: the three groups (Tests, Practice, Your progress) open one at a
   time on a laptop, and on phones the whole menu opens full-screen from a Menu button that
   is added to the top bar. window.SBMenu = { open, close, sync }. */
(function () {
  var cur = location.pathname.split('/').pop();
  var el = document.querySelector('aside.sidebar');
  var built = !el;
  // The menu's styles are in home.css, which these pages don't link themselves. A stylesheet added by a
  // script doesn't hold up drawing, so ask the browser to wait for it (blocking="render"; this file runs in <head>).
  var css = null;
  if (built) { css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'home.css?v=9'; css.setAttribute('blocking', 'render'); document.head.appendChild(css); }
  var I = {
    home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    math:'<path d="M5 12h14M12 5v14"/>', eng:'<path d="M4 5h16M4 12h10M4 19h16"/>',
    full:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    adapt:'<path d="M3 17l5-5 4 4 8-9"/><path d="M15 7h5v5"/>',
    drill:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
    recall:'<path d="M12 5c-4.5 0-8 3.6-9 7 1 3.4 4.5 7 9 7s8-3.6 9-7c-1-3.4-4.5-7-9-7z"/><path d="M9.5 12a2.5 2.5 0 1 0 5 0"/>',
    recycle:'<path d="M7 19H4.5a1.5 1.5 0 0 1-1.3-2.25L5.6 12.6"/><path d="M11 19h8.5a1.5 1.5 0 0 0 1.3-2.25l-1.7-2.95"/><path d="M14 16l-3 3 3 3"/><path d="M8.6 7.5 10.7 4a1.5 1.5 0 0 1 2.6 0l2.6 4.5"/><path d="M15 4.6l.9 4-4 .9"/><path d="M3 9.5l2.6 3.1 3.1-2.6"/>',
    found:'<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/><path d="M8 7h8M8 11h6"/>',
    dojo:'<path d="M3 3v18h18"/><path d="M6 17c3-9 6-9 8-4s4 2 6-6"/>',
    game:'<path d="M7 9h4M9 7v4"/><circle cx="15.5" cy="9.5" r="1"/><circle cx="17.5" cy="12" r="1"/><path d="M6.5 5h11A4.5 4.5 0 0 1 22 9.5v4a4 4 0 0 1-7.2 2.4L14 15h-4l-.8.9A4 4 0 0 1 2 13.5v-4A4.5 4.5 0 0 1 6.5 5z"/>',
    prem:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
    hard:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
    weak:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', hist:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    set:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'
  };
  function a(href, icon, text, file) {
    return '<a class="sb-link' + (file === cur ? ' active" aria-current="page' : '') + '" href="' + href + '">' +
      (icon ? '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[icon] + '</svg>' : '') + text + '</a>';
  }
  function group(key, icon, text, links) {
    return '<details class="sb-group" data-group="' + key + '"' + (links.indexOf(' active"') > -1 ? ' open' : '') + '>' +
      '<summary class="sb-link sb-sum"><svg viewBox="0 0 24 24" aria-hidden="true">' + I[icon] + '</svg>' + text + '</summary>' +
      '<div class="sb-sub">' + links + '</div></details>';
  }
  if (built) {
    el = document.createElement('aside');
    el.className = 'sidebar'; el.id = 'sidebar'; el.setAttribute('aria-label', 'Main navigation');
    el.innerHTML =
      '<a class="sb-brand" href="index.html"><img class="wm" src="brand/satlab-wordmark-white.svg" alt="SATLab" width="95" height="30"></a><nav class="sb-nav">' +
      a('index.html', 'home', 'Home') +
      // The beginner course sits in plain sight, not inside a group.
      a('foundation.html', 'found', 'SATLab Foundation', 'foundation.html') +
      group('tests', 'full', 'Tests',
        a('index.html#adaptive', null, 'Adaptive Test') + a('index.html#fulltests', null, 'Full Test') +
        a('index.html#math', null, 'Math') + a('index.html#english', null, 'Reading &amp; Writing')) +
      // Recycles is hidden for now (copyright).
      group('practice', 'drill', 'Practice',
        a('index.html#drills', null, 'Topical Drills') +
        a('index.html#recall', null, 'Active Recall') + a('index.html#hard', null, 'Hard Question Bank') + a('index.html#dojo', null, 'Desmos Dojo')) +
      a('games.html', 'game', 'SAT Games', 'games.html') +
      group('you', 'weak', 'Your progress',
        a('weakness.html', null, 'Weakness Profile', 'weakness.html') + a('previous-scores.html', null, 'Previous Scores', 'previous-scores.html')) +
      // plan.js adds the SATLab Pro link once the store is open (before that for the admin only), and Admin for the admin.
      a('settings.html', 'set', 'Settings', 'settings.html') +
      '</nav><div class="sb-foot">Not affiliated with College Board</div>';
    // Until home.css arrives the menu has no styles: its icons would be drawn page-wide and solid black
    // (the Home icon's roof flashed as a black triangle). Browsers that draw without waiting keep it hidden until then.
    el.hidden = true;
    var reveal = function () { el.hidden = false; };
    css.addEventListener('load', reveal);
    css.addEventListener('error', reveal); // no styles at all: a plain menu is still better than none
  }

  // ── Wiring ────────────────────────────────────────────────────
  var root = document.documentElement;
  var phone = window.matchMedia ? window.matchMedia('(max-width:900px)') : { matches: false };
  var groups = Array.prototype.slice.call(el.querySelectorAll('.sb-group'));
  var lastFocus = null;
  var X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var BARS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  // On a laptop one group is open at a time, so the menu always fits the screen.
  function only(g) { groups.forEach(function (o) { if (o !== g) o.open = false; }); }
  function wide() { return !phone.matches && !root.classList.contains('menu-open'); }
  groups.forEach(function (g) {
    var sum = g.querySelector('summary');
    if (sum) sum.addEventListener('click', function () { if (!g.open && wide()) only(g); }); // about to open: close the others
  });

  var closeBtn = document.createElement('button');
  closeBtn.type = 'button'; closeBtn.className = 'sb-close'; closeBtn.setAttribute('aria-label', 'Close menu'); closeBtn.innerHTML = X;
  closeBtn.addEventListener('click', function () { close(true); });
  el.insertBefore(closeBtn, el.firstChild);

  function setExpanded(on) {
    Array.prototype.forEach.call(document.querySelectorAll('.menu-btn'), function (b) { b.setAttribute('aria-expanded', on ? 'true' : 'false'); });
  }
  function open() {
    lastFocus = document.activeElement;
    root.classList.add('menu-open');
    groups.forEach(function (g) { g.open = true; }); // on a phone the menu shows every page at once
    setExpanded(true);
    closeBtn.focus();
  }
  function close(refocus) {
    if (!root.classList.contains('menu-open')) return;
    root.classList.remove('menu-open');
    setExpanded(false);
    if (refocus && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  // Open the group that holds the current page; called by index.html each time it switches section.
  function sync() {
    close(false);
    var act = el.querySelector('.sb-sub .sb-link.active');
    var g = act && act.closest ? act.closest('.sb-group') : null;
    if (!g) return;
    if (wide()) only(g);
    g.open = true;
  }
  // A Menu button at the end of each top bar; CSS shows it on phones only.
  function addButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('.site-header'), function (h) {
      if (h.querySelector('.menu-btn')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'menu-btn'; b.innerHTML = BARS;
      b.setAttribute('aria-label', 'Open menu'); b.setAttribute('aria-controls', 'sidebar'); b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', open);
      h.appendChild(b);
    });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(true); });
  if (phone.addEventListener) phone.addEventListener('change', function () { if (!phone.matches) close(false); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButtons); else addButtons();
  window.addEventListener('load', addButtons);
  window.SBMenu = { open: open, close: close, sync: sync };

  if (!built) { sync(); return; }
  // Show the sidebar as soon as <body> exists, without waiting for big scripts
  // further down the page (e.g. the 4 MB question bank) to download.
  function mount() { document.body.insertBefore(el, document.body.firstChild); }
  // plan.js adds the SATLab Pro and Admin links to this sidebar, and knows the account's plan.
  if (!window.Plan) { var ps = document.createElement('script'); ps.src = 'plan.js?v=3'; document.head.appendChild(ps); }
  if (document.body) mount();
  else new MutationObserver(function (_, obs) {
    if (document.body) { obs.disconnect(); mount(); }
  }).observe(document.documentElement, { childList: true });
})();
