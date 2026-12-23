// tools/build_bank.js: builds every question file on the site from the team's question export,
// bank/satlab-questions.json (one array of questions; see README in bank/).
//
//   node tools/build_bank.js            writes the files listed below and prints the counts
//   node tools/build_recall.js          then rebuilds Active Recall from drillbank.js
//
// Writes:
//   questionbank.js   QUESTION_BANK   Reading & Writing: testNN_1A … (27 questions each) + "rwpool" (the rest)
//   drillbank.js      DRILL_BANK      Reading & Writing by skill: <skill-slug>_<n>, sets of about 15, easy → hard
//   rw/<key>.js       RW_DISPLAY      one file per module / drill set, with answers (test.html and drill.html read these)
//   math_modules.js   MATH_MODULES    Math: mathtestNN_1A … (22 questions each) + "mathpool" (the rest)
//   math_text.js      MATH_TEXT       the text of each Math question, keyed by its "page" number
//   math_explain.js   MATH_EXPLAIN    the explanation of each Math question, keyed the same way
//   bank/build-report.json            what was counted, repaired and left out
//
// Nothing here is random: the same export always gives the same files.
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const SRC = path.join(root, 'bank', 'satlab-questions.json');

// ── Skills: the export's topic codes → the names the site uses everywhere ──
const RW = {
  WIC:  ['Craft and Structure', 'Words in Context'],
  TSAP: ['Craft and Structure', 'Text Structure and Purpose'],
  CTC:  ['Craft and Structure', 'Cross-Text Connections'],
  CIAD: ['Information and Ideas', 'Central Ideas and Details'],
  COE:  ['Information and Ideas', 'Command of Evidence'],
  INF:  ['Information and Ideas', 'Inferences'],
  BD:   ['Standard English', 'Boundaries'],
  FSS:  ['Standard English', 'Form, Structure, and Sense'],
  TR:   ['Expression of Ideas', 'Transitions'],
  RS:   ['Expression of Ideas', 'Rhetorical Synthesis']
};
const ALG = 'Algebra', ADV = 'Advanced Math', PSDA = 'Problem-Solving and Data Analysis', GEO = 'Geometry and Trigonometry';
const MATH = {
  LEIOV: [ALG, 'Linear equations in one variable'],
  LF:    [ALG, 'Linear functions'],
  LETV:  [ALG, 'Linear equations in two variables'],
  SLE:   [ALG, 'Systems of two linear equations in two variables'],
  LI:    [ALG, 'Linear inequalities in one or two variables'],
  EE:    [ADV, 'Equivalent expressions'],
  NLES:  [ADV, 'Nonlinear equations in one variable and systems of equations in two variables'],
  NLF:   [ADV, 'Nonlinear functions'],
  RRU:   [PSDA, 'Ratios, rates, proportional relationships, and units'],
  PCT:   [PSDA, 'Percentages'],
  OVD:   [PSDA, 'One-variable data: distributions and measures of center and spread'],
  TVDS:  [PSDA, 'Two-variable data: models and scatterplots'],
  PROB:  [PSDA, 'Probability and conditional probability'],
  SSME:  [PSDA, 'Inference from sample statistics and margin of error'],
  SC:    [PSDA, 'Evaluating statistical claims: observational studies and experiments'],
  AV:    [GEO, 'Area and volume'],
  LAT:   [GEO, 'Lines, angles, and triangles'],
  RTT:   [GEO, 'Right triangles and trigonometry'],
  CIR:   [GEO, 'Circles']
};
// The weekly round used other codes for four topics.
const ALIAS = { AAV: 'AV', NEAS: 'NLES', NF: 'NLF', RRAU: 'RRU' };
const DIFFS = ['Easy', 'Medium', 'Hard', 'Extremely Hard'];
const LETTERS = ['A', 'B', 'C', 'D'];

const RW_TESTS = 8;     // × 4 modules of 27, by the allocation table in rworder.js / fulltest.html
const MATH_TESTS = 15;  // × 4 modules of 22
const MODS = ['1A', '1B', '2A', '2B'];
const DRILL_SET = 15;
const FIRST_PAGE = 10001; // Math "page" numbers: above every old image number, so nothing old can match

const report = { source: 'bank/satlab-questions.json', read: 0, repaired: {}, leftOut: [], notes: [] };
const bump = (k, id) => { (report.repaired[k] = report.repaired[k] || []).push(id); };

const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const str = v => (v == null ? '' : String(v)).replace(/\r\n?/g, '\n').trim();
const drank = q => { const r = DIFFS.indexOf(q.difficulty); return r < 0 ? 1 : r; };
// A fixed "shuffle": order by a hash of the id, so neighbours in the export don't stay together.
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const byDiffThenHash = (a, b) => drank(a) - drank(b) || hash(a.id) - hash(b.id) || (a.id < b.id ? -1 : 1);
// n items spread evenly over a list (keeps its order).
function spread(list, n) {
  if (n >= list.length) return list.slice();
  const out = [];
  for (let i = 0; i < n; i++) out.push(list[Math.floor(i * list.length / n)]);
  return out;
}

// ── Read and clean the export ──
const raw = JSON.parse(fs.readFileSync(SRC, 'utf8'));
if (!Array.isArray(raw)) throw new Error('bank/satlab-questions.json must be one array of questions');
report.read = raw.length;

// bank/corrections.json: questions to leave out (found faulty in a check), each with its reason.
const CORR = path.join(root, 'bank', 'corrections.json');
const DROP = fs.existsSync(CORR) ? (JSON.parse(fs.readFileSync(CORR, 'utf8')).drop || {}) : {};
const edgeWord = s => s.replace(/^[^\w']+|[^\w']+$/g, '').toLowerCase();

const seenText = new Map(), seenId = new Set(), clean = [];
raw.forEach(function (src, n) {
  const id = str(src.id);
  const fail = why => report.leftOut.push({ id: id || '(entry ' + (n + 1) + ')', why });
  if (!id || seenId.has(id)) return fail('no id, or the id is used twice');
  if (DROP[id]) return fail('left out after the answer check: ' + DROP[id]);
  const code = ALIAS[src.topic_initials] || src.topic_initials;
  const kind = RW[code] ? 'rw' : MATH[code] ? 'math' : null;
  if (!kind) return fail('unknown topic "' + src.topic_initials + '"');
  let passage = str(src.passage), stem = str(src.stem);
  if (!stem) return fail('no question text');
  const textKey = passage + '\u0000' + stem;
  if (seenText.has(textKey)) return fail('same text as ' + seenText.get(textKey));
  const difficulty = DIFFS.indexOf(src.difficulty) >= 0 ? src.difficulty : 'Medium';
  if (difficulty !== src.difficulty) bump('difficulty not recognised, set to Medium', id);

  const q = { id, kind, code, domain: (RW[code] || MATH[code])[0], skill: (RW[code] || MATH[code])[1], difficulty, stem };

  // Answer
  const isMc = src.response_type === 'mcq';
  if (isMc) {
    const ch = src.choices || {};
    q.choices = LETTERS.map(L => str(ch[L]));
    q.answer = LETTERS.indexOf(str(src.answer));
    if (q.choices.some(c => !c) || q.answer < 0) return fail('multiple choice without four choices and an answer A–D');
    if (new Set(q.choices).size < 4) return fail('two choices are the same');
    // "Why wrong" notes: one per wrong choice. A note filed under the answer's own letter belongs to the one
    // wrong choice that has none.
    const ww = Object.assign({}, src.why_wrong || {}), right = LETTERS[q.answer];
    const missing = LETTERS.filter(L => L !== right && !str(ww[L]));
    if (str(ww[right]) && missing.length === 1) { ww[missing[0]] = ww[right]; bump('wrong-answer note moved to the choice it describes', id); }
    delete ww[right];
    q.whyWrong = LETTERS.map(L => str(ww[L]));
  } else {
    // Free response: the accepted answers, as the grader reads them (comma-separated, so no thousands commas).
    const acc = [];
    [].concat(src.accepted_answers || [], [src.answer]).forEach(function (a) {
      a = str(a).replace(/\u2212/g, '-');
      if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(a)) { a = a.replace(/,/g, ''); }
      if (a && !/[,\s]/.test(a) && acc.indexOf(a) < 0) acc.push(a);
    });
    if (!acc.length) return fail('free response without an accepted answer');
    if (kind === 'rw') return fail('Reading & Writing question without choices');
    if ((src.accepted_answers || []).some(a => /,/.test(String(a)))) bump('thousands comma removed from an accepted answer', id);
    q.accepted = acc;
  }
  q.explanation = str(src.explanation);
  q.method = str(src.method);

  // Markers in the passage: [BLANK], [UNDERLINED: …], [TABLE], [FIGURE: …]
  if (/\[BLANK\]/.test(passage)) { passage = passage.replace(/\[BLANK\]/g, '______'); bump('[BLANK] shown as a blank', id); }
  const um = passage.match(/\[UNDERLINED: ([\s\S]*?)\]/);
  if (um) { q.underline = um[1].trim(); passage = passage.replace(um[0], um[1]); }
  passage = passage.replace(/\[UNDERLINED: ([\s\S]*?)\]/g, '$1');
  const fig = passage.match(/\[FIGURE: ([\s\S]*?)\]\n?/);
  if (fig) { q.figure = fig[1].trim(); passage = passage.replace(fig[0], '').trim(); }
  if (str(src.figure)) q.figure = str(src.figure);
  if (q.figure) q.figure = q.figure.replace(/^Figure:\s*/i, '');
  if (Array.isArray(src.table) && src.table.length > 1) {
    const rows = src.table.map(r => (Array.isArray(r) ? r : [r]).map(c => str(c)));
    const w = Math.max.apply(null, rows.map(r => r.length));
    rows.forEach(r => { while (r.length < w) r.push(''); });
    q.table = rows;
    if (passage.indexOf('[TABLE]') < 0 && stem.indexOf('[TABLE]') < 0) { passage = (passage ? passage + '\n' : '') + '[TABLE]'; bump('table had no place marked; shown after the text', id); }
  } else if (/\[TABLE\]/.test(passage + stem)) return fail('a table is marked but there is none');
  // A blank whose choices all start (or all end) with the word the text already prints next to the blank would
  // read that word twice ("on Mars ______ an ancient lake" with choices "Mars: an", …): take it out of the text.
  if (q.choices) {
    const m = /(\S+)(\s+)(_{3,})(\s*)(\S*)/.exec(passage);
    const first = new Set(q.choices.map(c => edgeWord(c.split(/\s+/)[0]))), last = new Set(q.choices.map(c => edgeWord(c.split(/\s+/).pop())));
    if (m) {
      const b = first.size === 1 && edgeWord(m[1]).length > 1 && first.has(edgeWord(m[1]));
      const a = last.size === 1 && edgeWord(m[5]).length > 1 && last.has(edgeWord(m[5])) && /^[\w'°]+$/.test(m[5]);
      if (b || a) {
        passage = passage.slice(0, m.index) + (b ? '' : m[1] + m[2]) + m[3] + (a ? '' : m[4] + m[5]) + passage.slice(m.index + m[0].length);
        bump('word printed both in the text and in every choice, taken out of the text', id);
      }
    }
  }
  q.passage = passage;

  seenId.add(id); seenText.set(textKey, id);
  clean.push(q);
});

// ── Reading & Writing: the shape test.html / drill.html / fulltest.html / recall.html read ──
// A short line right before the table, with no full stop, is the table's title.
function tableTitle(line, others) {
  return line && others && line.length <= 110 && !/[.:?!]$/.test(line) && line.indexOf('______') < 0 ? line : '';
}
function rwQuestion(q) {
  const lines = [], flat = [];
  const push = t => { t = t.trim(); if (t) { lines.push({ type: 'text', text: t }); flat.push(t); } };
  if (q.figure) lines.push({ type: 'chart', note: 'Graph, described in words: ' + q.figure });
  const src = q.passage.split('\n').map(s => s.trim()).filter(Boolean);
  const notes = q.code === 'RS' && src.some(s => /^[•\-–]\s/.test(s));
  src.forEach(function (line, i) {
    if (/^Text [12]:?$/.test(line)) { lines.push({ type: 'line', text: line.replace(':', ''), indent: 0 }); return; }
    if (line.indexOf('[TABLE]') >= 0) {
      const before = line.slice(0, line.indexOf('[TABLE]')), after = line.slice(line.indexOf('[TABLE]') + 7);
      push(before);
      let title = '';
      const last = lines[lines.length - 1];
      if (!before.trim() && last && last.type === 'text' && tableTitle(last.text, lines.length > 1 || i < src.length - 1)) { title = last.text; lines.pop(); flat.pop(); }
      const t = { type: 'table', headers: q.table[0], rows: q.table.slice(1) };
      if (title) t.title = title;
      lines.push(t);
      push(after);
      return;
    }
    if (notes) { // "While researching a topic, a student has taken the following notes:" then one note per line
      const m = /^[•\-–]\s+(.*)$/.exec(line);
      lines.push({ type: 'line', text: m ? '• ' + m[1] : line, indent: m ? 1 : 0 });
      flat.push(m ? m[1] : line);
      return;
    }
    push(line);
  });
  const out = {
    id: q.id, domain: q.domain, skill: q.skill, difficulty: q.difficulty, context: q.domain + ' · ' + q.skill,
    passage: flat.join(' '), passage_lines: lines, question: q.stem.replace(/\s*\n\s*/g, ' '), choices: q.choices, answer: q.answer,
    rationale: rationale(q)
  };
  if (q.underline) { out.underline = q.underline; out.underline_segments = [q.underline]; }
  return out;
}
// One paragraph (the pages show the rationale as a single block), in the bank's usual wording.
function rationale(q) {
  const parts = ['Choice ' + LETTERS[q.answer] + ' is the best answer.'];
  if (q.explanation) parts.push(q.explanation);
  q.whyWrong.forEach(function (w, i) { if (w && i !== q.answer) parts.push('Choice ' + LETTERS[i] + ' is incorrect: ' + w); });
  return parts.join(' ');
}
// The question type used for the order and the allocation table (rworder.js): Command of Evidence splits in two.
function rwType(q) {
  if (q.code === 'COE' && (q.table || q.figure || /\b(table|graph|chart)\b/i.test(q.stem))) return 'COEQ';
  return q.code;
}
const RW_ORDER = ['WIC', 'TSAP', 'CTC', 'CIAD', 'COE', 'COEQ', 'INF', 'BD', 'FSS', 'TR', 'RS'];
const RW_TARGET = { WIC: 5, TSAP: 2, CTC: 1, CIAD: 2, COE: 2, COEQ: 1, INF: 2, BD: 5, FSS: 4, TR: 1, RS: 2 }; // = 27

const rwAll = clean.filter(q => q.kind === 'rw');
const QUESTION_BANK = {}, DRILL_BANK = {};
(function buildRW() {
  const M = RW_TESTS * MODS.length, mods = [];
  for (let i = 0; i < M; i++) mods.push([]);
  const used = new Set();
  RW_ORDER.forEach(function (type) {
    const pool = rwAll.filter(q => rwType(q) === type).sort(byDiffThenHash);
    const need = RW_TARGET[type] * M;
    if (pool.length < need) throw new Error('Not enough ' + type + ' questions for ' + RW_TESTS + ' tests: ' + pool.length + ' < ' + need);
    // Dealt like cards from an easy → hard list, so every module gets the bank's mix of levels.
    spread(pool, need).forEach(function (q, i) { mods[i % M].push(q); used.add(q.id); });
  });
  const typeRank = q => RW_ORDER.indexOf(rwType(q));
  mods.forEach(function (qs, i) {
    const key = 'test' + String(Math.floor(i / MODS.length) + 1).padStart(2, '0') + '_' + MODS[i % MODS.length];
    QUESTION_BANK[key] = qs.sort((a, b) => typeRank(a) - typeRank(b) || byDiffThenHash(a, b)).map(rwQuestion);
  });
  QUESTION_BANK.rwpool = rwAll.filter(q => !used.has(q.id)).sort((a, b) => typeRank(a) - typeRank(b) || byDiffThenHash(a, b)).map(rwQuestion);

  // Drills: every question of a skill, dealt into sets of about 15, each set easy → hard.
  Object.keys(RW).forEach(function (code) {
    const qs = rwAll.filter(q => q.code === code).sort(byDiffThenHash);
    const n = Math.max(1, Math.round(qs.length / DRILL_SET)), sets = [];
    for (let i = 0; i < n; i++) sets.push([]);
    qs.forEach((q, i) => sets[i % n].push(q));
    sets.forEach((s, i) => { DRILL_BANK[slugify(RW[code][1]) + '_' + (i + 1)] = s.sort(byDiffThenHash).map(rwQuestion); });
  });
})();

// ── Math ──
const mathAll = clean.filter(q => q.kind === 'math');
const MATH_MODULES = {}, MATH_TEXT = {}, MATH_EXPLAIN = {};
mathAll.forEach(function (q, i) { q.page = FIRST_PAGE + i; });
function mathQuestion(q) {
  // The text (math_text.js). noimg: there is no picture of this question to fall back to (math_render.js).
  let stem = q.passage, table = null;
  if (q.table) {
    table = { rows: q.table, header: true };
    const src = stem.split('\n').map(s => s.trim()).filter(Boolean), out = [];
    src.forEach(function (line, i) {
      if (line.indexOf('[TABLE]') < 0) { out.push(line); return; }
      const before = line.slice(0, line.indexOf('[TABLE]')).trim(), after = line.slice(line.indexOf('[TABLE]') + 7).trim();
      if (before) out.push(before);
      else if (out.length && tableTitle(out[out.length - 1], out.length > 1 || i < src.length - 1)) table.title = out.pop();
      out.push('[[table]]');
      if (after) out.push(after);
    });
    stem = out.join('\n\n');
  }
  const parts = [];
  if (stem) parts.push(stem);
  if (q.figure) parts.push('Figure, described in words: ' + q.figure);
  parts.push(q.stem.replace(/\[TABLE\]/g, '').trim());
  const e = { stem: parts.join('\n\n'), noimg: true };
  if (q.choices) e.choices = q.choices;
  if (table) e.table = table;
  MATH_TEXT[String(q.page)] = e;

  // The explanation (math_explain.js): plain text; math.html keeps its line breaks.
  const ex = [];
  if (q.explanation) ex.push(q.explanation);
  if (q.method) ex.push('Method: ' + q.method);
  if (q.choices) {
    const ww = q.whyWrong.map((w, i) => (w && i !== q.answer ? 'Choice ' + LETTERS[i] + ': ' + w : '')).filter(Boolean);
    if (ww.length) ex.push('Why the other choices are wrong:\n' + ww.join('\n'));
  }
  if (ex.length) MATH_EXPLAIN[String(q.page)] = ex.join('\n\n');

  return { id: q.id, domain: q.domain, skill: q.skill, difficulty: q.difficulty, is_mc: !!q.choices,
    answer_idx: q.choices ? q.answer : null, answer_raw: q.choices ? '' : q.accepted.join(', '), page: q.page };
}
(function buildMath() {
  // Per module, like fulltest.html: Algebra 8, Advanced Math 7, Problem-Solving and Data Analysis 4, Geometry 3;
  // of those, free response 2 / 1 / 1 / 1. Where a domain runs out of multiple choice, free response fills in.
  const PER = [[ALG, 6, 2], [ADV, 6, 1], [PSDA, 3, 1], [GEO, 2, 1]];
  const M = MATH_TESTS * MODS.length, mods = [];
  for (let i = 0; i < M; i++) mods.push([]);
  const used = new Set();
  // Take n questions from a domain's skills in equal shares (a skill with too few gives what it has).
  function take(pool, n) {
    const bySkill = {};
    pool.forEach(q => (bySkill[q.skill] = bySkill[q.skill] || []).push(q));
    const names = Object.keys(bySkill).sort((a, b) => bySkill[a].length - bySkill[b].length);
    let left = n; const out = [];
    names.forEach(function (name, k) {
      const share = Math.min(bySkill[name].length, Math.ceil(left / (names.length - k)));
      spread(bySkill[name].sort(byDiffThenHash), share).forEach(q => out.push(q));
      left -= share;
    });
    return out.sort(byDiffThenHash);
  }
  PER.forEach(function (row) {
    const dom = mathAll.filter(q => q.domain === row[0]);
    const mcPool = dom.filter(q => q.choices), frPool = dom.filter(q => !q.choices);
    const mc = take(mcPool, Math.min(row[1] * M, mcPool.length));
    const fr = take(frPool, row[2] * M + (row[1] * M - mc.length));
    if (mc.length + fr.length < (row[1] + row[2]) * M) throw new Error('Not enough ' + row[0] + ' questions for ' + MATH_TESTS + ' tests');
    mc.concat(fr).forEach(function (q, i) { mods[i % M].push(q); used.add(q.id); });
  });
  mods.forEach(function (qs, i) {
    const key = 'mathtest' + String(Math.floor(i / MODS.length) + 1).padStart(2, '0') + '_' + MODS[i % MODS.length];
    MATH_MODULES[key] = qs.sort(byDiffThenHash).map(mathQuestion);
  });
  MATH_MODULES.mathpool = mathAll.filter(q => !used.has(q.id)).sort((a, b) => a.page - b.page).map(mathQuestion);
})();

// ── Write ──
const write = (file, text) => fs.writeFileSync(path.join(root, file), text);
const HEAD = 'Built by tools/build_bank.js from bank/satlab-questions.json. Do not edit: change the export and build again.';
write('questionbank.js', '// questionbank.js: ' + HEAD + '\nconst QUESTION_BANK=' + JSON.stringify(QUESTION_BANK) + ';\n');
write('drillbank.js', '// drillbank.js: ' + HEAD + '\nconst DRILL_BANK=' + JSON.stringify(DRILL_BANK) + ';\n');
write('math_modules.js', '// math_modules.js: the Math question bank. ' + HEAD + '\n' +
  '// Each question\'s text is MATH_TEXT[page] (math_text.js) and its explanation MATH_EXPLAIN[page] (math_explain.js).\n' +
  '// is_mc: true  → answer_idx 0-3 (A=0,B=1,C=2,D=3)\n// is_mc: false → answer_raw string (accepted answers, comma-separated)\n' +
  'const MATH_MODULES = {\n' + Object.keys(MATH_MODULES).map(k => JSON.stringify(k) + ': ' + JSON.stringify(MATH_MODULES[k])).join(',\n') + '\n};\n');
write('math_text.js', '// math_text.js: the Math questions as text, keyed by page number like math_modules.js. ' + HEAD + '\n' +
  'const MATH_TEXT = {' + Object.keys(MATH_TEXT).map(k => JSON.stringify(k) + ':' + JSON.stringify(MATH_TEXT[k])).join(',\n') + '};\n');
write('math_explain.js', '// math_explain.js: the explanation of each Math question, keyed by page number. ' + HEAD + '\n' +
  'const MATH_EXPLAIN = {' + Object.keys(MATH_EXPLAIN).map(k => JSON.stringify(k) + ':' + JSON.stringify(MATH_EXPLAIN[k])).join(',\n') + '};\n');

// rw/<key>.js: one file per module and drill set (the old files go first, so no old set is left behind).
const rwDir = path.join(root, 'rw');
if (!fs.existsSync(rwDir)) fs.mkdirSync(rwDir);
fs.readdirSync(rwDir).filter(f => /\.js$/.test(f)).forEach(f => fs.unlinkSync(path.join(rwDir, f)));
let rwFiles = 0;
[QUESTION_BANK, DRILL_BANK].forEach(function (bank) {
  Object.keys(bank).forEach(function (key) {
    if (!/^[a-z0-9-]+_[0-9A-Za-z]+$/.test(key)) return; // not "rwpool"
    fs.writeFileSync(path.join(rwDir, key + '.js'), '// Built by tools/build_bank.js. Do not edit.\n(window.RW_DISPLAY = window.RW_DISPLAY || {})[' +
      JSON.stringify(key) + '] = ' + JSON.stringify(bank[key]) + ';\n');
    rwFiles++;
  });
});

// ── Counts ──
const count = (list, f) => list.reduce((a, q) => { const k = f(q); a[k] = (a[k] || 0) + 1; return a; }, {});
const drillSizes = {};
Object.keys(DRILL_BANK).forEach(k => { const m = /^(.*)_(\d+)$/.exec(k); (drillSizes[m[1]] = drillSizes[m[1]] || [])[m[2] - 1] = DRILL_BANK[k].length; });
// Math drill sets, exactly as mathdrills.js deals them.
const mathDrillSizes = {};
Object.keys(MATH).forEach(function (code) {
  const n = mathAll.filter(q => q.code === code).length, sets = Math.max(1, Math.round(n / DRILL_SET)), sizes = [];
  for (let i = 0; i < sets; i++) sizes.push(Math.floor(n / sets) + (i < n % sets ? 1 : 0));
  mathDrillSizes[slugify(MATH[code][1])] = sizes;
});
Object.assign(report, {
  kept: clean.length, readingAndWriting: rwAll.length, math: mathAll.length,
  rwTests: RW_TESTS, rwInTests: RW_TESTS * MODS.length * 27, rwPool: QUESTION_BANK.rwpool.length,
  mathTests: MATH_TESTS, mathInTests: MATH_TESTS * MODS.length * 22, mathPool: MATH_MODULES.mathpool.length,
  byDifficulty: count(clean, q => q.difficulty), bySkill: count(clean, q => q.skill),
  freeResponse: mathAll.filter(q => !q.choices).length, tables: clean.filter(q => q.table).length,
  figuresInWordsOnly: clean.filter(q => q.figure).map(q => q.id), underlined: clean.filter(q => q.underline).length,
  freeResponsePerMathModule: count(Object.keys(MATH_MODULES).filter(k => k !== 'mathpool'), k => MATH_MODULES[k].filter(q => !q.is_mc).length),
  drillSizes, mathDrillSizes, rwFiles
});
fs.writeFileSync(path.join(root, 'bank', 'build-report.json'), JSON.stringify(report, null, 1) + '\n');
console.log('Read ' + report.read + ', kept ' + report.kept + ' (' + rwAll.length + ' Reading & Writing, ' + mathAll.length + ' Math), left out ' + report.leftOut.length + '.');
console.log('Reading & Writing: ' + RW_TESTS + ' tests (' + report.rwInTests + ' questions) + ' + report.rwPool + ' more in drills, hard sets and full tests; ' + rwFiles + ' rw/ files.');
console.log('Math: ' + MATH_TESTS + ' tests (' + report.mathInTests + ' questions) + ' + report.mathPool + ' more in drills, hard sets and full tests.');
console.log('Details: bank/build-report.json. Now run: node tools/build_recall.js, then update DRILL_TOPICS in index.html if the set sizes changed.');
