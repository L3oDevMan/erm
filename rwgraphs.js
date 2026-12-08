/* rwgraphs.js: 28 Reading & Writing questions lost their graph when the question bank was copied
   into the site (questionbank.js and recall/ only have a "[Graph: …]" note). The question server
   still has the graphs, so the pages that use the local copy (Full Test, Hard sets, Active Recall)
   fetch just those graphs from it, one request per module, while the page loads.
   A question is shown only once its graph has arrived; if the server can't be reached it stays hidden.

   RWGraphs.candidate(q)  usable now, or could be once its graph loads (use when choosing questions)
   RWGraphs.fill(qs)      Promise: loads the graphs the questions in qs need, puts them in place,
                          and resolves to the ids whose graph couldn't be loaded (now hidden for good) */
(function () {
  var API = 'https://sat.mrnoobyesyes.workers.dev';
  var TIMEOUT = 8000;
  // question id → the server module that has its graph
  var NEED = {"53c6c179":"test01_1B","3dc911d6":"test01_1B","2df730d0":"test02_1B","a9ac31e4":"test02_2B","89f71526":"test03_2A","040583a5":"test04_1A","b074cc05":"test05_1B","a16128e2":"test05_2A","02848335":"test05_2A","f71802d6":"test05_2B","b29c520a":"test06_1A","23e2421a":"test06_2A","3430be35":"test06_2B","be19faa1":"test07_1A","702eb7e3":"test07_2A","ff18829b":"test08_1A","d5da74be":"test09_2B","15873d14":"test09_2B","1703403b":"test10_1A","303bcc41":"test10_1B","8a584241":"test10_2A","a9040290":"test11_2B","403fb4e4":"test11_2B","b470d853":"test12_1B","8a668840":"test12_2B","b71861fc":"test13_1A","df34b586":"test13_2A","742fd8ba":"test13_2B"};
  var charts = {};   // id → the server's chart entries (with images)
  var failed = {};   // id → true once its graph couldn't be loaded
  var requests = {}; // module key → Promise of the server's questions (or null)

  function candidate(q) { return !!q && (!q.unusable || (!!NEED[q.id] && !failed[q.id])); }
  function needsGraph(q) { return !!q && !!NEED[q.id] && !!q.unusable; }

  function fetchModule(key) {
    if (!requests[key]) {
      requests[key] = Promise.race([
        fetch(API + '/api/module?bank=' + encodeURIComponent(key)).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        }),
        new Promise(function (_, no) { setTimeout(function () { no(new Error('timeout')); }, TIMEOUT); })
      ]).catch(function () { return null; });
    }
    return requests[key];
  }

  function absolute(src) {
    src = String(src || '');
    if (/^(data:|https?:)/i.test(src)) return src;
    try { return new URL(src, API + '/').href; } catch (e) { return src; }
  }

  // Swap the local "[Graph: …]" notes for the server's graphs, in order (extra graphs go at the end).
  function place(q) {
    var got = charts[q.id]; if (!got) return;
    var i = 0, lines = [];
    (q.passage_lines || []).forEach(function (l) {
      if (l && l.type === 'chart' && !l.image) { if (i < got.length) lines.push(got[i++]); }
      else lines.push(l);
    });
    while (i < got.length) lines.push(got[i++]);
    q.passage_lines = lines;
    delete q.unusable;
  }

  function fill(qs) {
    var want = (qs || []).filter(needsGraph);
    var byModule = {};
    want.forEach(function (q) {
      if (charts[q.id] || failed[q.id]) return;
      (byModule[NEED[q.id]] = byModule[NEED[q.id]] || []).push(q.id);
    });
    if (typeof fetch === 'undefined') Object.keys(byModule).forEach(function (k) { byModule[k].forEach(function (id) { failed[id] = true; }); });
    return Promise.all(Object.keys(byModule).map(function (key) {
      if (typeof fetch === 'undefined') return null;
      return fetchModule(key).then(function (server) {
        // Server unreachable: hide every graph question for this visit, so a rebuilt selection doesn't pick another.
        if (!server) Object.keys(NEED).forEach(function (id) { if (!charts[id]) failed[id] = true; });
        byModule[key].forEach(function (id) {
          var sq = (server || []).filter(function (x) { return x && x.id === id; })[0];
          var found = sq ? (sq.passage_lines || []).filter(function (l) { return l && l.type === 'chart' && l.image; }) : [];
          if (found.length) charts[id] = found.map(function (l) { var c = JSON.parse(JSON.stringify(l)); c.image = absolute(c.image); return c; });
          else failed[id] = true;
        });
      });
    })).then(function () {
      var lost = [];
      want.forEach(function (q) {
        if (charts[q.id]) place(q);
        else if (lost.indexOf(q.id) < 0) lost.push(q.id);
      });
      return lost;
    });
  }

  window.RWGraphs = { need: NEED, candidate: candidate, fill: fill };
})();
