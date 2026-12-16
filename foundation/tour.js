/* ==========================================================================
   SATLAB Foundation: landing tour (slides) + 10-question trial with Labi.
   Content: foundation/content/tour.js (window.FOUNDATION_TOUR)
   Coach:   foundation/labi.js        (window.Labi)
   Called by foundation.js -> renderHome() through window.FoundationTour.render(main, kit).
   Saves the last trial result in the Foundation state as state.trial.
   ========================================================================== */
(function () {
  'use strict';
  var C, K;                       // content, helper kit from foundation.js
  var slideIdx = 0, tabIdx = 0;   // kept across re-renders (language switch, hash links)
  var run = { stage: 'intro', i: 0, picks: [] }; // trial progress, kept across re-renders
  var coaches = [];

  function L(key, o) { var s = K.T(C.labels[key]); return o ? K.fmt(s, o) : s; }
  function labelsFor() {
    return { replay: L('replay'), voiceOn: L('voiceOn'), voiceOff: L('voiceOff'), noVoice: L('noVoice'), noVoiceLong: L('noVoiceLong') };
  }
  function newCoach(size) { var c = window.Labi.coach({ size: size, lang: K.lang(), labels: labelsFor() }); coaches.push(c); return c; }
  function stopAll() { coaches.forEach(function (c) { c.stop(); }); coaches = []; }
  function pick(arr, i) { return arr[i % arr.length]; }

  // ------------------------------------------------------------------ slides
  function renderTour(main) {
    var S = C.slides;
    var sec = K.h('<section class="fd-section tr-section" id="tour"><span class="fd-kicker">' + K.esc(L('tourKicker')) + '</span>' +
      '<div class="tr-deck" tabindex="-1"><div class="tr-coachrow"></div><div class="tr-stage"></div>' +
      '<div class="tr-nav"><button type="button" class="btn-secondary tr-prev">← ' + K.esc(L('back')) + '</button>' +
      '<div class="tr-dots" role="tablist">' + S.map(function (s, k) { return '<button type="button" class="tr-dot" role="tab" aria-label="' + K.esc(L('slideOf', { n: k + 1, m: S.length })) + '" data-k="' + k + '"></button>'; }).join('') + '</div>' +
      '<button type="button" class="btn-primary tr-next"></button></div></div></section>');
    var coach = newCoach('sm');
    sec.querySelector('.tr-coachrow').appendChild(coach.el);
    var stage = sec.querySelector('.tr-stage'), prev = sec.querySelector('.tr-prev'), next = sec.querySelector('.tr-next');

    function show(i, speak) {
      slideIdx = Math.max(0, Math.min(S.length - 1, i));
      var s = S[slideIdx];
      var body = s.tabs ? tabsHTML(s) : K.T(s.html);
      stage.innerHTML = '<div class="tr-slide tr-slide-' + s.key + '"><span class="tr-count">' + K.esc(L('slideOf', { n: slideIdx + 1, m: S.length })) + '</span>' +
        '<h2 class="fd-h2">' + K.T(s.title) + '</h2>' + body + '</div>';
      if (s.tabs) wireTabs(stage, s, coach);
      K.$$('.tr-dot', sec).forEach(function (d, k) { d.classList.toggle('is-on', k === slideIdx); d.setAttribute('aria-selected', k === slideIdx ? 'true' : 'false'); });
      prev.disabled = slideIdx === 0;
      next.textContent = slideIdx === S.length - 1 ? L('tryNow') + ' →' : L('next') + ' →';
      coach.say(K.T(s.labi), { mood: slideIdx === 0 ? 'happy' : 'explain', silent: !speak });
    }
    prev.addEventListener('click', function () { show(slideIdx - 1, true); });
    next.addEventListener('click', function () {
      if (slideIdx < S.length - 1) { show(slideIdx + 1, true); return; }
      coach.stop();
      var t = document.getElementById('trial'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (window.FoundationTour._trialIntro) window.FoundationTour._trialIntro(true);
    });
    K.$$('.tr-dot', sec).forEach(function (d) { d.addEventListener('click', function () { show(+d.getAttribute('data-k'), true); }); });
    sec.querySelector('.tr-deck').addEventListener('keydown', function (e) {
      if (e.target.closest('input,textarea')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); if (slideIdx < S.length - 1) show(slideIdx + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(slideIdx - 1, true); }
    });
    show(slideIdx, false);
    main.appendChild(sec);
  }

  function tabsHTML(s) {
    return '<div class="tr-tabs" role="tablist">' + s.tabs.map(function (t, k) {
      return '<button type="button" role="tab" class="tr-tab" data-k="' + k + '"><span class="tr-tabn">' + (k + 1) + '</span>' + K.esc(K.T(t.label)) + '</button>';
    }).join('') + '</div><div class="tr-panel" role="tabpanel"></div>';
  }
  function wireTabs(root, s, coach) {
    var panel = root.querySelector('.tr-panel');
    function open(k, speak) {
      tabIdx = k;
      K.$$('.tr-tab', root).forEach(function (b, j) { b.classList.toggle('is-on', j === k); b.setAttribute('aria-selected', j === k ? 'true' : 'false'); });
      panel.innerHTML = K.T(s.tabs[k].html);
      if (speak) { var p = panel.querySelector('p'); coach.say('<b>' + K.esc(K.T(s.tabs[k].label)) + '.</b> ' + (p ? p.innerHTML : ''), { mood: 'explain' }); }
    }
    K.$$('.tr-tab', root).forEach(function (b) { b.addEventListener('click', function () { open(+b.getAttribute('data-k'), true); }); });
    open(tabIdx, false);
  }

  // ------------------------------------------------------------------ trial
  function renderTrial(main) {
    var Q = C.questions;
    var sec = K.h('<section class="fd-section tr-section" id="trial"><span class="fd-kicker">' + K.esc(L('trialKicker')) + '</span>' +
      '<h2 class="fd-h2">' + K.esc(L('trialTitle')) + '</h2><div class="tr-trial"><div class="tr-coachcol"></div><div class="tr-qcol"></div></div></section>');
    var coach = newCoach('lg');
    sec.querySelector('.tr-coachcol').appendChild(coach.el);
    var qcol = sec.querySelector('.tr-qcol');

    function intro(speak) {
      run = { stage: 'intro', i: 0, picks: [] };
      var last = K.state.trial;
      qcol.innerHTML = '<div class="tr-start fd-card">' +
        '<div class="tr-start-art" aria-hidden="true"><span>V</span><span>V</span><span>V</span><span>V</span><span>V</span><span class="m">M</span><span class="m">M</span><span class="m">M</span><span class="m">M</span><span class="m">M</span></div>' +
        '<p class="tr-meta">' + K.esc(L('trialMeta')) + '</p><p class="fd-muted">' + K.esc(L('trialNote')) + '</p>' +
        (last ? '<p class="fd-small fd-muted">' + K.esc(L('lastTime', { v: last.v, m: last.m })) + '</p>' : '') +
        '<button type="button" class="btn-primary fd-cta tr-go">' + K.esc(L('start')) + ' →</button></div>';
      qcol.querySelector('.tr-go').addEventListener('click', begin);
      coach.say('<p>' + K.esc(K.T(C.trialIntro[0])) + '</p><p>' + K.esc(K.T(C.trialIntro[1])) + '</p>',
        { mood: 'cheer', silent: !speak, actions: [{ label: L('letsGo'), primary: true, onClick: begin }] });
    }
    window.FoundationTour._trialIntro = function (speak) { if (run.stage === 'intro') intro(speak); };

    function begin() { run = { stage: 'q', i: 0, picks: [] }; showQ(true); }

    function header(q) {
      var n = run.i + 1;
      return '<div class="tr-qhead"><span class="tr-qn">' + K.esc(L('question', { n: n, m: Q.length })) + '</span>' +
        '<span class="tr-sec tr-sec-' + q.sec + '">' + K.esc(L(q.sec)) + '</span>' +
        '<span class="tr-diff tr-diff-' + q.diff.toLowerCase() + '">' + K.esc(K.T(C.labels.diff[q.diff])) + '</span></div>' +
        '<div class="tr-bar"><i style="width:' + Math.round(100 * run.i / Q.length) + '%"></i></div>';
    }

    function showQ(speak) {
      var q = Q[run.i];
      var passage = q.seg ? '<div class="fd-passage fd-en tr-passage" lang="en">' + q.seg.map(function (s, k) { return '<span class="tr-seg" data-seg="' + k + '">' + K.esc(s) + '</span>'; }).join('') + '</div>' : '';
      var answer = q.choices
        ? '<div class="fd-choices">' + q.choices.map(function (c, k) { return '<button type="button" class="fd-choice" data-k="' + k + '"><span class="fd-letter">' + K.LETTERS[k] + '</span><span class="fd-choice-text fd-en">' + (q.sec === 'math' ? c : K.esc(c)) + '</span></button>'; }).join('') + '</div>'
        : '<div class="fd-spr"><input type="text" inputmode="decimal" autocomplete="off" aria-label="' + K.esc(L('yourAnswer')) + '" placeholder="' + K.esc(L('yourAnswer')) + '"><button type="button" class="fd-btn">' + K.esc(L('check')) + '</button></div>';
      qcol.innerHTML = '<div class="tr-q fd-card" data-q="' + q.id + '">' + header(q) + passage +
        '<div class="fd-stem fd-en" lang="en">' + (q.sec === 'math' ? q.stem : K.esc(q.stem)) + '</div>' + answer +
        '<div class="tr-qfoot" hidden><button type="button" class="btn-primary fd-cta tr-nextq"></button></div></div>';
      var card = qcol.firstChild;
      K.typeset(card);
      card.querySelector('.tr-nextq').textContent = (run.i === Q.length - 1 ? L('seeResults') : L('nextQ')) + ' →';
      card.querySelector('.tr-nextq').addEventListener('click', advance);

      if (q.choices) {
        K.$$('.fd-choice', card).forEach(function (b) {
          b.addEventListener('click', function () { if (!card.classList.contains('is-answered')) grade(card, q, +b.getAttribute('data-k'), b); });
        });
      } else {
        var inp = card.querySelector('input'), go = function () { if (inp.value.trim() && !card.classList.contains('is-answered')) grade(card, q, inp.value.trim()); };
        card.querySelector('.fd-btn').addEventListener('click', go);
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
      }

      // Labi introduces each section on its first question
      var first = run.i === 0 || Q[run.i - 1].sec !== q.sec;
      if (first) coach.say(K.esc(K.T(C.sectionIntro[q.sec])), { mood: 'explain', silent: !speak });
      else coach.say(K.esc(q.sec === 'verbal' ? (K.lang() === 'vi' ? 'Nhớ nhé: đọc từng câu, đại khái là…' : 'Remember: one sentence at a time, roughly speaking…') : (K.lang() === 'vi' ? 'Hỏi gì, Cho gì, Nối gì nhé!' : 'Ask, Given, Bridge!')), { mood: 'idle', silent: true });
      if (speak) {
        var top = sec.querySelector('.tr-trial');
        if (top.getBoundingClientRect().top < 0 || top.getBoundingClientRect().top > window.innerHeight * 0.6) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function grade(card, q, val, btn) {
      card.classList.add('is-answered');
      var ok, trap;
      if (q.choices) {
        ok = val === q.answer;
        K.$$('.fd-choice', card).forEach(function (x) { x.disabled = true; });
        btn.classList.add(ok ? 'is-right' : 'is-wrong');
        if (!ok) trap = q.traps && q.traps[val];
      } else {
        ok = K.matches(val, q.accept);
        K.$$('input,button.fd-btn', card).forEach(function (x) { x.disabled = true; });
        card.querySelector('.fd-spr').classList.add(ok ? 'is-right' : 'is-wrong');
        if (!ok) {
          Object.keys(q.trapValues || {}).forEach(function (k) { if (!trap && K.matches(val, [k])) trap = q.trapValues[k]; });
          trap = trap || q.trapDefault;
        }
      }
      run.picks[run.i] = { id: q.id, ok: ok, val: val };
      if (ok) {
        var f = q.fact && C.facts[q.fact];
        coach.say('<p><b>' + K.esc(K.T(pick(C.praise, run.i))) + '</b> ' + K.esc(K.T(q.right)) + '</p>' +
          (f ? '<p class="lb-fact">' + K.esc(K.T(f)) + ' <a class="lb-src lb-nospeak" href="' + K.esc(f.src) + '" target="_blank" rel="noopener">' + K.esc(L('source')) + '</a></p>' : ''),
          { mood: run.i % 2 ? 'cheer' : 'happy', actions: [{ label: (run.i === Q.length - 1 ? L('seeResults') : L('nextQ')) + ' →', primary: true, onClick: advance }] });
        card.querySelector('.tr-qfoot').hidden = false;
      } else {
        coach.say('<p><b>' + K.esc(K.T(pick(C.oops, run.i))) + '</b> ' + K.esc(K.T(trap || '')) + '</p>', {
          mood: 'oops',
          actions: [{ label: L('decode') + ' →', primary: true, onClick: function () { decode(card, q, 0); } },
                    { label: L('skip'), onClick: function () { reveal(card, q); advance(); } }]
        });
        if (window.matchMedia('(max-width: 900px)').matches) coach.el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function reveal(card, q) {
      if (q.choices) { var r = card.querySelector('.fd-choice[data-k="' + q.answer + '"]'); if (r) r.classList.add('is-right'); }
      else if (!card.querySelector('.tr-correct')) card.querySelector('.fd-spr').insertAdjacentHTML('afterend', '<p class="tr-correct fd-en">✓ ' + K.esc(q.accept[0]) + '</p>');
    }

    function decode(card, q, j) {
      var st = q.decode[j], last = j === q.decode.length - 1;
      K.$$('.tr-seg', card).forEach(function (s) { s.classList.toggle('is-hl', st.hl != null && +s.getAttribute('data-seg') === st.hl); s.classList.toggle('is-dim', st.hl != null && +s.getAttribute('data-seg') !== st.hl); });
      if (last) { K.$$('.tr-seg', card).forEach(function (s) { s.classList.remove('is-dim'); }); reveal(card, q); card.querySelector('.tr-qfoot').hidden = false; }
      coach.say('<span class="lb-step lb-nospeak">' + K.esc(L('step', { n: j + 1, m: q.decode.length })) + '</span>' + K.esc(K.T(st.say)), {
        mood: last ? 'happy' : (j % 2 ? 'think' : 'explain'),
        actions: last ? [{ label: (run.i === Q.length - 1 ? L('seeResults') : L('nextQ')) + ' →', primary: true, onClick: advance }]
                      : [{ label: L('nextStep') + ' →', primary: true, onClick: function () { decode(card, q, j + 1); } }]
      });
      var hl = card.querySelector('.tr-seg.is-hl');
      if (hl && window.matchMedia('(max-width: 900px)').matches) hl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function advance() {
      if (!run.picks[run.i]) return;
      if (run.i < Q.length - 1) { run.i++; showQ(true); }
      else results(true);
    }

    function results(speak) {
      run.stage = 'done';
      var v = 0, m = 0;
      run.picks.forEach(function (p, k) { if (p && p.ok) { if (Q[k].sec === 'verbal') v++; else m++; } });
      if (speak) { K.state.trial = { v: v, m: m, at: new Date().toISOString().slice(0, 10), picks: run.picks.map(function (p) { return p ? p.ok : null; }) }; K.save(); }
      var missed = Q.filter(function (q, k) { return run.picks[k] && !run.picks[k].ok; });
      qcol.innerHTML = '<div class="tr-res fd-card"><h3>' + K.esc(L('results')) + '</h3>' +
        '<div class="tr-score"><div><b>' + v + '<small>/5</small></b><span>Verbal</span></div><div><b>' + m + '<small>/5</small></b><span>Math</span></div></div>' +
        '<div class="tr-dots10">' + Q.map(function (q, k) { var p = run.picks[k]; return '<span class="' + (p && p.ok ? 'ok' : 'no') + '" title="' + K.esc(q.skill) + '">' + (k + 1) + '</span>'; }).join('') + '</div>' +
        (missed.length ? '<ul class="tr-missed">' + missed.map(function (q) {
          return '<li><a href="#day-' + q.day + '"><span class="tr-sec tr-sec-' + q.sec + '">' + K.esc(L(q.sec)) + '</span> ' + K.esc(q.skill) + '<em>' + K.esc(L('studyOn', { d: q.day })) + '</em></a></li>';
        }).join('') + '</ul>' : '') +
        '<p class="fd-small fd-muted">' + K.esc(L('notPrediction')) + '</p>' +
        '<div class="fd-hero-row"><a class="btn-primary fd-cta" href="#day-1">' + K.esc(L('startDay1')) + ' →</a><button type="button" class="btn-secondary fd-cta tr-again">' + K.esc(L('retry')) + '</button></div></div>';
      qcol.querySelector('.tr-again').addEventListener('click', function () { intro(true); });
      var total = v + m, msg = C.results.filter(function (r) { return total <= r.max; })[0];
      coach.say('<p>' + K.esc(K.T(msg)) + '</p><p class="lb-fact">' + K.esc(K.T(C.facts.penalty)) + '</p>', { mood: total >= 7 ? 'cheer' : 'happy', silent: !speak });
    }

    if (run.stage === 'q') showQ(false);
    else if (run.stage === 'done') results(false);
    else intro(false);
    main.appendChild(sec);
  }

  window.FoundationTour = {
    render: function (main, kit) {
      C = window.FOUNDATION_TOUR; K = kit;
      if (!C || !window.Labi) return false;
      stopAll();
      renderTour(main);
      renderTrial(main);
      return true;
    },
    label: function (key) { return C && K ? L(key) : key; },
    stop: stopAll,
    _run: function () { return run; }
  };
})();
