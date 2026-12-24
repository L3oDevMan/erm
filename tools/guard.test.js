// Checks for guard.js. Run:  node tools/guard.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'guard.js'), 'utf8');
let fails = 0, n = 0;
function ok(name, cond) { n++; if (!cond) { fails++; console.log('FAIL ' + name); } }

function fakeWin(protocol, hostname, opts) {
  opts = opts || {};
  const added = [];
  const doc = {
    body: { appendChild: (el) => added.push(el) },
    documentElement: { style: {}, appendChild: (el) => added.push(el) },
    getElementById: (id) => added.find(e => e.id === id) || null,
    createElement: () => ({ setAttribute() {}, appendChild() {}, style: {} }),
    addEventListener() {}
  };
  const win = { document: doc, location: { protocol, hostname }, setInterval() {}, SATLAB_PREVIEW: opts.preview };
  win.self = win;
  if (opts.top === 'refused') Object.defineProperty(win, 'top', { get() { return { get location() { throw new Error('cross-origin'); } }; } });
  else if (opts.top) win.top = { location: opts.top };
  else win.top = win;
  return { win, added };
}
function runOn(protocol, hostname, opts) {
  const f = fakeWin(protocol, hostname, opts);
  const mod = { exports: {} };
  vm.runInNewContext(src, { window: f.win, module: mod });
  return { result: mod.exports.result, covered: f.added.length > 0, api: mod.exports };
}

// the real site and development stay untouched
for (const [p, h] of [['https:', 'satlaboratory.com'], ['https:', 'www.satlaboratory.com'], ['https:', 'SATLaboratory.com'], ['http:', 'localhost'], ['http:', '127.0.0.1'], ['file:', ''], ['https:', 'satlaboratory-com.translate.goog']]) {
  const r = runOn(p, h); ok('allowed ' + h, r.result === 'ok' && !r.covered);
}
// copies are covered
for (const h of ['someone.github.io', 'satlaboratory.com.evil.example', 'evilsatlaboratory.com', 'satlaboratory.co', 'sat-lab.pages.dev', 'translate.goog.evil.example']) {
  const r = runOn('https:', h); ok('covered ' + h, r.result === 'covered' && r.covered);
}
// the real site inside a stranger's frame is covered; inside its own frame it is not
ok('framed by stranger', runOn('https:', 'satlaboratory.com', { top: 'refused' }).result === 'covered');
ok('framed by other host', runOn('https:', 'satlaboratory.com', { top: { protocol: 'https:', hostname: 'evil.example' } }).result === 'covered');
ok('framed by itself', runOn('https:', 'satlaboratory.com', { top: { protocol: 'https:', hostname: 'www.satlaboratory.com' } }).result === 'ok');
// a private preview can switch it off
ok('preview flag', runOn('https:', 'preview.example', { preview: true }).result === 'preview');
ok('preview flag must be true', runOn('https:', 'preview.example', { preview: 'yes' }).result === 'covered');
// every page loads it first
for (const f of fs.readdirSync(path.join(__dirname, '..')).filter(f => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  const first = html.indexOf('<script');
  ok('first script in ' + f, first >= 0 && html.slice(first, first + 40).includes('guard.js'));
}
console.log(fails ? fails + ' of ' + n + ' failed' : 'all ' + n + ' passed');
process.exit(fails ? 1 : 0);
