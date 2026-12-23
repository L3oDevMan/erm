/* foundation.js — SATLAB Foundation: a day-by-day beginner course.
   Plain JS, no build step. Needs (in this order) on foundation.html:
     theme.css, sidebar.js, math_render.js (KaTeX),
     foundation/content/ui.js, foundation/content/intro.js, foundation/content/days.js, this file.
   Loads on demand: questionbank.js + rwfixes.js (Reading & Writing bank, ~4 MB),
     math_modules.js + math_text.js + math_explain.js (Math bank), the Desmos API.
   Progress is kept on this device (localStorage "sat-foundation-v1").

   Content files define three globals (all text is either a plain string or { en, vi }):
     FOUNDATION_UI     interface strings
     FOUNDATION_INTRO  the landing page (what the SAT is, facts, philosophies)
     FOUNDATION_DAYS   the lessons: [{ n, title, summary, minutes, parts:[{ key, title, blocks:[…] }] }]
   Block types are documented next to their renderer below (search "BLOCK:"). */
(function () {
  'use strict';

  // ── Config: paths are relative to the site root, where foundation.html lives ──
  var CFG = {
    rwBank: ['questionbank.js?v=2', 'rwfixes.js?v=6'],
    mathBank: ['math_modules.js?v=2', 'math_text.js?v=2', 'math_explain.js?v=2'],
    desmos: 'https://www.desmos.com/api/v1.10/calculator.js?apiKey=dcb31709b452b1cf9dc26972add0fda6',
    mathImg: function (page) { return 'math_img/' + page + '.jpg'; },
    storeKey: 'sat-foundation-v1'
  };

  // ── State ──
  var state = (function () { try { return JSON.parse(localStorage.getItem(CFG.storeKey)) || {}; } catch (e) { return {}; } })();
  state.done = state.done || {};     // blockId -> true / score
  state.days = state.days || {};     // day number -> ISO date finished
  state.bank = state.bank || {};     // question id -> true/false (last attempt)
  function save() { try { localStorage.setItem(CFG.storeKey, JSON.stringify(state)); } catch (e) { /* private mode */ } }

  var lang = state.lang === 'vi' || state.lang === 'en' ? state.lang : null;

  // ── Small helpers ──
  function T(x) { if (x == null) return ''; if (typeof x === 'string' || typeof x === 'number') return String(x); return x[lang || 'en'] != null ? x[lang || 'en'] : (x.en != null ? x.en : (x.vi || '')); }
  function U(key) { var v = (window.FOUNDATION_UI || {})[key]; return v == null ? key : T(v); }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  var LETTERS = ['A', 'B', 'C', 'D'];

  var scripts = {};
  function loadScript(src) {
    if (scripts[src]) return scripts[src];
    scripts[src] = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = function () { res(); };
      s.onerror = function () { delete scripts[src]; rej(new Error('Could not load ' + src)); };
      document.head.appendChild(s);
    });
    return scripts[src];
  }
  function loadAll(list) { return list.reduce(function (p, src) { return p.then(function () { return loadScript(src); }); }, Promise.resolve()); }

  // ── Math typesetting for lesson text (\( \) and \[ \]) via the site's KaTeX loader (math_render.js) ──
  function typeset(root) {
    if (!root || !/\\[([]/.test(root.textContent)) return;
    function run() {
      if (typeof window.renderMathInElement !== 'function') return;
      try {
        window.renderMathInElement(root, {
          delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
          throwOnError: false, ignoredClasses: ['fd-nomath']
        });
      } catch (e) { /* leave the raw text */ }
    }
    if (window.MathText && window.MathText.status === 'ready') run();
    else if (window.MathText) window.MathText.onChange(function (p) { if (p == null) run(); });
    else run();
  }

  // ── Progress ──
  function markDone(id, val) { state.done[id] = val == null ? true : val; save(); refreshDayMeter(); }
  function isDone(id) { return Object.prototype.hasOwnProperty.call(state.done, id); }
  function trackable(day) { // ids of interactive blocks in a day
    var ids = [];
    day.parts.forEach(function (p) { p.blocks.forEach(function (b) { if (b.id && TRACKED[b.type]) ids.push(b.id); }); });
    return ids;
  }
  function dayProgress(day) {
    var ids = trackable(day), n = ids.filter(isDone).length;
    return { done: n, total: ids.length, pct: ids.length ? Math.round(100 * n / ids.length) : 0, finished: !!state.days[day.n] };
  }
  function refreshDayMeter() {
    var m = $('#fd-day-meter'); if (!m || !current.day) return;
    var p = dayProgress(current.day);
    m.querySelector('.fd-meter-fill').style.width = p.pct + '%';
    m.querySelector('.fd-meter-label').textContent = fmt(U('activitiesDone'), { done: p.done, total: p.total });
  }

  // ════════════════════════════════════════════════════════════
  //  BLOCKS
  // ════════════════════════════════════════════════════════════
  var TRACKED = { decoder: 1, mathframe: 1, mcq: 1, spr: 1, oddone: 1, classify: 1, desmos: 1, bank: 1, checklist: 1, reveal: 0 };
  var R = {};

  function block(b) {
    var fn = R[b.type];
    if (!fn) { console.warn('[foundation] unknown block type', b.type); return h('<div></div>'); }
    var node = fn(b);
    if (b.id) node.setAttribute('data-block', b.id);
    return node;
  }
  function doneBadge(b) { return b.id && TRACKED[b.type] ? '<span class="fd-done-badge"' + (isDone(b.id) ? '' : ' hidden') + '>' + esc(U('done')) + '</span>' : ''; }
  function showDone(node) { var x = node.querySelector('.fd-done-badge'); if (x) x.hidden = false; }

  // BLOCK: text — { type:'text', html }  (trusted lesson HTML; may hold \( math \))
  R.text = function (b) { return h('<div class="fd-text">' + T(b.html) + '</div>'); };

  // BLOCK: heading — { type:'heading', text, kicker? }
  R.heading = function (b) {
    return h('<div class="fd-h3">' + (b.kicker ? '<span class="fd-kicker">' + T(b.kicker) + '</span>' : '') + '<h3>' + T(b.text) + '</h3></div>');
  };

  // BLOCK: callout — { type:'callout', tone:'tip'|'warn'|'key'|'myth', title, html }
  R.callout = function (b) {
    return h('<aside class="fd-callout fd-' + (b.tone || 'tip') + '"><div class="fd-callout-title">' + T(b.title) + '</div><div class="fd-callout-body">' + T(b.html) + '</div></aside>');
  };

  // BLOCK: steps — { type:'steps', title?, items:[{ title, html }] }
  R.steps = function (b) {
    return h('<div class="fd-steps">' + (b.title ? '<div class="fd-steps-title">' + T(b.title) + '</div>' : '') + '<ol>' +
      b.items.map(function (it) { return '<li><b>' + T(it.title) + '</b>' + (it.html ? '<div>' + T(it.html) + '</div>' : '') + '</li>'; }).join('') + '</ol></div>');
  };

  // BLOCK: table — { type:'table', caption?, head:[…], rows:[[…]] }  (cells may be {en,vi})
  R.table = function (b) {
    return h('<div class="fd-table-wrap"><table class="fd-table">' + (b.caption ? '<caption>' + T(b.caption) + '</caption>' : '') +
      '<thead><tr>' + b.head.map(function (c) { return '<th>' + T(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + T(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>');
  };

  // BLOCK: dialogue — the inner-voice script used for the philosophies.
  //   { type:'dialogue', lines:[{ who:'panic'|'calm'|'note', html }] }
  R.dialogue = function (b) {
    return h('<div class="fd-dialogue">' + b.lines.map(function (l) {
      return '<div class="fd-line fd-' + (l.who || 'calm') + '">' + T(l.html) + '</div>';
    }).join('') + '</div>');
  };

  // BLOCK: reveal — worked example: shown problem, hidden solution.
  //   { type:'reveal', label?, problem, solution }
  R.reveal = function (b) {
    var n = h('<div class="fd-card fd-reveal"><div class="fd-card-kicker">' + esc(b.label ? T(b.label) : U('workedExample')) + '</div>' +
      '<div class="fd-problem">' + T(b.problem) + '</div>' +
      '<button type="button" class="fd-btn fd-btn-ghost">' + esc(U('showSolution')) + '</button>' +
      '<div class="fd-solution" hidden>' + T(b.solution) + '</div></div>');
    var btn = n.querySelector('button');
    btn.addEventListener('click', function () { n.querySelector('.fd-solution').hidden = false; btn.remove(); typeset(n); });
    return n;
  };

  // BLOCK: decoder — the "đại khái là" drill. One sentence at a time: the student writes their own gist,
  //   then compares with ours (keywords highlighted). Ends with a graded "whole text" question.
  //   { type:'decoder', id, title?, intro?, sentences:[{ text (EN, may contain <mark>), gist }],
  //     final:{ stem, choices:[EN], answer, explain } }
  R.decoder = function (b) {
    var n = h('<div class="fd-card fd-decoder">' + doneBadge(b) +
      '<div class="fd-card-kicker">' + esc(U('decoderKicker')) + '</div>' +
      (b.title ? '<h4>' + T(b.title) + '</h4>' : '') + (b.intro ? '<p class="fd-muted">' + T(b.intro) + '</p>' : '') +
      '<div class="fd-dec-text"></div><div class="fd-dec-final" hidden></div></div>');
    var textBox = n.querySelector('.fd-dec-text'), i = 0;
    function step() {
      if (i >= b.sentences.length) { final(); return; }
      var s = b.sentences[i], k = i;
      var row = h('<div class="fd-dec-row"><div class="fd-dec-num">' + esc(fmt(U('sentenceN'), { n: k + 1 })) + '</div>' +
        '<p class="fd-dec-sentence">' + s.text + '</p>' +
        '<label class="fd-dec-label">' + esc(U('yourGist')) + '<textarea rows="2" placeholder="' + esc(U('gistPlaceholder')) + '"></textarea></label>' +
        '<button type="button" class="fd-btn">' + esc(U('compareGist')) + '</button>' +
        '<div class="fd-dec-model" hidden><span class="fd-dec-model-label">' + esc(U('ourGist')) + '</span> ' + T(s.gist) + '</div></div>');
      textBox.appendChild(row);
      var btn = row.querySelector('button');
      btn.addEventListener('click', function () {
        row.querySelector('.fd-dec-model').hidden = false;
        row.classList.add('fd-dec-open'); btn.remove(); i++; step();
      });
    }
    function final() {
      var f = n.querySelector('.fd-dec-final'); f.hidden = false;
      f.appendChild(h('<div class="fd-dec-summary-title">' + esc(U('wholeText')) + '</div>'));
      f.appendChild(choiceQuestion({ id: b.id, stem: b.final.stem, choices: b.final.choices, answer: b.final.answer, explain: b.final.explain, english: true }, function () { showDone(n); }));
    }
    step();
    return n;
  };

  // BLOCK: mathframe — "Hỏi gì – Cho gì – Nối gì": three graded mini-steps, then the answer.
  //   { type:'mathframe', id, problem (EN, KaTeX), steps:[{ q, choices:[…], answer, explain }], final:{ type:'spr'|'mcq', … } }
  R.mathframe = function (b) {
    var n = h('<div class="fd-card fd-mathframe">' + doneBadge(b) +
      '<div class="fd-card-kicker">' + esc(U('frameKicker')) + '</div>' +
      '<div class="fd-problem fd-en" lang="en">' + T(b.problem) + '</div><div class="fd-frame-steps"></div></div>');
    var box = n.querySelector('.fd-frame-steps'), i = 0;
    var LBL = ['frameAsk', 'frameGiven', 'frameBridge'];
    function next() {
      if (i < b.steps.length) {
        var s = b.steps[i], wrap = h('<div class="fd-frame-step"><div class="fd-frame-tag">' + esc(U(LBL[i] || 'frameStep')) + '</div></div>');
        wrap.appendChild(choiceQuestion({ stem: s.q, choices: s.choices, answer: s.answer, explain: s.explain, compact: true }, function () { i++; next(); }));
        box.appendChild(wrap); typeset(wrap);
      } else {
        var wrapF = h('<div class="fd-frame-step"><div class="fd-frame-tag">' + esc(U('frameSolve')) + '</div></div>');
        var f = b.final, q = { id: b.id, stem: f.stem || U('nowAnswer'), choices: f.choices, answer: f.answer, accept: f.accept, explain: f.explain };
        wrapF.appendChild(f.type === 'spr' ? sprQuestion(q, function () { showDone(n); }) : choiceQuestion(q, function () { showDone(n); }));
        box.appendChild(wrapF); typeset(wrapF);
      }
    }
    next(); typeset(n);
    return n;
  };

  // A multiple-choice question with instant feedback. Used by mcq, decoder, mathframe.
  //   q: { id?, stem, passage?, choices, answer, explain, english?, compact? }; onDone(correct)
  function choiceQuestion(q, onDone) {
    var en = q.english !== false && !q.compact;
    var n = h('<div class="fd-q' + (q.compact ? ' fd-q-compact' : '') + '">' +
      (q.passage ? '<div class="fd-passage fd-en" lang="en">' + T(q.passage) + '</div>' : '') +
      '<div class="fd-stem' + (en ? ' fd-en' : '') + '"' + (en ? ' lang="en"' : '') + '>' + T(q.stem) + '</div>' +
      '<div class="fd-choices" role="group">' + q.choices.map(function (c, k) {
        return '<button type="button" class="fd-choice" data-k="' + k + '"><span class="fd-letter">' + LETTERS[k] + '</span><span class="fd-choice-text' + (en ? ' fd-en' : '') + '">' + T(c) + '</span></button>';
      }).join('') + '</div><div class="fd-feedback" aria-live="polite" hidden></div></div>');
    var answered = false;
    $$('.fd-choice', n).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (answered) return;
        var k = +btn.getAttribute('data-k'), ok = k === q.answer;
        btn.classList.add(ok ? 'is-right' : 'is-wrong');
        if (!ok && !q.compact) { // let them try again once, then show the answer
          btn.disabled = true;
          if (n.getAttribute('data-tries') === '1') finish(false); else { n.setAttribute('data-tries', '1'); hint(); }
          return;
        }
        if (!ok) { btn.disabled = true; hint(); return; }
        finish(true);
      });
    });
    function hint() {
      var fb = n.querySelector('.fd-feedback'); fb.hidden = false; fb.className = 'fd-feedback fd-try';
      fb.innerHTML = esc(U('tryAgain'));
    }
    function finish(firstTry) {
      answered = true;
      $$('.fd-choice', n).forEach(function (x) { x.disabled = true; if (+x.getAttribute('data-k') === q.answer) x.classList.add('is-right'); });
      var fb = n.querySelector('.fd-feedback'); fb.hidden = false; fb.className = 'fd-feedback ' + (firstTry ? 'fd-ok' : 'fd-bad');
      fb.innerHTML = '<b>' + esc(firstTry ? U('correct') : fmt(U('answerIs'), { l: LETTERS[q.answer] })) + '</b> ' + T(q.explain);
      typeset(fb);
      if (q.id) markDone(q.id, firstTry);
      if (onDone) onDone(firstTry);
    }
    return n;
  }

  // Student-produced response (number). q: { id?, stem, accept:[strings], explain }
  function sprQuestion(q, onDone) {
    var n = h('<div class="fd-q"><div class="fd-stem fd-en" lang="en">' + T(q.stem) + '</div>' +
      '<div class="fd-spr"><input type="text" inputmode="decimal" autocomplete="off" aria-label="' + esc(U('yourAnswer')) + '" placeholder="' + esc(U('yourAnswer')) + '" />' +
      '<button type="button" class="fd-btn">' + esc(U('check')) + '</button></div><div class="fd-feedback" aria-live="polite" hidden></div></div>');
    var input = n.querySelector('input'), btn = n.querySelector('button'), tries = 0;
    function check() {
      var v = input.value.trim(); if (!v) return;
      var ok = matchesAnswer(v, q.accept);
      var fb = n.querySelector('.fd-feedback'); fb.hidden = false;
      if (!ok && tries === 0) { tries++; fb.className = 'fd-feedback fd-try'; fb.innerHTML = esc(U('tryAgain')); return; }
      input.disabled = true; btn.disabled = true;
      fb.className = 'fd-feedback ' + (ok ? 'fd-ok' : 'fd-bad');
      fb.innerHTML = '<b>' + esc(ok ? U('correct') : fmt(U('answerIsValue'), { v: q.accept[0] })) + '</b> ' + T(q.explain);
      typeset(fb);
      if (q.id) markDone(q.id, ok && tries === 0);
      if (onDone) onDone(ok);
    }
    btn.addEventListener('click', check);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    return n;
  }

  // "3/4", ".75", "0.75", "-2", "1,200" all compare by value; anything else compares as text.
  function numVal(s) {
    s = String(s).trim().replace(/\s+/g, '').replace(/,(?=\d{3}(\D|$))/g, '').replace(/^\+/, '');
    var m = /^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/.exec(s);
    if (m) { var d = parseFloat(m[2]); return d ? parseFloat(m[1]) / d : NaN; }
    return /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
  }
  function matchesAnswer(v, accept) {
    var x = numVal(v);
    return (accept || []).some(function (a) {
      var y = numVal(a);
      if (!isNaN(x) && !isNaN(y)) return Math.abs(x - y) < 1e-6 * Math.max(1, Math.abs(y));
      return String(a).trim().toLowerCase() === String(v).trim().toLowerCase();
    });
  }

  // BLOCK: mcq — { type:'mcq', id, passage?, stem, choices, answer, explain, english? }
  R.mcq = function (b) {
    var n = h('<div class="fd-card fd-mcq">' + doneBadge(b) + '<div class="fd-card-kicker">' + esc(b.kicker ? T(b.kicker) : U('tryIt')) + '</div></div>');
    n.appendChild(choiceQuestion(b, function () { showDone(n); }));
    typeset(n);
    return n;
  };

  // BLOCK: spr — { type:'spr', id, stem, accept:[…], explain }
  R.spr = function (b) {
    var n = h('<div class="fd-card fd-mcq">' + doneBadge(b) + '<div class="fd-card-kicker">' + esc(b.kicker ? T(b.kicker) : U('tryIt')) + '</div></div>');
    n.appendChild(sprQuestion(b, function () { showDone(n); }));
    typeset(n);
    return n;
  };

  // BLOCK: oddone — Odd One Out (grammar). Click the choice that is different from the other three,
  //   then see whether it is the answer.  { type:'oddone', id, items:[{ stem?, choices, odd, answer, explain }] }
  R.oddone = function (b) {
    var n = h('<div class="fd-card fd-oddone">' + doneBadge(b) + '<div class="fd-card-kicker">' + esc(U('oddKicker')) + '</div>' +
      (b.intro ? '<p class="fd-muted">' + T(b.intro) + '</p>' : '') + '<div class="fd-odd-list"></div></div>');
    var list = n.querySelector('.fd-odd-list'), solved = 0;
    b.items.forEach(function (it, idx) {
      var row = h('<div class="fd-odd-item"><div class="fd-odd-num">' + (idx + 1) + '</div><div class="fd-odd-body">' +
        (it.stem ? '<div class="fd-stem fd-en" lang="en">' + T(it.stem) + '</div>' : '') +
        '<div class="fd-odd-choices">' + it.choices.map(function (c, k) {
          return '<button type="button" class="fd-chip" data-k="' + k + '"><span class="fd-letter">' + LETTERS[k] + '</span>' + esc(c) + '</button>';
        }).join('') + '</div><div class="fd-feedback" hidden></div></div></div>');
      $$('.fd-chip', row).forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (row.classList.contains('is-solved')) return;
          var k = +btn.getAttribute('data-k'), fb = row.querySelector('.fd-feedback');
          fb.hidden = false;
          if (k !== it.odd) { btn.classList.add('is-wrong'); btn.disabled = true; fb.className = 'fd-feedback fd-try'; fb.innerHTML = esc(U('notOdd')); return; }
          row.classList.add('is-solved'); btn.classList.add('is-odd');
          $$('.fd-chip', row).forEach(function (x) { x.disabled = true; if (+x.getAttribute('data-k') === it.answer) x.classList.add('is-right'); });
          fb.className = 'fd-feedback ' + (it.odd === it.answer ? 'fd-ok' : 'fd-warnfb');
          fb.innerHTML = '<b>' + esc(it.odd === it.answer ? U('oddIsAnswer') : U('oddNotAnswer')) + '</b> ' + T(it.explain);
          if (++solved === b.items.length) { markDone(b.id, true); showDone(n); }
        });
      });
      list.appendChild(row);
    });
    return n;
  };

  // BLOCK: classify — sort items into categories with a select box, then check all.
  //   { type:'classify', id, prompt, categories:[label], items:[{ text (EN), cat, explain? }] }
  R.classify = function (b) {
    var opts = '<option value="">' + esc(U('choose')) + '</option>' + b.categories.map(function (c, k) { return '<option value="' + k + '">' + esc(T(c)) + '</option>'; }).join('');
    var n = h('<div class="fd-card fd-classify">' + doneBadge(b) + '<div class="fd-card-kicker">' + esc(U('classifyKicker')) + '</div>' +
      '<p>' + T(b.prompt) + '</p><div class="fd-cls-list">' + b.items.map(function (it, k) {
        return '<div class="fd-cls-row" data-k="' + k + '"><div class="fd-cls-text fd-en" lang="en">' + T(it.text) + '</div><select aria-label="' + esc(U('choose')) + '">' + opts + '</select><div class="fd-cls-fb" hidden></div></div>';
      }).join('') + '</div><button type="button" class="fd-btn">' + esc(U('checkAll')) + '</button><div class="fd-feedback" hidden></div></div>');
    n.querySelector('.fd-btn').addEventListener('click', function () {
      var right = 0, empty = 0;
      $$('.fd-cls-row', n).forEach(function (row) {
        var it = b.items[+row.getAttribute('data-k')], sel = row.querySelector('select'), fb = row.querySelector('.fd-cls-fb');
        if (sel.value === '') { empty++; return; }
        var ok = +sel.value === it.cat; if (ok) right++;
        row.classList.toggle('is-right', ok); row.classList.toggle('is-wrong', !ok);
        fb.hidden = false; fb.innerHTML = (ok ? '✓ ' : '✗ ' + esc(T(b.categories[it.cat])) + '. ') + (it.explain ? T(it.explain) : '');
      });
      var fb = n.querySelector('.fd-feedback'); fb.hidden = false;
      if (empty) { fb.className = 'fd-feedback fd-try'; fb.textContent = U('fillAll'); return; }
      fb.className = 'fd-feedback ' + (right === b.items.length ? 'fd-ok' : 'fd-bad');
      fb.textContent = fmt(U('scoreLine'), { r: right, t: b.items.length });
      markDone(b.id, right); showDone(n);
    });
    return n;
  };

  // BLOCK: desmos — embedded Desmos with a mission and a numeric check.
  //   { type:'desmos', id, mission, expressions?:[latex], hint?, accept:[…], explain }
  R.desmos = function (b) {
    var n = h('<div class="fd-card fd-desmos">' + doneBadge(b) + '<div class="fd-card-kicker">' + esc(U('desmosKicker')) + '</div>' +
      '<div class="fd-mission">' + T(b.mission) + '</div>' +
      '<div class="fd-desmos-box"><button type="button" class="fd-btn fd-btn-ghost fd-desmos-open">' + esc(U('openDesmos')) + '</button></div>' +
      (b.hint ? '<details class="fd-hint"><summary>' + esc(U('hint')) + '</summary><div>' + T(b.hint) + '</div></details>' : '') + '</div>');
    var q = { id: b.id, stem: b.ask || U('desmosAnswer'), accept: b.accept, explain: b.explain };
    var ask = sprQuestion(q, function () { showDone(n); });
    ask.querySelector('.fd-stem').classList.remove('fd-en');
    n.appendChild(ask);
    n.querySelector('.fd-desmos-open').addEventListener('click', function () {
      var box = n.querySelector('.fd-desmos-box');
      box.innerHTML = '<div class="fd-muted">' + esc(U('loading')) + '</div>';
      loadScript(CFG.desmos).then(function () {
        box.innerHTML = ''; var el = document.createElement('div'); el.className = 'fd-desmos-calc'; box.appendChild(el);
        var calc = window.Desmos.GraphingCalculator(el, { keypad: true, expressions: true, settingsMenu: false, zoomButtons: true, border: false });
        (b.expressions || []).forEach(function (latex, k) { calc.setExpression({ id: 'e' + k, latex: latex }); });
      }).catch(function () {
        box.innerHTML = '<div class="fd-muted">' + U('desmosFailed') + '</div>';
      });
    });
    typeset(n);
    return n;
  };

  // BLOCK: checklist — end-of-day self check. { type:'checklist', id, items:[…] }
  R.checklist = function (b) {
    var saved = state.done[b.id] || {};
    var n = h('<div class="fd-card fd-checklist">' + doneBadge(b) + '<div class="fd-card-kicker">' + esc(U('checklistKicker')) + '</div><ul>' +
      b.items.map(function (it, k) { return '<li><label><input type="checkbox" data-k="' + k + '"' + (saved[k] ? ' checked' : '') + '> <span>' + T(it) + '</span></label></li>'; }).join('') + '</ul></div>');
    $$('input', n).forEach(function (c) {
      c.addEventListener('change', function () {
        var v = {}; $$('input', n).forEach(function (x) { if (x.checked) v[x.getAttribute('data-k')] = 1; });
        if (Object.keys(v).length === b.items.length) { markDone(b.id, v); showDone(n); }
        else { state.done[b.id] = v; if (Object.keys(v).length === 0) delete state.done[b.id]; save(); refreshDayMeter(); }
      });
    });
    return n;
  };

  // BLOCK: bank — a practice set of real questions from the SATLab banks, by id.
  //   { type:'bank', id, kind:'rw'|'math', ids:[…], fallback?:{ skill, count }, title? }
  //   Missing ids are replaced from the same skill (Easy first) so the set never comes up short.
  R.bank = function (b) {
    var n = h('<div class="fd-card fd-bank">' + doneBadge(b) +
      '<div class="fd-card-kicker">' + esc(b.kind === 'math' ? U('bankMath') : U('bankRW')) + '</div>' +
      '<h4>' + T(b.title || (b.kind === 'math' ? U('bankMathTitle') : U('bankRWTitle'))) + '</h4>' +
      '<p class="fd-muted">' + esc(fmt(U('bankIntro'), { n: b.ids.length })) + '</p>' +
      (isDone(b.id) && typeof state.done[b.id] === 'number' ? '<p class="fd-bank-last">' + esc(fmt(U('lastScore'), { r: state.done[b.id], t: b.ids.length })) + '</p>' : '') +
      '<button type="button" class="fd-btn">' + esc(isDone(b.id) ? U('practiceAgain') : U('startPractice')) + '</button><div class="fd-bank-body"></div></div>');
    n.querySelector('.fd-btn').addEventListener('click', function () {
      var btn = this; btn.disabled = true; btn.textContent = U('loadingBank');
      (b.kind === 'math' ? loadAll(CFG.mathBank) : loadAll(CFG.rwBank)).then(function () {
        btn.remove();
        var last = n.querySelector('.fd-bank-last'); if (last) last.remove();
        var qs = b.kind === 'math' ? pickMath(b) : pickRW(b);
        if (!qs.length) { n.querySelector('.fd-bank-body').innerHTML = '<p class="fd-muted">' + esc(U('bankMissing')) + '</p>'; return; }
        n.querySelector('.fd-muted').textContent = fmt(U('bankIntro'), { n: qs.length });
        runSet(n.querySelector('.fd-bank-body'), b, qs, function (score) { markDone(b.id, score); showDone(n); });
      }).catch(function () {
        btn.disabled = false; btn.textContent = U('retry');
        n.querySelector('.fd-bank-body').innerHTML = '<p class="fd-muted">' + esc(U('bankLoadFailed')) + '</p>';
      });
    });
    return n;
  };

  // ── Bank lookups ──
  var rwIndex = null, mathIndex = null;
  function rwAll() {
    if (rwIndex) return rwIndex;
    rwIndex = { byId: {}, list: [] };
    if (typeof QUESTION_BANK === 'undefined') return rwIndex;
    Object.keys(QUESTION_BANK).forEach(function (k) {
      QUESTION_BANK[k].forEach(function (q) { if (!rwIndex.byId[q.id]) { rwIndex.byId[q.id] = q; rwIndex.list.push(q); } });
    });
    return rwIndex;
  }
  function mathAll() {
    if (mathIndex) return mathIndex;
    mathIndex = { byId: {}, list: [] };
    if (typeof MATH_MODULES === 'undefined') return mathIndex;
    Object.keys(MATH_MODULES).forEach(function (k) {
      MATH_MODULES[k].forEach(function (q) { if (!mathIndex.byId[q.id]) { mathIndex.byId[q.id] = q; mathIndex.list.push(q); } });
    });
    return mathIndex;
  }
  var RANK = { Easy: 0, Medium: 1, Hard: 2, 'Extremely Hard': 3 };
  function fill(found, ix, b, okFn) {
    if (found.length >= b.ids.length || !b.fallback) return found;
    var have = {}; found.forEach(function (q) { have[q.id] = 1; });
    var extra = ix.list.filter(function (q) { return q.skill === b.fallback.skill && !have[q.id] && okFn(q); })
      .sort(function (x, y) { return (RANK[x.difficulty] || 0) - (RANK[y.difficulty] || 0); });
    return found.concat(extra.slice(0, b.ids.length - found.length));
  }
  function rwUsable(q) { return !(q.passage_lines || []).some(function (l) { return l.type === 'chart' || l.type === 'table'; }) && !/\[Graph/i.test(q.passage || ''); }
  function pickRW(b) {
    var ix = rwAll();
    var found = b.ids.map(function (id) { return ix.byId[id]; }).filter(Boolean);
    found = fill(found, ix, b, rwUsable);
    return found.map(function (q) { var c = JSON.parse(JSON.stringify(q)); if (window.RWFix && RWFix.apply) RWFix.apply(c); return c; });
  }
  function pickMath(b) {
    var ix = mathAll();
    var found = b.ids.map(function (id) { return ix.byId[id]; }).filter(Boolean);
    return fill(found, ix, b, function () { return true; });
  }

  // ── Running a practice set: one question at a time ──
  function runSet(box, b, qs, onFinish) {
    var i = 0, right = 0;
    function show() {
      box.innerHTML = '';
      if (i >= qs.length) {
        var pct = Math.round(100 * right / qs.length);
        box.appendChild(h('<div class="fd-set-done"><div class="fd-big">' + right + '/' + qs.length + '</div><p>' + T(pct >= 80 ? U('setGreat') : pct >= 50 ? U('setOk') : U('setLow')) + '</p>' +
          '<button type="button" class="fd-btn fd-btn-ghost">' + esc(U('practiceAgain')) + '</button></div>'));
        box.querySelector('button').addEventListener('click', function () { i = 0; right = 0; show(); });
        onFinish(right);
        return;
      }
      var q = qs[i];
      var head = h('<div class="fd-set-head"><span>' + esc(fmt(U('questionNofM'), { n: i + 1, m: qs.length })) + '</span><span class="fd-diff">' + esc(q.difficulty || '') + '</span></div>');
      box.appendChild(head);
      var card = b.kind === 'math' ? mathCard(q) : rwCard(q);
      box.appendChild(card.node);
      card.onAnswer = function (ok) {
        state.bank[q.id] = ok; save(); if (ok) right++;
        var nx = h('<button type="button" class="fd-btn fd-next">' + esc(i === qs.length - 1 ? U('seeScore') : U('next')) + '</button>');
        nx.addEventListener('click', function () { i++; show(); box.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
        card.node.appendChild(nx);
      };
    }
    show();
  }

  // Reading & Writing question from questionbank.js
  function rwPassageHTML(q) {
    var lines = (q.passage_lines || []).filter(function (l) { return l.type === 'line' || l.type === 'blank' || l.type === 'text'; });
    var raw = String(q.passage || '');
    if (!lines.length) return '<p>' + esc(raw) + '</p>';
    var notes = /following notes/i.test(raw), html = [], para = [];
    function flush() { if (para.length) { html.push('<p>' + esc(para.join(' ')) + '</p>'); para = []; } }
    var poem = !notes && lines.filter(function (l) { return l.type === 'line' && l.indent > 0; }).length >= 3;
    if (notes) {
      var items = [];
      lines.forEach(function (l) { if (l.type !== 'line') return; if (l.indent > 0) items.push(l.text); else { flush(); para.push(l.text); } });
      // the first unindented line is the intro; continuation lines of a note have indent 0 too, so join short tails
      flush(); html.push('<ul class="fd-notes">' + items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>');
      return html.join('');
    }
    if (poem) {
      return '<div class="fd-poem">' + lines.map(function (l) { return l.type === 'blank' ? '<br>' : '<span class="fd-pl" style="padding-left:' + (l.indent || 0) * 0.5 + 'em">' + esc(l.text) + '</span>'; }).join('') + '</div>';
    }
    lines.forEach(function (l) {
      if (l.type === 'blank') { if (para.length && /[.!?”"’)]$/.test(para[para.length - 1])) flush(); return; }
      var t = l.text || '';
      if (/^Text [12]$/.test(t.trim())) { flush(); html.push('<div class="fd-textlabel">' + esc(t) + '</div>'); return; }
      para.push(t);
    });
    flush();
    return html.join('');
  }
  function underline(html, q) {
    var segs = q.underline_segments || (q.underline ? [q.underline] : []), missing = [];
    segs.forEach(function (s) {
      var e = esc(s); var at = html.indexOf(e);
      if (at < 0) { // try with collapsed spaces
        var flat = html.replace(/\s+/g, ' '); at = flat.indexOf(e.replace(/\s+/g, ' '));
        if (at >= 0) { html = flat; e = e.replace(/\s+/g, ' '); }
      }
      if (at >= 0) html = html.slice(0, at) + '<u>' + e + '</u>' + html.slice(at + e.length); else missing.push(s);
    });
    if (missing.length) html += '<p class="fd-muted">' + esc(U('underlinedPart')) + ' “' + esc(missing.join(' … ')) + '”</p>';
    return html;
  }
  function rwCard(q) {
    var card = { node: null, onAnswer: null };
    var n = h('<div class="fd-q fd-bankq">' +
      '<div class="fd-passage fd-en" lang="en">' + underline(rwPassageHTML(q), q) + '</div>' +
      '<div class="fd-stem fd-en" lang="en">' + esc(q.question) + '</div>' +
      '<div class="fd-choices">' + q.choices.map(function (c, k) {
        return '<button type="button" class="fd-choice" data-k="' + k + '"><span class="fd-letter">' + LETTERS[k] + '</span><span class="fd-choice-text fd-en">' + esc(c) + '</span></button>';
      }).join('') + '</div><div class="fd-feedback" hidden></div></div>');
    $$('.fd-choice', n).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (n.classList.contains('is-answered')) return;
        n.classList.add('is-answered');
        var k = +btn.getAttribute('data-k'), ok = k === q.answer;
        $$('.fd-choice', n).forEach(function (x) { x.disabled = true; var kk = +x.getAttribute('data-k'); if (kk === q.answer) x.classList.add('is-right'); });
        if (!ok) btn.classList.add('is-wrong');
        var fb = n.querySelector('.fd-feedback'); fb.hidden = false; fb.className = 'fd-feedback ' + (ok ? 'fd-ok' : 'fd-bad');
        fb.innerHTML = '<b>' + esc(ok ? U('correct') : fmt(U('answerIs'), { l: LETTERS[q.answer] })) + '</b>' +
          (q.rationale ? '<details class="fd-rationale"' + (ok ? '' : ' open') + '><summary>' + esc(U('explanation')) + '</summary><div class="fd-en" lang="en">' + esc(q.rationale) + '</div></details>' : '');
        if (card.onAnswer) card.onAnswer(ok);
      });
    });
    card.node = n;
    return card;
  }

  // Math question from math_modules.js (+ math_text.js via MathText, else the original image)
  function mathCard(q) {
    var card = { node: null, onAnswer: null };
    var n = h('<div class="fd-q fd-bankq fd-mathq"><div class="fd-mq-body"></div><div class="fd-mq-answer"></div><div class="fd-feedback" hidden></div></div>');
    var body = n.querySelector('.fd-mq-body'), ans = n.querySelector('.fd-mq-answer'), asText = false;
    function draw() {
      var e = window.MathText ? (window.MathText.use(q)) : null;
      asText = !!e;
      if (e) {
        body.innerHTML = '<div class="mt-stem">' + window.MathText.stemHTML(e, q.page) + '</div>';
      } else {
        body.innerHTML = '<img class="fd-mq-img" src="' + esc(CFG.mathImg(q.page)) + '" alt="' + esc(U('questionImage')) + '" />';
      }
      ans.innerHTML = '';
      if (q.is_mc) {
        ans.innerHTML = '<div class="fd-choices">' + LETTERS.map(function (L, k) {
          var txt = e && e.choices ? '<span class="fd-choice-text mt-ch">' + window.MathText.choiceHTML(e.choices[k], q.page) + '</span>' : '';
          return '<button type="button" class="fd-choice" data-k="' + k + '"><span class="fd-letter">' + L + '</span>' + txt + '</button>';
        }).join('') + '</div>';
        $$('.fd-choice', ans).forEach(function (btn) { btn.addEventListener('click', function () { grade(+btn.getAttribute('data-k') === q.answer_idx, btn); }); });
      } else {
        ans.innerHTML = '<div class="fd-spr"><input type="text" inputmode="decimal" autocomplete="off" placeholder="' + esc(U('yourAnswer')) + '" /><button type="button" class="fd-btn">' + esc(U('check')) + '</button></div>';
        var inp = ans.querySelector('input');
        var go = function () { if (inp.value.trim()) grade(matchesAnswer(inp.value, String(q.answer_raw || '').split(',')), null, inp.value); };
        ans.querySelector('button').addEventListener('click', go);
        inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') go(); });
      }
      if (e && !window.MathText.typeset(n, q.page)) draw(); // fell back to the image
    }
    function grade(ok, btn) {
      if (n.classList.contains('is-answered')) return;
      n.classList.add('is-answered');
      $$('.fd-choice', ans).forEach(function (x) { x.disabled = true; if (+x.getAttribute('data-k') === q.answer_idx) x.classList.add('is-right'); });
      if (btn && !ok) btn.classList.add('is-wrong');
      $$('input,button', ans).forEach(function (x) { x.disabled = true; });
      var right = q.is_mc ? LETTERS[q.answer_idx] : String(q.answer_raw || '').split(',')[0].trim();
      var ex = typeof MATH_EXPLAIN !== 'undefined' ? (MATH_EXPLAIN[String(q.page)] || MATH_EXPLAIN[q.id]) : '';
      var fb = n.querySelector('.fd-feedback'); fb.hidden = false; fb.className = 'fd-feedback ' + (ok ? 'fd-ok' : 'fd-bad');
      fb.innerHTML = '<b>' + esc(ok ? U('correct') : (q.is_mc ? fmt(U('answerIs'), { l: right }) : fmt(U('answerIsValue'), { v: right }))) + '</b>' +
        (ex ? '<details class="fd-rationale"' + (ok ? '' : ' open') + '><summary>' + esc(U('explanation')) + '</summary><div class="fd-en" lang="en">' + esc(ex) + '</div></details>' : '');
      if (card.onAnswer) card.onAnswer(ok);
    }
    draw();
    if (window.MathText && window.MathText.status === 'loading') window.MathText.onChange(function (p) { if (p == null && !n.classList.contains('is-answered')) draw(); });
    card.node = n;
    return card;
  }

  // ════════════════════════════════════════════════════════════
  //  VIEWS
  // ════════════════════════════════════════════════════════════
  var current = { day: null };
  // helpers shared with foundation/tour.js
  var kit = { T: T, U: U, esc: esc, h: h, $: $, $$: $$, fmt: fmt, typeset: typeset, save: save, matches: matchesAnswer, LETTERS: LETTERS,
    lang: function () { return lang; }, get state() { return state; } };
  var app;

  function langSwitch() {
    return '<div class="fd-lang" role="group" aria-label="Language">' +
      ['en', 'vi'].map(function (l) { return '<button type="button" data-lang="' + l + '" class="' + (l === lang ? 'is-on' : '') + '">' + (l === 'en' ? 'English' : 'Tiếng Việt') + '</button>'; }).join('') + '</div>';
  }
  function wireLang(root) {
    $$('.fd-lang button', root).forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  }
  function setLang(l) {
    lang = l; state.lang = l; save();
    document.documentElement.lang = l === 'vi' ? 'vi' : 'en';
    route();
  }

  function langGate() {
    var g = h('<div class="fd-gate" role="dialog" aria-modal="true" aria-labelledby="fd-gate-title"><div class="fd-gate-box">' +
      '<img class="fd-gate-mark" src="brand/satlab-icon.svg" alt="" width="44" height="44" onerror="this.remove()" />' +
      '<h2 id="fd-gate-title">SATLab Foundation</h2>' +
      '<p>Choose your language · Chọn ngôn ngữ</p>' +
      '<div class="fd-gate-btns"><button type="button" data-lang="en">English</button><button type="button" data-lang="vi">Tiếng Việt</button></div>' +
      '<p class="fd-gate-note">You can switch any time · Bạn có thể đổi bất cứ lúc nào</p></div></div>');
    $$('button', g).forEach(function (b) { b.addEventListener('click', function () { g.remove(); setLang(b.getAttribute('data-lang')); }); });
    document.body.appendChild(g);
    g.querySelector('button').focus();
  }

  function header(crumbs) {
    return '<header class="site-header"><div class="logo" onclick="window.location.href=\'index.html\'">' +
      '<img class="mark on-dark" src="brand/satlab-icon-white.svg" alt="" width="36" height="36" /><img class="wm on-light" src="brand/satlab-wordmark.svg" alt="SATLab" width="70" height="22" /><img class="wm on-dark" src="brand/satlab-wordmark-white.svg" alt="SATLab" width="70" height="22" /></div>' +
      '<div class="hdr-right"><div class="breadcrumb">' + crumbs + '</div>' + langSwitch() + '</div></header>';
  }
  function footer() {
    return '<footer class="site-footer"><div class="footer-copy"><img class="wm on-light" src="brand/satlab-wordmark.svg" alt="SATLab" width="54" height="17" /><img class="wm on-dark" src="brand/satlab-wordmark-white.svg" alt="SATLab" width="54" height="17" /><span>2025–2026</span></div><div class="footer-note">Not affiliated with College Board</div></footer>';
  }

  function nextDayToDo() {
    var days = window.FOUNDATION_DAYS || [];
    for (var k = 0; k < days.length; k++) if (!state.days[days[k].n]) return days[k];
    return null;
  }

  function renderHome() {
    current.day = null;
    var I = window.FOUNDATION_INTRO, days = window.FOUNDATION_DAYS || [];
    var finished = days.filter(function (d) { return state.days[d.n]; }).length, nxt = nextDayToDo();
    var fresh = !finished && !state.trial && !!window.FOUNDATION_TOUR;
    var TL = function (k) { return window.FOUNDATION_TOUR ? T(window.FOUNDATION_TOUR.labels[k]) : k; };
    var page = h('<div class="page fd-page">' + header('<span class="crumb" onclick="window.location.href=\'index.html\'">' + esc(U('home')) + '</span><span class="sep">/</span><span class="cur">SATLab Foundation</span>') +
      '<div class="hero fd-hero"><span class="fd-eyebrow">' + esc(U('eyebrow')) + '</span><h1 class="hero-title">SATLab Foundation</h1>' +
      '<p class="hero-sub">' + (fresh || window.FOUNDATION_TOUR ? esc(TL('heroSub')) : T(I.tagline)) + '</p>' +
      (fresh
        ? '<div class="fd-hero-row"><a class="btn-primary fd-cta" href="#tour">' + esc(TL('startHere')) + ' →</a><a class="btn-secondary fd-cta" href="#day-1">' + esc(TL('skipToDay1')) + '</a></div>'
        : '<div class="fd-hero-row"><a class="btn-primary fd-cta" href="#day-' + (nxt ? nxt.n : 1) + '">' + esc(finished ? (nxt ? fmt(U('continueDay'), { n: nxt.n }) : U('reviewCourse')) : U('startDay1')) + '</a>' +
          '<a class="btn-secondary fd-cta" href="#tour">' + esc(U('whatIsSat')) + '</a></div>') +
      '<div class="fd-meter fd-meter-home"><div class="fd-meter-track"><div class="fd-meter-fill" style="width:' + (days.length ? Math.round(100 * finished / days.length) : 0) + '%"></div></div><span class="fd-meter-label">' + esc(fmt(U('daysDone'), { done: finished, total: days.length })) + '</span></div></div>' +
      '<main class="content fd-content"></main>' + footer() + '</div>');
    var main = page.querySelector('main');

    // 1-2. Slides + 10-question trial with Labi (foundation/tour.js). Falls back to the long intro if missing.
    var toured = window.FoundationTour && window.FoundationTour.render(main, kit);
    if (!toured) {
      var s1 = section('about', I.about.kicker, I.about.title);
      I.about.blocks.forEach(function (b) { s1.appendChild(block(b)); });
      main.appendChild(s1);
    }

    // 4. Course map
    var s4 = section('course', I.course.kicker, I.course.title);
    I.course.blocks.forEach(function (b) { s4.appendChild(block(b)); });
    var list = h('<div class="tests-list fd-daylist"></div>');
    days.forEach(function (d) {
      var p = dayProgress(d);
      list.appendChild(h('<a class="test-row fd-dayrow' + (p.finished ? ' is-finished' : '') + '" href="#day-' + d.n + '">' +
        '<span class="test-idx">' + esc(fmt(U('dayN'), { n: d.n })) + '</span>' +
        '<div class="test-info"><div class="test-name">' + T(d.title) + '</div><div class="test-detail">' + T(d.summary) + '</div>' +
        '<div class="fd-tags"><span class="fd-tag">' + esc(fmt(U('minutes'), { m: d.minutes })) + '</span></div></div>' +
        '<div class="test-right"><span class="fd-status">' + esc(p.finished ? U('finished') : p.done ? p.pct + '%' : '') + '</span><span class="test-arrow"></span></div></a>'));
    });
    s4.appendChild(list);
    main.appendChild(s4);

    // 3. Library: the full philosophies (with their exercises) and every fun fact, folded away
    var lib = h('<section class="fd-section fd-library" id="library"><details' + (toured ? '' : ' open') + '><summary>' + esc(toured ? window.FoundationTour.label('library') : I.philosophy.title.en || '') + '</summary><div class="fd-library-body"></div></details></section>');
    var lb = lib.querySelector('.fd-library-body');
    var s3 = section('philosophy', I.philosophy.kicker, I.philosophy.title);
    I.philosophy.blocks.forEach(function (b) { s3.appendChild(block(b)); });
    lb.appendChild(s3);
    var s2 = section('facts', I.facts.kicker, I.facts.title);
    var grid = h('<div class="fd-facts"></div>');
    I.facts.items.forEach(function (f) {
      grid.appendChild(h('<article class="fd-fact"><div class="fd-fact-num">' + esc(f.big) + '</div><h4>' + T(f.title) + '</h4><p>' + T(f.text) + '</p>' +
        (f.src ? '<div class="fd-src">' + f.src.map(function (s) { return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>'; }).join(' · ') + '</div>' : '') + '</article>'));
    });
    s2.appendChild(grid);
    if (I.facts.note) s2.appendChild(h('<p class="fd-muted fd-small">' + T(I.facts.note) + '</p>'));
    lb.appendChild(s2);
    main.appendChild(lib);

    app.innerHTML = ''; app.appendChild(page);
    wireLang(page); typeset(page);
    if (location.hash && location.hash.length > 1 && location.hash.indexOf('#day-') !== 0) {
      var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView();
    } else window.scrollTo(0, 0);
  }

  function section(id, kicker, title) {
    return h('<section class="fd-section" id="' + id + '"><span class="fd-kicker">' + T(kicker) + '</span><h2 class="fd-h2">' + T(title) + '</h2></section>');
  }

  function renderDay(n) {
    var days = window.FOUNDATION_DAYS || [], d = days.filter(function (x) { return x.n === n; })[0];
    if (!d) { location.hash = ''; return; }
    current.day = d;
    if (window.FoundationTour) window.FoundationTour.stop();
    var k = days.indexOf(d), prev = days[k - 1], next = days[k + 1];
    var page = h('<div class="page fd-page">' + header('<span class="crumb" onclick="window.location.href=\'index.html\'">' + esc(U('home')) + '</span><span class="sep">/</span><a class="crumb" href="#">SATLab Foundation</a><span class="sep">/</span><span class="cur">' + esc(fmt(U('dayN'), { n: d.n })) + '</span>') +
      '<div class="hero fd-hero fd-dayhero"><span class="fd-eyebrow">' + esc(fmt(U('dayNofM'), { n: d.n, m: days.length })) + ' · ' + esc(fmt(U('minutes'), { m: d.minutes })) + '</span>' +
      '<h1 class="hero-title">' + T(d.title) + '</h1><p class="hero-sub">' + T(d.summary) + '</p>' +
      '<nav class="fd-partnav">' + d.parts.map(function (p) { return '<a href="#day-' + d.n + '/' + p.key + '" data-part="' + p.key + '">' + T(p.title) + '</a>'; }).join('') + '</nav>' +
      '<div class="fd-meter" id="fd-day-meter"><div class="fd-meter-track"><div class="fd-meter-fill"></div></div><span class="fd-meter-label"></span></div></div>' +
      '<main class="content fd-content"></main>' + footer() + '</div>');
    var main = page.querySelector('main');
    d.parts.forEach(function (p) {
      var s = h('<section class="fd-section fd-part fd-part-' + (p.kind || p.key) + '" id="part-' + p.key + '"><span class="fd-kicker">' + T(p.kicker || '') + '</span><h2 class="fd-h2">' + T(p.title) + '</h2></section>');
      p.blocks.forEach(function (b) { s.appendChild(block(b)); });
      main.appendChild(s);
    });
    var fin = h('<section class="fd-finish"><button type="button" class="btn-primary fd-cta">' + esc(state.days[d.n] ? U('dayFinishedAgain') : U('finishDay')) + '</button>' +
      '<div class="fd-dnav">' + (prev ? '<a class="btn-secondary" href="#day-' + prev.n + '">← ' + esc(fmt(U('dayN'), { n: prev.n })) + '</a>' : '<span></span>') +
      '<a class="btn-secondary" href="#">' + esc(U('allDays')) + '</a>' +
      (next ? '<a class="btn-secondary" href="#day-' + next.n + '">' + esc(fmt(U('dayN'), { n: next.n })) + ' →</a>' : '<span></span>') + '</div></section>');
    fin.querySelector('button').addEventListener('click', function () {
      state.days[d.n] = new Date().toISOString().slice(0, 10); save();
      this.textContent = U('dayFinishedAgain');
      var msg = h('<p class="fd-finish-msg">' + esc(next ? fmt(U('dayFinishedMsg'), { n: next.n }) : U('courseFinishedMsg')) + '</p>');
      var old = fin.querySelector('.fd-finish-msg'); if (old) old.remove();
      fin.insertBefore(msg, fin.querySelector('.fd-dnav'));
    });
    main.appendChild(fin);
    app.innerHTML = ''; app.appendChild(page);
    wireLang(page); refreshDayMeter(); typeset(page);
    // part links scroll without leaving the day
    $$('.fd-partnav a', page).forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); var t = document.getElementById('part-' + a.getAttribute('data-part')); if (t) t.scrollIntoView({ behavior: 'smooth' }); });
    });
    var sub = (location.hash.split('/')[1] || '');
    var target = sub && document.getElementById('part-' + sub);
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }

  function route() {
    document.documentElement.lang = lang === 'vi' ? 'vi' : 'en';
    var m = /^#day-(\d+)/.exec(location.hash);
    document.title = (m ? fmt(U('dayN'), { n: m[1] }) + ' — ' : '') + 'SATLab Foundation — SATLab';
    if (m) renderDay(+m[1]); else renderHome();
  }

  // Expose a tiny API for debugging and for other pages (e.g. a home-page card showing progress).
  window.Foundation = {
    progress: function () { var days = window.FOUNDATION_DAYS || []; return { finished: days.filter(function (d) { return state.days[d.n]; }).length, total: days.length }; },
    reset: function () { localStorage.removeItem(CFG.storeKey); location.reload(); },
    _matches: matchesAnswer
  };

  document.addEventListener('DOMContentLoaded', function () {
    app = document.getElementById('fd-app');
    window.addEventListener('hashchange', route);
    if (!lang) { lang = (navigator.language || '').toLowerCase().indexOf('vi') === 0 ? 'vi' : 'en'; route(); langGate(); }
    else route();
  });
})();
