/* plan.js: which SATLab plan this account is on, and what Free can open. Shared by every page.
     Plan.get()              'free' | 'pro' (SATLab Pro) | 'proai' (SATLab Pro + AI)
     Plan.has('pro')         true on pro and proai ('premium' is the older name for the same question)
     Plan.has('aipro')       true on proai only
     Plan.info(plan)         { name, short } for showing a plan
     Plan.until()            Date the paid plan runs to, or null
     Plan.refresh(force)     Promise<plan>: asks the payment Worker which plan the logged-in account has
     Plan.config(force)      Promise<{ ready, plans }>: is the store open, and what is on sale
     Plan.storeOpen()        the last known answer to "is the store open", without waiting
     Plan.payApi             address of the payment Worker (pay-worker/ in this repo)
     Plan.isAdmin()          Promise<boolean>: is the logged-in account the site admin? (server-checked)
     Plan.isAdminCached()    Promise<boolean>: the same from this browser's saved login, no server call
     Plan.setTestPlan(plan)  admin only: puts this browser on a plan for testing (admin.html)

   Free limits (SATLab Pro has none):
     Plan.testLocked(n)      practice tests: Math, Writing, Full and Adaptive tests 1–5 are open
     Plan.drillLocked(n)     Topical Drills: modules / sets 1–3 of every skill are open
     Plan.gameNextAt()       SAT Games, one game a day: null if a game can start now, else the Date it opens
                             (7:00 local time after the last game started)
     Plan.useGame()          call when a game starts
     Plan.soonHTML()         the badge on a locked item (add class pl-locked to the item): "Pro" once the
                             store is open, "Coming soon" before
     Plan.showLocked(el, backHref)   fills a test page's loading screen with the locked message

   Where the plan comes from: the payment Worker (pay-worker/worker.js) keeps who paid for what, until when.
   It learns of a payment from SePay, never from the browser. This file asks it (GET /api/pay/me, with the
   login token) and remembers the answer in this browser for a few minutes, so pages don't wait on the network.
   Until the Worker is deployed and its store is switched on, Plan.storeOpen() is false and the site behaves
   as before: SATLab Pro page and link for the admin only, "Coming soon" on locked items.

   The admin's test plan (admin.html) still works and wins over the real plan in the admin's own browser.

   The locks themselves are still drawn by the browser: someone who edits their own browser can get past
   them without paying. Closing that needs the account Worker to check the plan before it hands out a
   locked set (it can ask the payment Worker the same question this file does). */
(function () {
  if (window.Plan) return; // loaded twice (sidebar.js adds it too): keep the first
  var PAY_API = 'https://satlab-pay.satlaboratory.workers.dev';
  var OVERRIDE_KEY = 'sat-plan-override';
  var PLAN_KEY = 'sat-plan';     // { email, proUntil, proaiUntil, at }: the payment Worker's last answer
  var STORE_KEY = 'sat-store';   // { ready, plans, at }
  var PLAN_FRESH = 5 * 60000, STORE_FRESH = 30 * 60000;
  var GAME_KEY = 'sat-game-last';
  var FREE_TESTS = 5, FREE_DRILL_SETS = 3, GAME_RESET_HOUR = 7;
  // SHA-256 of the admin's email, so the address itself isn't published in the site's code.
  var ADMIN_SHA256 = '2f41ff8131a14fa60c632276c0cd7b7e9411caf00e92373f04bc93dfecded19a';
  var PLANS = {
    free:    { name: 'Free',                   short: 'Free' },
    pro:   { name: 'SATLab Pro',      short: 'Pro' },
    proai: { name: 'SATLab Pro + AI', short: 'Pro + AI' }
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

  function readJSON(key) {
    try { var o = JSON.parse(localStorage.getItem(key) || 'null'); return o && typeof o === 'object' ? o : null; }
    catch (e) { return null; }
  }
  function writeJSON(key, val) {
    try { if (val) localStorage.setItem(key, JSON.stringify(val)); else localStorage.removeItem(key); } catch (e) {}
  }
  function token() { try { return localStorage.getItem('sat-token') || ''; } catch (e) { return ''; } }

  // The paid plan as the payment Worker last reported it, for the account logged in here.
  function paid() {
    var r = readJSON(PLAN_KEY), now = Date.now(), out = { plan: 'free', until: null };
    if (!r || !loggedIn() || !r.email || r.email !== email()) return out;
    var pro = Date.parse(r.proUntil || ''), ai = Date.parse(r.proaiUntil || '');
    if (pro > now) out = { plan: 'pro', until: new Date(pro) };
    if (ai > now) out = { plan: 'proai', until: new Date(ai) };
    return out;
  }
  function get() {
    var o = readOverride();
    // Only for the account that set it: logging out, or another account on this browser, is back on Free.
    if (o && PLANS[o.plan] && loggedIn() && o.email && o.email === email()) return o.plan;
    return paid().plan;
  }
  function until() { return paid().until; }

  // ── The payment Worker ─────────────────────────────────────────
  function ask(path, opts) {
    opts = opts || {};
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 9000) : null;
    var headers = {};
    if (opts.auth) headers.Authorization = 'Bearer ' + token();
    if (opts.body) headers['Content-Type'] = 'application/json';
    return fetch(PAY_API + path, { method: opts.body ? 'POST' : 'GET', headers: headers, body: opts.body ? JSON.stringify(opts.body) : undefined, signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, status: res.status, data: data || {} }; });
      })
      .finally(function () { if (timer) clearTimeout(timer); });
  }
  function saveStore(d) {
    if (d && typeof d.ready === 'boolean') { writeJSON(STORE_KEY, { ready: d.ready, plans: d.plans || [], up: true, at: Date.now() }); paintStore(); }
  }
  function savePlan(d) {
    if (d && d.email) writeJSON(PLAN_KEY, { email: String(d.email).toLowerCase(), proUntil: d.proUntil || null, proaiUntil: d.proaiUntil || null, at: Date.now() });
  }
  function storeOpen() { var s = readJSON(STORE_KEY); return !!(s && s.ready); }
  function config(force) {
    var s = readJSON(STORE_KEY);
    if (s && !force && Date.now() - s.at < STORE_FRESH) return Promise.resolve(s);
    return ask('/api/pay/config').then(function (r) {
      if (r.ok) { saveStore(r.data); return readJSON(STORE_KEY) || { ready: false, plans: [] }; }
      throw new Error('config ' + r.status);
    }).catch(function () {
      // Can't reach it (or it isn't deployed yet): keep the last answer, and don't ask again on every page.
      // An open store is asked again in 5 minutes, one that was never seen in 30.
      var open = !!(s && s.ready);
      var keep = { ready: open, plans: (s && s.plans) || [], up: !!(s && s.up), at: Date.now() - (open ? STORE_FRESH - 5 * 60000 : 0) };
      writeJSON(STORE_KEY, keep);
      return keep;
    });
  }
  function refresh(force) {
    if (!loggedIn()) { writeJSON(PLAN_KEY, null); return Promise.resolve('free'); }
    var r = readJSON(PLAN_KEY);
    if (r && !force && r.email === email() && Date.now() - r.at < PLAN_FRESH) return Promise.resolve(get());
    return ask('/api/pay/me', { auth: true }).then(function (res) {
      if (res.ok) { savePlan(res.data); saveStore(res.data); }
      return get(); // any failure: keep what we knew (a paid plan still ends at its own date)
    }).catch(function () { return get(); });
  }
  function has(feature) {
    var p = get();
    if (feature === 'pro' || feature === 'premium') return p === 'pro' || p === 'proai';
    if (feature === 'aipro') return p === 'proai';
    return false;
  }
  function info(plan) { return PLANS[plan || get()] || PLANS.free; }

  // ── Free limits ────────────────────────────────────────────────
  function testLocked(n) { n = parseInt(n, 10); return !has('pro') && n > FREE_TESTS; }
  function drillLocked(n) { n = parseInt(n, 10); return !has('pro') && n > FREE_DRILL_SETS; }

  // The first 7:00 local time after `from` (a game started at 3:00 opens again at 7:00 that morning).
  function nextReset(from) {
    var r = new Date(from);
    r.setHours(GAME_RESET_HOUR, 0, 0, 0);
    if (r.getTime() <= from) r.setDate(r.getDate() + 1);
    return r;
  }
  function gameNextAt() {
    if (has('pro')) return null;
    var last = 0;
    try { last = parseInt(localStorage.getItem(GAME_KEY), 10) || 0; } catch (e) {}
    if (!last) return null;
    var at = nextReset(last);
    return at.getTime() > Date.now() ? at : null;
  }
  function useGame() {
    if (has('pro')) return;
    try { localStorage.setItem(GAME_KEY, String(Date.now())); } catch (e) {}
  }

  var LOCK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  function soonHTML() { return '<span class="pl-soon">' + LOCK_ICON + (storeOpen() ? 'Pro' : 'Coming soon') + '</span>'; }
  function showLocked(el, backHref) {
    if (!el) return;
    var back = '<a class="pl-back" href="' + String(backHref || 'index.html').replace(/"/g, '&quot;') + '">Back</a>';
    el.classList.remove('hidden', 'gone');
    el.innerHTML = '<div class="pl-page" role="status">' + soonHTML() + (storeOpen()
      ? '<h2>This set is part of SATLab Pro</h2>' +
        '<p>Free includes Practice Tests 1–5 and the first 3 sets of every Topical Drill skill. SATLab Pro opens all the rest.</p>' +
        '<div class="pl-acts"><a class="pl-back pl-go" href="premium.html">See SATLab Pro</a>' + back + '</div>'
      : '<h2>This set isn’t open yet</h2>' +
        '<p>For now, Practice Tests 1–5 and the first 3 sets of every Topical Drill skill are open.</p>' + back) + '</div>';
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
    '.pl-back{margin-top:6px;padding:9px 22px;border-radius:999px;border:1px solid currentColor;color:inherit;text-decoration:none;font-weight:600;font-size:14px}' +
    '.pl-acts{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}' +
    '.pl-go{background:var(--accent,#0A5FE0);border-color:var(--accent,#0A5FE0);color:var(--on-accent,#fff)}' +
    // Store open: a locked item leads to the SATLab Pro page instead of being a dead end.
    '.pl-store-open .pl-locked{cursor:pointer!important}';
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

  // "SATLab Pro" at the end of the sidebar: for everyone once the store is open, before that for the admin only.
  // "Admin": for the admin only (the pages check again).
  function navLink(href, text, icon) {
    var nav = document.querySelector('.sb-nav');
    if (!nav || nav.querySelector('.sb-link[href="' + href + '"]')) return;
    var here = location.pathname.split('/').pop();
    var a = document.createElement('a');
    a.className = 'sb-link sb-admin-link' + (here === href ? ' active' : '');
    if (here === href) a.setAttribute('aria-current', 'page');
    a.href = href;
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icon + '</svg>' + text;
    var admin = nav.querySelector('.sb-link[href="admin.html"]');
    if (admin && href !== 'admin.html') nav.insertBefore(a, admin); else nav.appendChild(a); // SATLab Pro stays above Admin
  }
  var PREM_ICON = '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>';
  function mountAdminLinks() {
    isAdminCached().then(function (ok) {
      if (!ok) return;
      navLink('premium.html', 'SATLab Pro', PREM_ICON);
      navLink('admin.html', 'Admin', '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>');
    });
  }
  // Everything that depends on the store being open; safe to call again when the answer changes.
  function paintStore() {
    var open = storeOpen();
    document.documentElement.classList.toggle('pl-store-open', open);
    if (!document.body) return;
    if (open) navLink('premium.html', 'SATLab Pro', PREM_ICON);
    // [data-premium-link]: an invitation to upgrade, for people on Free. [data-billing-link]: the way to billing, for anyone who can buy or has bought.
    Array.prototype.forEach.call(document.querySelectorAll('[data-premium-link]'), function (el) { el.hidden = !open || has('pro'); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-billing-link]'), function (el) { el.hidden = !(open || has('pro')); });
  }
  document.addEventListener('click', function (e) {
    var item = e.target && e.target.closest ? e.target.closest('.pl-locked') : null;
    if (item && storeOpen()) location.href = 'premium.html';
  });
  function start() {
    mountAdminLinks();
    paintStore();
    var before = get();
    config().then(function (c) {
      return c.up ? refresh() : get(); // no payment Worker seen yet: nothing to ask
    }).then(function (now) {
      // A plan bought on another device shows up here: open what this page drew as locked.
      if (now !== before && now !== 'free' && document.querySelector('.pl-locked, .pl-page')) location.reload();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  window.Plan = {
    get: get, has: has, info: info, until: until, refresh: refresh, config: config, storeOpen: storeOpen, payApi: PAY_API,
    ask: ask, savePlan: savePlan, isAdmin: isAdmin, isAdminCached: isAdminCached, setTestPlan: setTestPlan, testPlanSetAt: testPlanSetAt,
    testLocked: testLocked, drillLocked: drillLocked, gameNextAt: gameNextAt, useGame: useGame, soonHTML: soonHTML, showLocked: showLocked,
    FREE_TESTS: FREE_TESTS, FREE_DRILL_SETS: FREE_DRILL_SETS
  };
})();
