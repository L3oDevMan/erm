/* past.js: Past Exams and Scramble, shared by the home page and the test pages.

   Past Exams: modules you've already done are greyed out, with your score and stars (index.html).
     Past.load()                  Promise of your results (your account's when logged in, else this device's)
     Past.find(sec, type, title)  your latest result for that module, or null (ignores results from before a scramble)
     Past.decorate(root)          marks every [data-past="sec|type|title"] element inside root
     [data-past-group] rows (a test with 4 modules) get "2 of 4 done" instead

   Scramble: shuffles the question order in every module of one section and clears its done marks
   (results stay in Previous Scores), so the section can be redone.
     Past.scrambleButton(sec, name, hero)  adds the button to a section page's header
     Past.shuffle(sec, key, arr)  on a test page: arr in this section's scrambled order (unchanged if not scrambled) */
(function () {
  var API = 'https://sat.mrnoobyesyes.workers.dev';
  var SKEY = 'sat-scramble';
  var results = null, loading = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function readLocal() { try { var l = JSON.parse(localStorage.getItem('sat-history') || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function scr() { try { return JSON.parse(localStorage.getItem(SKEY) || '{}') || {}; } catch (e) { return {}; } }
  function setScr(v) { try { localStorage.setItem(SKEY, JSON.stringify(v)); } catch (e) {} }

  function load() {
    if (results) return Promise.resolve(results);
    if (loading) return loading;
    var token = null; try { token = localStorage.getItem('sat-token'); } catch (e) {}
    var local = readLocal();
    loading = (token && typeof fetch !== 'undefined'
      ? fetch(API + '/api/my-results', { headers: { 'Authorization': 'Bearer ' + token } })
          .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
      : Promise.resolve(null)
    ).then(function (server) {
      // Logged in: the account's results, plus ones saved here that haven't reached it yet.
      results = (Array.isArray(server) ? server.concat(local.filter(function (x) { return x && x.pendingSync; })) : local)
        .filter(function (r) { return r && typeof r === 'object' && r.title; });
      return results;
    });
    return loading;
  }

  // The whole question bank was replaced on this date (tools/build_bank.js). Modules kept their names but hold new
  // questions, so a result from before it no longer marks one as done. (Old results stay in Previous Scores.)
  var BANK_AT = '2026-12-23T11:30:00.000Z';
  function find(sec, type, title) {
    if (!results) return null;
    var cut = (scr()[sec] || {}).at, best = null;
    if (sec !== 'dojo' && (!cut || cut < BANK_AT)) cut = BANK_AT; // Desmos Dojo kept its questions
    results.forEach(function (r) {
      if (r.title !== title || (type && r.type !== type)) return;
      if (cut && r.date && r.date < cut) return;
      if (!best || String(r.date || '') > String(best.date || '')) best = r;
    });
    return best;
  }

  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6L12 17l-5.38 2.85 1.03-6L3.3 9.6l6-.9z"/></svg>';
  function stars(n) {
    var h = '';
    for (var i = 1; i <= 4; i++) {
      if (i === 4 && n < 4) break; // the bonus star only shows when earned
      h += '<span class="pe-star' + (i <= n ? ' on' : '') + '">' + STAR + '</span>';
    }
    return '<span class="pe-stars" role="img" aria-label="' + n + (n > 3 ? ' stars (with the Pace Coach bonus)' : ' of 3 stars') + '">' + h + '</span>';
  }
  function scoreText(r) {
    if (r.type === 'fulltest' && r.fulltest && r.fulltest.total != null) return r.fulltest.total + ' / 1600';
    if (r.correct != null && r.total) return r.correct + ' / ' + r.total + (r.pct != null ? ' · ' + r.pct + '%' : '');
    return 'Done';
  }
  function badge(r) {
    var n = r.coach && typeof r.coach.stars === 'number' ? r.coach.stars : null;
    var d = r.date ? new Date(r.date) : null;
    var when = d && !isNaN(d) ? d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
    return '<span class="pe-badge" title="' + esc(when ? 'Last done ' + when : 'Done') + '"><span class="pe-check" aria-hidden="true">✓</span>' +
      '<span class="pe-score">' + esc(scoreText(r)) + '</span>' + (n != null ? stars(n) : '') + '</span>';
  }

  function decorate(root) {
    if (!results || typeof document === 'undefined') return;
    (root || document).querySelectorAll('[data-past]').forEach(function (el) {
      var p = el.getAttribute('data-past').split('|');
      var r = find(p[0], p[1], p.slice(2).join('|'));
      el.classList.toggle('pe-done', !!r);
      var old = el.querySelector(':scope > .pe-badge, :scope .pe-slot > .pe-badge');
      if (old) old.remove();
      if (!r) return;
      var slot = el.querySelector('.pe-slot') || el;
      slot.insertAdjacentHTML('beforeend', badge(r));
    });
    (root || document).querySelectorAll('[data-past-group]').forEach(function (el) {
      var p = JSON.parse(el.getAttribute('data-past-group'));
      var done = p.titles.filter(function (t) { return find(p.sec, p.type, t); }).length;
      var old = el.querySelector('.pe-count'); if (old) old.remove();
      el.classList.toggle('pe-done', done === p.titles.length);
      if (!done) return;
      (el.querySelector('.pe-slot') || el).insertAdjacentHTML('beforeend',
        '<span class="pe-count">' + done + ' of ' + p.titles.length + ' done</span>');
    });
  }
  function attr(sec, type, title) { return esc(sec + '|' + type + '|' + title); }
  function groupAttr(sec, type, titles) { return esc(JSON.stringify({ sec: sec, type: type, titles: titles })); }

  // ── Scramble ──────────────────────────────────────────────────
  function rng(seed) { // mulberry32
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function seedOf(sec) { var s = scr()[sec]; return s && s.seed ? s.seed : 0; }
  function shuffle(sec, key, arr) {
    var seed = seedOf(sec); if (!seed || !arr || arr.length < 2) return arr;
    var r = rng((seed ^ hash(String(key))) >>> 0), a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  var css = '' +
    '.pe-done{background:var(--pe-done-bg,rgba(120,120,128,.12))!important;border-color:var(--pe-done-border,rgba(120,120,128,.28))!important}' +
    '.pe-done .test-name,.pe-done .mod-card-name{color:var(--muted,#6e6e73)}' +
    '.pe-badge{display:inline-flex;align-items:center;gap:8px;margin-top:8px;padding:3px 10px 3px 8px;border-radius:999px;background:rgba(120,120,128,.16);font-size:12.5px;font-weight:600;color:var(--ink-2,#3a3a3c);white-space:nowrap;max-width:100%;align-self:flex-start;width:max-content}' +
    '.pe-check{display:inline-grid;place-items:center;width:16px;height:16px;border-radius:50%;background:#34A853;color:#fff;font-size:10px;line-height:1}' +
    '.pe-stars{display:inline-flex;gap:1px}.pe-star svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;opacity:.55}' +
    '.pe-star.on svg{fill:#E8A317;stroke:#B97C00;opacity:1}' +
    '.pe-count{display:inline-block;margin-top:6px;font-size:12.5px;font-weight:600;color:var(--muted,#6e6e73)}' +
    '.test-info .pe-badge,.test-info .pe-count{display:flex;width:max-content}' +
    '.pe-scr{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-top:16px}' +
    '.pe-scr-btn{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;border:1px solid var(--line-strong,#d2d2d7);background:transparent;color:inherit;font:inherit;font-size:14px;font-weight:600;cursor:pointer}' +
    '.pe-scr-btn:hover{border-color:currentColor}.pe-scr-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.pe-scr-note{font-size:13px;color:var(--muted,#6e6e73)}.pe-scr-note button{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}' +
    '.pe-ov{position:fixed;inset:0;z-index:500;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,14,30,.5)}' +
    '.pe-box{width:100%;max-width:420px;border-radius:16px;padding:24px;background:var(--paper,#fff);color:var(--ink,#1d1d1f);box-shadow:0 20px 60px rgba(0,0,0,.3)}' +
    '.pe-box h3{margin:0 0 8px;font-size:20px}.pe-box p{margin:0 0 18px;font-size:14.5px;line-height:1.5;color:var(--muted,#6e6e73)}' +
    '.pe-acts{display:flex;justify-content:flex-end;gap:10px}.pe-acts button{padding:9px 18px;border-radius:999px;font:inherit;font-weight:600;cursor:pointer;border:1px solid var(--line-strong,#d2d2d7);background:transparent;color:inherit}' +
    '.pe-acts .pe-go{background:var(--accent,#0A5FE0);border-color:var(--accent,#0A5FE0);color:#fff}';
  if (typeof document !== 'undefined') {
    var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  }

  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg>';
  function confirmBox(title, text, ok, done) {
    var ov = document.createElement('div'); ov.className = 'pe-ov';
    ov.innerHTML = '<div class="pe-box" role="dialog" aria-modal="true" aria-labelledby="pe-t"><h3 id="pe-t">' + esc(title) + '</h3><p>' + esc(text) +
      '</p><div class="pe-acts"><button type="button" class="pe-no">Cancel</button><button type="button" class="pe-go">' + esc(ok) + '</button></div></div>';
    function close() { ov.remove(); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') close(); }
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('.pe-no')) close(); if (e.target.closest('.pe-go')) { close(); done(); } });
    document.addEventListener('keydown', key);
    document.body.appendChild(ov); ov.querySelector('.pe-go').focus();
  }
  function scrambleButton(sec, name, hero) {
    if (!hero) return;
    var box = document.createElement('div'); box.className = 'pe-scr'; hero.appendChild(box);
    function paint() {
      var s = scr()[sec];
      box.innerHTML = '<button type="button" class="pe-scr-btn">' + ICON + 'Scramble all questions</button>' +
        (s && s.seed ? '<span class="pe-scr-note">Questions are scrambled · <button type="button" class="pe-undo">Back to the usual order</button></span>' : '');
    }
    box.addEventListener('click', function (e) {
      if (e.target.closest('.pe-scr-btn')) {
        confirmBox('Scramble ' + name + '?',
          'Every module in ' + name + ' gets its questions in a new order, and your done marks here are cleared so you can redo them. Your results stay in Previous Scores.',
          'Scramble', function () {
            var all = scr(); all[sec] = { seed: (Math.floor(Math.random() * 4294967295) >>> 0) || 1, at: new Date().toISOString() }; setScr(all);
            paint(); decorate();
          });
      } else if (e.target.closest('.pe-undo')) {
        var all = scr(); if (all[sec]) { all[sec].seed = 0; setScr(all); } paint(); // done marks stay cleared
      }
    });
    paint();
  }

  var api = { load: load, find: find, decorate: decorate, attr: attr, groupAttr: groupAttr, shuffle: shuffle, scrambleButton: scrambleButton, badge: badge };
  if (typeof window !== 'undefined') window.Past = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
