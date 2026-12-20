#!/usr/bin/env node
/* Labi voice clips: makes one ElevenLabs MP3 per Labi line.

   Usage (from the repo root):
     node tools/labi-voice/generate.js --list            print every line, nothing is sent
     ELEVENLABS_API_KEY=... LABI_VOICE_ID=... node tools/labi-voice/generate.js

   Options (env vars):
     LABI_VOICE_ID     ElevenLabs voice id (required to generate)
     LABI_MODEL        model id, default eleven_v3
     LABI_LANGS        default "vi,en"
     LABI_FORCE=1      remake clips that already exist

   How it works
   - Opens foundation.html in headless Chromium (Playwright) and builds every
     line Labi can say, exactly the way foundation/tour.js builds it, then runs
     it through Labi.plain() so the text matches what labi.js looks up.
   - Each line's id is Labi.clipId(lang, text). Clips go to
     foundation/audio/<lang>/<id>.mp3 and foundation/audio/clips.js lists them.
   - Only missing clips are generated, so editing one line costs one clip.
     Clips for lines that no longer exist are deleted.
   - The text sent to ElevenLabs is the line with maths symbols written out
     (see spokenText). To fix how one line is read, add its id to spoken.json:
     { "1a2b3c4d": "text to read instead" }. Run --list to see ids.
*/
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const AUDIO = path.join(ROOT, 'foundation/audio');
const LIST = process.argv.includes('--list');
const LANGS = (process.env.LABI_LANGS || 'vi,en').split(',').map(s => s.trim()).filter(Boolean);
const VOICE = process.env.LABI_VOICE_ID || '';
const MODEL = process.env.LABI_MODEL || 'eleven_v3';
const KEY = process.env.ELEVENLABS_API_KEY || '';
const FORCE = process.env.LABI_FORCE === '1';

// ---- collect every line from the real page ----
async function collect() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route(/^https?:/, r => r.abort()); // fonts, analytics, auth: not needed
  await page.goto('file://' + path.join(ROOT, 'foundation.html'));
  await page.waitForFunction(() => window.Labi && window.FOUNDATION_TOUR);
  const lines = await page.evaluate((langs) => {
    const C = window.FOUNDATION_TOUR, out = [];
    const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const pick = (arr, i) => arr[i % arr.length];
    langs.forEach(lang => {
      const T = x => x == null ? '' : (typeof x === 'string' || typeof x === 'number') ? String(x) : (x[lang] != null ? x[lang] : (x.en != null ? x.en : (x.vi || '')));
      const add = (html, where) => { const s = Labi.plain(html); if (s) out.push({ lang, where, text: s, id: Labi.clipId(lang, s) }); };
      // tour.js: slides and tabs
      C.slides.forEach((s, i) => {
        add(T(s.labi), 'slide ' + (i + 1));
        (s.tabs || []).forEach((t, k) => {
          const d = document.createElement('div'); d.innerHTML = T(t.html);
          const p = d.querySelector('p');
          add('<b>' + esc(T(t.label)) + '.</b> ' + (p ? p.innerHTML : ''), 'slide ' + (i + 1) + ' tab ' + (k + 1));
        });
      });
      // trial intro and section intros
      add('<p>' + esc(T(C.trialIntro[0])) + '</p><p>' + esc(T(C.trialIntro[1])) + '</p>', 'trial intro');
      Object.keys(C.sectionIntro).forEach(k => add(esc(T(C.sectionIntro[k])), 'section intro ' + k));
      add(esc(lang === 'vi' ? 'Nhớ nhé: đọc từng câu, đại khái là…' : 'Remember: one sentence at a time, roughly speaking…'), 'reminder verbal');
      add(esc(lang === 'vi' ? 'Hỏi gì, Cho gì, Nối gì nhé!' : 'Ask, Given, Bridge!'), 'reminder math');
      // each question: right answer, every wrong answer, every decode step
      C.questions.forEach((q, i) => {
        const n = 'Q' + (i + 1);
        const f = q.fact && C.facts[q.fact];
        add('<p><b>' + esc(T(pick(C.praise, i))) + '</b> ' + esc(T(q.right)) + '</p>' +
          (f ? '<p class="lb-fact">' + esc(T(f)) + ' <a class="lb-src lb-nospeak" href="#">x</a></p>' : ''), n + ' right');
        const oops = trap => add('<p><b>' + esc(T(pick(C.oops, i))) + '</b> ' + esc(T(trap || '')) + '</p>', n + ' wrong');
        if (q.choices) {
          q.choices.forEach((c, k) => { if (k !== q.answer) oops(q.traps && q.traps[k]); });
        } else {
          Object.keys(q.trapValues || {}).forEach(k => oops(q.trapValues[k]));
          oops(q.trapDefault);
        }
        (q.decode || []).forEach((st, j) => add('<span class="lb-step lb-nospeak">x</span>' + esc(T(st.say)), n + ' decode ' + (j + 1)));
      });
      // results
      C.results.forEach((r, k) => add('<p>' + esc(T(r)) + '</p><p class="lb-fact">' + esc(T(C.facts.penalty)) + '</p>', 'results ' + (k + 1)));
    });
    return out;
  }, LANGS);
  await browser.close();
  const seen = new Set();
  return lines.filter(l => !seen.has(l.lang + l.id) && seen.add(l.lang + l.id));
}

// ---- what ElevenLabs reads: the line with symbols written out ----
const SPOKEN = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'spoken.json'), 'utf8')); } catch (e) { return {}; } })();
function spokenText(l) {
  if (SPOKEN[l.id]) return SPOKEN[l.id];
  const vi = l.lang === 'vi';
  let s = l.text;
  s = s.replace(/([.!?…])(?=\p{Lu})/gu, '$1 ');                                   // paragraphs joined by plain()
  if (vi) {
    s = s.replace(/(?:ngày\s+)?\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, 'ngày $1 tháng $2 năm $3'); // 23/6/1926
    s = s.replace(/\b(\d{1,2})\/((?:19|20)\d\d)\b/g, 'tháng $1 năm $2');           // 3/2023
    s = s.replace(/\$(\d+)/g, '$1 đô').replace(/\bkm\b/g, 'ki lô mét');
    s = s.replace(/(\d)\(/g, '$1 nhân (');                                          // 4(50 − a)
  }
  s = s.replace(/_{2,}/g, vi ? 'chỗ trống' : 'blank');
  s = s.replace(/(\d)\s*[–-]\s*(\d)/g, vi ? '$1 đến $2' : '$1 to $2');          // 800–1000
  s = s.replace(/(\d)\s*\/\s*(\d)/g, vi ? '$1 trên $2' : '$1 out of $2');        // 1000/1600
  s = s.replace(/ minus /g, vi ? ' trừ ' : ' minus ').replace(/\s*−\s*/g, vi ? ' trừ ' : ' minus ');
  s = s.replace(/\s*×\s*/g, vi ? ' nhân ' : ' times ');
  s = s.replace(/\s*÷\s*/g, vi ? ' chia ' : ' divided by ');
  s = s.replace(/(\d)\s+:\s+(\d)/g, vi ? '$1 chia $2' : '$1 divided by $2');
  s = s.replace(/\s*=\s*/g, vi ? ' bằng ' : ' equals ');
  s = s.replace(/\s*\+\s*/g, vi ? ' cộng ' : ' plus ');
  s = s.replace(/(\d)\s*%/g, vi ? '$1 phần trăm' : '$1 percent');
  s = s.replace(/[“”"]/g, '');
  return s.replace(/\s+/g, ' ').trim();
}

// ---- ElevenLabs ----
async function tts(text, lang) {
  const url = 'https://api.elevenlabs.io/v1/text-to-speech/' + encodeURIComponent(VOICE) + '?output_format=mp3_44100_64';
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'xi-api-key': KEY || 'set-by-proxy', 'content-type': 'application/json', accept: 'audio/mpeg' },
      body: JSON.stringify({ text, model_id: MODEL, language_code: lang })
    });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    const body = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 4) { await new Promise(r => setTimeout(r, 2000 * attempt)); continue; }
    throw new Error('ElevenLabs ' + res.status + ': ' + body.slice(0, 300));
  }
}

function writeManifest(have) {
  const langs = {};
  Object.keys(have).sort().forEach(lang => {
    const m = {};
    Object.keys(have[lang]).sort().forEach(id => { m[id] = have[lang][id]; });
    if (Object.keys(m).length) langs[lang] = m;
  });
  fs.writeFileSync(path.join(AUDIO, 'clips.js'),
    '/* Generated by tools/labi-voice/generate.js. Lists Labi\'s recorded lines: { lang: { id: version } }. */\n' +
    'window.LABI_CLIPS = ' + JSON.stringify(langs) + ';\n');
  // bump the cache version on the page so browsers pick up the new list
  const html = path.join(ROOT, 'foundation.html');
  const h = fs.readFileSync(html, 'utf8');
  fs.writeFileSync(html, h.replace(/foundation\/audio\/clips\.js\?v=[\w]+/, 'foundation/audio/clips.js?v=' + Math.floor(Date.now() / 1000).toString(36)));
}

(async () => {
  const lines = await collect();
  if (LIST) {
    lines.forEach(l => console.log(l.lang + '  ' + l.id + '  ' + l.where.padEnd(22) + '  ' + spokenText(l)));
    const chars = lines.reduce((n, l) => n + spokenText(l).length, 0);
    console.log('\n' + lines.length + ' lines, ' + chars + ' characters');
    return;
  }
  if (!VOICE) { console.error('Set LABI_VOICE_ID (and ELEVENLABS_API_KEY).'); process.exit(1); }

  // versions from the last run, so browsers refetch a clip only when it is remade
  let old = {};
  try { old = JSON.parse(fs.readFileSync(path.join(AUDIO, 'clips.js'), 'utf8').match(/LABI_CLIPS = (\{.*\});/)[1]); } catch (e) { /* first run */ }
  const stamp = Math.floor(Date.now() / 1000).toString(36);
  // languages not in this run keep their clips as they are
  const have = {};
  Object.keys(old).forEach(lang => { if (!LANGS.includes(lang)) have[lang] = old[lang]; });
  let made = 0, kept = 0, removed = 0, failed = 0;
  for (const lang of LANGS) {
    const dir = path.join(AUDIO, lang);
    fs.mkdirSync(dir, { recursive: true });
    have[lang] = {};
    const want = new Set(lines.filter(l => l.lang === lang).map(l => l.id));
    for (const l of lines.filter(x => x.lang === lang)) {
      const file = path.join(dir, l.id + '.mp3');
      if (!FORCE && fs.existsSync(file)) { have[lang][l.id] = (old[lang] && old[lang][l.id]) || stamp; kept++; continue; }
      try {
        fs.writeFileSync(file, await tts(spokenText(l), lang));
        have[lang][l.id] = stamp; made++;
        console.log('made ' + lang + '/' + l.id + '  ' + l.where);
      } catch (e) { failed++; if (fs.existsSync(file) && old[lang] && old[lang][l.id]) have[lang][l.id] = old[lang][l.id]; console.error('FAILED ' + lang + '/' + l.id + '  ' + l.where + '\n  ' + e.message); if (/40[123]/.test(e.message)) break; }
    }
    for (const f of fs.readdirSync(dir)) {
      if (f.endsWith('.mp3') && !want.has(f.slice(0, -4))) { fs.unlinkSync(path.join(dir, f)); removed++; }
    }
  }
  writeManifest(have);
  console.log('\nmade ' + made + ', kept ' + kept + ', removed ' + removed + ', failed ' + failed);
  if (failed) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
