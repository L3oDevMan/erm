/* plan.js: which SATLab plan this browser is on, and what Free can open. Shared by every page.
     Plan.get()              'free' | 'premium' (SATLAB Học) | 'pro' (SATLAB Học + AI Pro)
     Plan.has('premium')     true on premium and pro
     Plan.has('aipro')       true on pro only
     Plan.info(plan)         { name, short } for showing a plan
     Plan.isAdmin()          Promise<boolean>: is the logged-in account the site admin? (server-checked)
     Plan.isAdminCached()    Promise<boolean>: the same from this browser's saved login, no server call
     Plan.setTestPlan(plan)  admin only: puts this browser on a plan for testing (admin.html)

   Free limits (Premium has none):
     Plan.testLocked(n)      practice tests: Math, Writing, Full and Adaptive tests 1–5 are open
     Plan.drillLocked(n)     Topical Drills: modules / sets 1–3 of every skill are open
     Plan.gameNextAt()       SAT Games, one game a day: null if a game can start now, else the Date it opens
                             (7:00 local time after the last game started)
     Plan.useGame()          call when a game starts
     Plan.soonHTML()         the "Coming soon" badge on a locked item (add class pl-locked to the item)
     Plan.showLocked(el, backHref)   fills a test page's loading screen with the "not open yet" message

   Premium isn't on sale yet, so the Premium page and its sidebar link are shown to the admin only.

   Payments aren't live yet, so the only way to a paid plan today is the admin's test override.
   It is kept in this browser only and is tied to the admin's account; nothing reaches the server.
   It is a testing switch, not a lock: anyone can edit their own browser, so when real payments
   start, the plan must come from the Worker (e.g. a `plan` field on /api/me) and premium content
   must be checked there too. Plan.get() is the one place to read it from. */
(function () {
  if (window.Plan) return; // loaded twice (sidebar.js adds it too): keep the first
  var OVERRIDE_KEY = 'sat-plan-override';
  var GAME_KEY = 'sat-game-last';
  var FREE_TESTS = 5, FREE_DRILL_SETS = 3, GAME_RESET_HOUR = 7;
  // SHA-256 of the admin's email, so the address itself isn't published in the site's code.
  var ADMIN_SHA256 = '2f41ff8131a14fa60c632276c0cd7b7e9411caf00e92373f04bc93dfecded19a';
  var PLANS = {
    free:    { name: 'Free',                   short: 'Free' },
    premium: { name: 'SATLAB Học',             short: 'Premium' },
    pro:     { name: 'SATLAB Học + AI Pro',    short: 'Premium + AI Pro' }
  };

  function email() {
    try { return (localStorage.getItem('sat-email') || '').trim().toLowerCase(); } catch (e) { return ''; }
  }
  function loggedIn() {
    try { return !!localStorage.getItem('sat-token'); } catch (e) { return false; }
  }
  function readOverride() {
    try { var o = JSON.parse(localStorage.getItem(OVERRIDE_KEY) || 'null'); return o && typeof o === 'object' ? o : null; }
    catch (e) { return null; }
  }

  function get() {
    var o = readOverride();
    // Only for the account that set it: logging out, or another account on this browser, is back on Free.
    if (o && PLANS[o.plan] && loggedIn() && o.email && o.email === email()) return o.plan;
    return 'free';
  }
  function has(feature) {
    var p = get();
    if (feature === 'premium') return p === 'premium' || p === 'pro';
    if (feature === 'aipro') return p === 'pro';
    return false;
  }
  function info(plan) { return PLANS[plan || get()] || PLANS.free; }

  // ── Free limits ────────────────────────────────────────────────
  function testLocked(n) { n = parseInt(n, 10); return !has('premium') && n > FREE_TESTS; }
  function drillLocked(n) { n = parseInt(n, 10); return !has('premium') && n > FREE_DRILL_SETS; }

  // The first 7:00 local time after `from` (a game started at 3:00 opens again at 7:00 that morning).
  function nextReset(from) {
    var r = new Date(from);
    r.setHours(GAME_RESET_HOUR, 0, 0, 0);
    if (r.getTime() <= from) r.setDate(r.getDate() + 1);
    return r;
  }
  function gameNextAt() {
    if (has('premium')) return null;
    var last = 0;
    try { last = parseInt(localStorage.getItem(GAME_KEY), 10) || 0; } catch (e) {}
    if (!last) return null;
    var at = nextReset(last);
    return at.getTime() > Date.now() ? at : null;
  }
  function useGame() {
    if (has('premium')) return;
    try { localStorage.setItem(GAME_KEY, String(Date.now())); } catch (e) {}
  }

  var LOCK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  function soonHTML() { return '<span class="pl-soon">' + LOCK_ICON + 'Coming soon</span>'; }
  function showLocked(el, backHref) {
    if (!el) return;
    el.classList.remove('hidden', 'gone');
    el.innerHTML = '<div class="pl-page" role="status">' + soonHTML() +
      '<h2>This set isn’t open yet</h2>' +
      '<p>For now, Practice Tests 1–5 and the first 3 sets of every Topical Drill skill are open.</p>' +
      '<a class="pl-back" href="' + String(backHref || 'index.html').replace(/"/g, '&quot;') + '">Back</a></div>';
  }

  // Locked items: a grey layer over the item, with the badge on top.
  var css = '' +
    '.pl-locked{position:relative;cursor:not-allowed!important}' +
    '.pl-locked::after{content:"";position:absolute;inset:0;border-radius:inherit;background:rgba(70,74,84,.42);pointer-events:none}' +
    ':root[data-theme="dark"] .pl-locked::after{background:rgba(0,0,0,.5)}' +
    '.pl-locked:hover{transform:none!important}' +
    '.pl-locked .test-arrow,.pl-locked .mod-arrow{visibility:hidden}' +
    '.pl-soon{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;background:#1d1f24;color:#fff;font:600 12.5px/1 var(--font-ui,inherit);white-space:nowrap}' +
    '.pl-soon svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}' +
    '.pl-locked .pl-soon{position:relative;z-index:1}' +
    '.pl-locked>.pl-soon{position:absolute;z-index:1;top:50%;right:16px;transform:translateY(-50%)}' +
    '.mod-card.pl-locked>.pl-soon{top:16px;right:16px;transform:none}' +
    '.pl-page{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:30rem;padding:0 1.25rem;text-align:center}' +
    '.pl-page h2{font-size:22px;font-weight:600}.pl-page p{font-size:14.5px;line-height:1.55;opacity:.75}' +
    '.pl-back{margin-top:6px;padding:9px 22px;border-radius:999px;border:1px solid currentColor;color:inherit;text-decoration:none;font-weight:600;font-size:14px}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  // ── Admin ──────────────────────────────────────────────────────
  function sha256(text) {
    if (!(window.crypto && crypto.subtle && window.TextEncoder)) return Promise.resolve('');
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    }).catch(function () { return ''; });
  }
  function isAdminEmail(e) {
    if (!e) return Promise.resolve(false);
    return sha256(String(e).trim().toLowerCase()).then(function (h) { return h === ADMIN_SHA256; });
  }
  function isAdminCached() { return loggedIn() ? isAdminEmail(email()) : Promise.resolve(false); }
  // The logged-in account, as the server confirms it when it can be reached (auth.js).
  function isAdmin() {
    if (!loggedIn()) return Promise.resolve(false);
    var verify = typeof authVerifySession === 'function' ? authVerifySession() : Promise.resolve(email());
    return Promise.resolve(verify).then(isAdminEmail).catch(function () { return false; });
  }

  function setTestPlan(plan) {
    if (!PLANS[plan]) return Promise.reject(new Error('Unknown plan: ' + plan));
    return isAdmin().then(function (ok) {
      if (!ok) throw new Error('Only the admin account can change the test plan.');
      try {
        if (plan === 'free') localStorage.removeItem(OVERRIDE_KEY);
        else localStorage.setItem(OVERRIDE_KEY, JSON.stringify({ plan: plan, email: email(), at: new Date().toISOString() }));
      } catch (e) { throw new Error("This browser won't save it (storage is blocked)."); }
      return get();
    });
  }
  function testPlanSetAt() { var o = readOverride(); return o && o.at ? o.at : null; }

  // "Premium" and "Admin" links at the end of the sidebar, for the admin only (the pages check again).
  function mountAdminLinks() {
    if (document.querySelector('.sb-admin-link')) return;
    isAdminCached().then(function (ok) {
      var nav = document.querySelector('.sb-nav');
      if (!ok || !nav || nav.querySelector('.sb-admin-link')) return;
      var here = location.pathname.split('/').pop();
      function link(href, text, icon) {
        var a = document.createElement('a');
        a.className = 'sb-link sb-admin-link' + (here === href ? ' active' : '');
        if (here === href) a.setAttribute('aria-current', 'page');
        a.href = href;
        a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icon + '</svg>' + text;
        nav.appendChild(a);
      }
      link('premium.html', 'Premium', '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>');
      link('admin.html', 'Admin', '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAdminLinks); else mountAdminLinks();

  window.Plan = {
    get: get, has: has, info: info, isAdmin: isAdmin, isAdminCached: isAdminCached, setTestPlan: setTestPlan, testPlanSetAt: testPlanSetAt,
    testLocked: testLocked, drillLocked: drillLocked, gameNextAt: gameNextAt, useGame: useGame, soonHTML: soonHTML, showLocked: showLocked,
    FREE_TESTS: FREE_TESTS, FREE_DRILL_SETS: FREE_DRILL_SETS
  };
})();
