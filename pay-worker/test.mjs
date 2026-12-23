// Checks for worker.js. Run: node pay-worker/test.mjs   (Node 22.13+, nothing to install.)
// The Worker runs here against an in-memory SQLite database standing in for D1, and a fake account Worker.
import { DatabaseSync } from 'node:sqlite';
import { createHmac } from 'node:crypto';
import worker from './worker.js';

function fakeD1() {
  const sq = new DatabaseSync(':memory:');
  const stmt = (sql, args) => ({
    sql, args,
    bind: (...a) => stmt(sql, a),
    first: async () => sq.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: sq.prepare(sql).all(...args) }),
    run: async () => { const r = sq.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; }
  });
  return {
    prepare: sql => stmt(sql, []),
    batch: async list => {
      sq.exec('BEGIN');
      try { const out = list.map(s => { const r = sq.prepare(s.sql).run(...s.args); return { meta: { changes: Number(r.changes) } }; }); sq.exec('COMMIT'); return out; }
      catch (e) { sq.exec('ROLLBACK'); throw e; }
    },
    raw: sq
  };
}

const SECRET = 'test-secret-not-real';
const ADMIN = 'admin@example.test';
const { createHash } = await import('node:crypto');
const tokens = { 'tok-ann': 'Ann@Example.test', 'tok-bo': 'bo@example.test', 'tok-admin': ADMIN };
let authCalls = 0, authDown = false;
const AUTH = { fetch: async req => {
  authCalls++;
  if (authDown) return new Response('down', { status: 503 });
  const t = (req.headers.get('Authorization') || '').replace('Bearer ', '');
  return tokens[t] ? Response.json({ email: tokens[t] }) : new Response('{}', { status: 401 });
} };
function makeEnv(over) {
  return Object.assign({
    DB: fakeD1(), AUTH, STORE_OPEN: 'true', SEPAY_WEBHOOK_SECRET: SECRET, SEPAY_BANK_ACCOUNT: '000111222', SEPAY_BANK_CODE: 'TestBank',
    SEPAY_ACCOUNT_NAME: 'NGUYEN VAN TEST', ADMIN_EMAIL_SHA256: createHash('sha256').update(ADMIN).digest('hex')
  }, over || {});
}

let clock = Date.parse('2027-01-10T03:00:00Z');
const realNow = Date.now; Date.now = () => clock;
const BASE = 'https://pay.test';
let passed = 0, failed = 0;
function ok(cond, name) { if (cond) passed++; else { failed++; console.error('FAIL: ' + name); } }
async function call(env, method, path, { token, body, origin = 'https://satlaboratory.com', headers = {} } = {}) {
  const h = Object.assign({ Origin: origin }, headers);
  if (token) h.Authorization = 'Bearer ' + token;
  if (body !== undefined && typeof body !== 'string') { body = JSON.stringify(body); h['Content-Type'] = 'application/json'; }
  const res = await worker.fetch(new Request(BASE + path, { method, headers: h, body }), env);
  let data = null; try { data = await res.clone().json(); } catch (e) {}
  return { res, data, status: res.status };
}
let txSeq = 1000;
async function sepay(env, fields, { secret = SECRET, ts = Math.floor(clock / 1000), headers, raw } = {}) {
  const body = raw ?? JSON.stringify(Object.assign({ id: ++txSeq, gateway: 'TestBank', transactionDate: '2027-01-10 10:00:00', accountNumber: '000111222',
    subAccount: '', code: null, content: '', transferType: 'in', description: '', transferAmount: 0, accumulated: 0, referenceCode: 'FT1' }, fields));
  const h = headers || { 'X-SePay-Signature': 'sha256=' + createHmac('sha256', secret).update(ts + '.' + body).digest('hex'), 'X-SePay-Timestamp': String(ts) };
  return call(env, 'POST', '/api/pay/sepay-webhook', { body, origin: '', headers: Object.assign({ 'Content-Type': 'application/json' }, h) });
}
const plan = async (env, token) => (await call(env, 'GET', '/api/pay/me', { token })).data;

// ── Store closed / not set up ───────────────────────────────────
{
  const env = makeEnv({ STORE_OPEN: '' });
  const c = await call(env, 'GET', '/api/pay/config');
  ok(c.status === 200 && c.data.ready === false && c.data.plans.every(p => !p.onSale), 'closed store: config says not ready, nothing on sale');
  ok((await call(env, 'POST', '/api/pay/order', { token: 'tok-ann', body: { plan: 'pro' } })).status === 409, 'closed store: no orders');
  const env2 = makeEnv({ SEPAY_WEBHOOK_SECRET: undefined });
  ok((await call(env2, 'GET', '/api/pay/config')).data.ready === false, 'no webhook secret: store not ready even if STORE_OPEN');
  ok((await sepay(env2, { transferAmount: 294000, content: 'x' })).status === 401, 'no webhook secret: every SePay call is refused');
  const env3 = makeEnv({ SEPAY_BANK_ACCOUNT: '' });
  ok((await call(env3, 'GET', '/api/pay/config')).data.ready === false, 'no bank account: store not ready');
}

// ── Config, CORS, login ─────────────────────────────────────────
const env = makeEnv();
{
  const c = await call(env, 'GET', '/api/pay/config');
  ok(c.data.ready === true, 'open store: ready');
  ok(c.data.plans.find(p => p.id === 'pro').onSale === true && c.data.plans.find(p => p.id === 'proai').onSale === false, 'only SATLab Pro on sale by default');
  const terms = id => c.data.plans.find(p => p.id === id).terms.map(t => t.months + ':' + t.amount).join(' ');
  ok(terms('pro') === '1:49000 6:245000 12:490000' && terms('proai') === '1:105000 6:525000 12:1050000', 'each plan is sold for 1 month, 6 months or 1 year, at the default prices');
  ok(c.data.plans.find(p => p.id === 'pro').amount === 49000 && c.data.plans.find(p => p.id === 'pro').months === 1, 'a page from before the two lengths is told the 1-month price');
  ok(c.res.headers.get('Access-Control-Allow-Origin') === 'https://satlaboratory.com', 'CORS: the site may call');
  ok(!(await call(env, 'GET', '/api/pay/config', { origin: 'https://evil.test' })).res.headers.get('Access-Control-Allow-Origin'), 'CORS: other sites may not');
  ok((await call(env, 'OPTIONS', '/api/pay/order')).status === 204, 'CORS preflight');
  ok(!JSON.stringify(c.data).includes('000111222'), 'config does not show the bank account');
  ok((await call(env, 'POST', '/api/pay/order', { body: { plan: 'pro' } })).status === 401, 'order needs login');
  ok((await call(env, 'POST', '/api/pay/order', { token: 'tok-nope', body: { plan: 'pro' } })).status === 401, 'bad token refused');
  ok((await call(env, 'POST', '/api/pay/order', { token: 'tok-ann', body: { plan: 'proai' } })).status === 409, 'Pro + AI not on sale: no order');
  ok((await call(env, 'POST', '/api/pay/order', { token: 'tok-ann', body: { plan: 'gold' } })).status === 409, 'unknown plan: no order');
  ok((await plan(env, 'tok-ann')).plan === 'free', 'starts on free');
  ok((await plan(env, 'tok-ann')).email === 'ann@example.test', 'email is lower-cased');
}

// ── Order, then payment ─────────────────────────────────────────
let order;
{
  const o = await call(env, 'POST', '/api/pay/order', { token: 'tok-ann', body: { plan: 'pro', months: 12 } });
  order = o.data.order;
  ok(o.status === 200 && /^SL[A-HJ-NP-Z2-9]{8}$/.test(order.code), 'order code shape');
  ok(order.amount === 490000 && order.months === 12 && order.status === 'pending', 'a 1-year order: amount and months');
  ok(order.bank.account === '000111222' && order.bank.code === 'TestBank' && order.bank.holder === 'NGUYEN VAN TEST', 'order shows bank details');
  const q = new URL(order.qr);
  ok(q.origin + q.pathname === 'https://vietqr.app/img' && q.searchParams.get('acc') === '000111222' && q.searchParams.get('bank') === 'TestBank' && q.searchParams.get('amount') === '490000' && q.searchParams.get('des') === order.code, 'QR address');
  ok(Date.parse(order.expiresAt) - clock === 30 * 60000, 'order held 30 minutes');
  const again = await call(env, 'POST', '/api/pay/order', { token: 'tok-ann', body: { plan: 'pro', months: 12 } });
  ok(again.data.order.code === order.code, 'same student, same plan and length: same pending order');
  ok((await call(env, 'GET', '/api/pay/order?code=' + order.code, { token: 'tok-bo' })).status === 404, "someone else can't read the order");
  ok((await call(env, 'GET', '/api/pay/order?code=' + order.code, { token: 'tok-ann' })).data.order.status === 'pending', 'owner reads the order');

  // Calls that must not be believed
  ok((await sepay(env, { transferAmount: 294000, content: order.code }, { secret: 'wrong' })).status === 401, 'wrong signature refused');
  ok((await sepay(env, { transferAmount: 294000, content: order.code }, { ts: Math.floor(clock / 1000) - 400 })).status === 401, 'old timestamp refused');
  ok((await sepay(env, { transferAmount: 294000, content: order.code }, { headers: {} })).status === 401, 'no signature refused');
  ok((await sepay(env, { transferAmount: 294000, content: order.code }, { headers: { Authorization: 'Apikey whatever' } })).status === 401, 'API key not accepted when a signing secret is set');
  ok((await call(env, 'GET', '/api/pay/sepay-webhook')).status === 405, 'webhook is POST only');
  ok((await plan(env, 'tok-ann')).plan === 'free', 'still free after refused calls');

  // Money going out, and a transfer with no code
  const out = await sepay(env, { transferAmount: 294000, content: order.code, transferType: 'out' });
  ok(out.status === 200 && out.data.success === true && (await plan(env, 'tok-ann')).plan === 'free', 'outgoing money opens nothing');
  const lost = await sepay(env, { transferAmount: 294000, content: 'tien an trua' });
  ok(lost.status === 200 && lost.data.success === true && (await plan(env, 'tok-ann')).plan === 'free', 'transfer without a code opens nothing, still answered with success');

  // Too little, then the rest
  const short = await sepay(env, { transferAmount: 200000, content: order.code });
  ok(short.data.success === true, 'short payment acknowledged');
  let st = (await call(env, 'GET', '/api/pay/order?code=' + order.code, { token: 'tok-ann' })).data;
  ok(st.order.status === 'pending' && st.order.received === 200000 && st.me.plan === 'free', 'short payment: pending, shows what arrived');
  // the bank rewrote the note: lower case, extra words, a dash in the middle
  const noisy = 'MBVCB.123456.' + order.code.slice(0, 5).toLowerCase() + '-' + order.code.slice(5).toLowerCase() + ' chuyen tien.CT tu 0123 toi 000111222';
  const rest = await sepay(env, { id: 5001, transferAmount: 290000, content: noisy });
  ok(rest.status === 200 && JSON.stringify(rest.data) === '{"success":true}', 'answer to SePay is exactly {"success":true}');
  st = (await call(env, 'GET', '/api/pay/order?code=' + order.code, { token: 'tok-ann' })).data;
  ok(st.order.status === 'paid' && st.order.received === 490000 && st.me.plan === 'pro', 'paid once the full amount arrived; note matched despite bank changes');
  ok(st.me.proUntil === '2028-01-10T03:00:00Z', 'a year of Pro runs 12 months from payment');

  // SePay repeats the same call
  await sepay(env, { id: 5001, transferAmount: 94000, content: noisy });
  await sepay(env, { id: 5001, transferAmount: 94000, content: noisy });
  ok((await plan(env, 'tok-ann')).proUntil === '2028-01-10T03:00:00Z', 'repeated call adds nothing');
  // A second transfer for an order already paid
  await sepay(env, { transferAmount: 294000, content: order.code });
  ok((await plan(env, 'tok-ann')).proUntil === '2028-01-10T03:00:00Z', 'paying a paid order again adds no months (shows in admin for a refund)');
  ok((await plan(env, 'tok-bo')).plan === 'free', "another account isn't affected");
}

// ── Renewal, late payment, code field, form body ────────────────
{
  clock += 24 * 3600000;
  const o2 = (await call(env, 'POST', '/api/pay/order', { token: 'tok-ann', body: { plan: 'pro', months: 12 } })).data.order;
  ok(o2.code !== order.code, 'a paid order is not reused');
  clock += 3 * 3600000; // long after the 30 minute hold
  await sepay(env, { transferAmount: 500000, code: o2.code, content: 'no code in the note' });
  ok((await plan(env, 'tok-ann')).proUntil === '2029-01-10T03:00:00Z', 'renewal adds its year to the end date; late and over-paid transfers still count; SePay code field works');

  const o3 = (await call(env, 'POST', '/api/pay/order', { token: 'tok-bo', body: { plan: 'pro' } })).data.order;
  ok(o3.amount === 49000 && o3.months === 1, 'an order that names no length is for 1 month');
  const ts = Math.floor(clock / 1000);
  const form = new URLSearchParams({ id: '7001', transferType: 'in', transferAmount: '49000', content: o3.code }).toString();
  const r = await sepay(env, {}, { raw: form, headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-SePay-Signature': 'sha256=' + createHmac('sha256', SECRET).update(ts + '.' + form).digest('hex'), 'X-SePay-Timestamp': String(ts) } });
  ok(r.data.success === true && (await plan(env, 'tok-bo')).plan === 'pro', 'form-encoded call works');
  clock += 200 * 24 * 3600000;
  ok((await plan(env, 'tok-bo')).plan === 'free', 'plan ends after its months');
  const ping = await sepay(env, {}, { raw: '{"hello":"test"}' });
  ok(ping.status === 200 && ping.data.success === true, 'a test ping without a transaction is answered with success');
  ok((await sepay(env, {}, { raw: 'not json' })).status === 400, 'unreadable body refused');
}

// ── Billing history ─────────────────────────────────────────────
{
  ok((await call(env, 'GET', '/api/pay/invoices')).status === 401, 'invoices need login');
  const inv = (await call(env, 'GET', '/api/pay/invoices', { token: 'tok-ann' })).data;
  ok(inv.invoices.length === 2 && inv.invoices.every(i => i.status === 'paid' && i.planName === 'SATLab Pro'), 'invoices: both of the account\'s paid orders, named SATLab Pro');
  ok(inv.invoices[0].paidAt > inv.invoices[1].paidAt, 'invoices: newest first');
  const [second, first] = inv.invoices;
  ok(first.code === order.code && first.periodStart === '2027-01-10T03:00:00Z' && first.periodEnd === '2028-01-10T03:00:00Z', 'first invoice covers the first year');
  ok(second.periodStart === '2028-01-10T03:00:00Z' && second.periodEnd === '2029-01-10T03:00:00Z', 'the renewal\'s invoice covers the following year');
  ok(inv.seller === 'SATLab' && inv.email === 'ann@example.test' && inv.plan === 'pro', 'invoices carry the seller name, the account and its plan');
  ok(!JSON.stringify(inv).includes('000111222') && !JSON.stringify(inv).includes('vietqr'), 'invoice list shows no bank account');
  const bo = (await call(env, 'GET', '/api/pay/invoices', { token: 'tok-bo' })).data;
  ok(bo.invoices.length === 1 && bo.invoices[0].amount === 49000 && bo.invoices[0].months === 1, 'each account sees only its own invoices');
  const e2 = makeEnv({ SELLER_NAME: 'Cong ty Test' });
  const waiting = (await call(e2, 'POST', '/api/pay/order', { token: 'tok-ann', body: { plan: 'pro' } })).data.order;
  let list = (await call(e2, 'GET', '/api/pay/invoices', { token: 'tok-ann' })).data;
  ok(list.invoices.length === 1 && list.invoices[0].status === 'pending' && list.invoices[0].code === waiting.code && list.seller === 'Cong ty Test', 'an order still waiting shows as pending; seller name from settings');
  clock += 31 * 60000;
  list = (await call(e2, 'GET', '/api/pay/invoices', { token: 'tok-ann' })).data;
  ok(list.invoices.length === 0, 'an unpaid order drops off the list once its hold ends');
  ok((await call(makeEnv({ DB: undefined }), 'GET', '/api/pay/invoices', { token: 'tok-ann' })).data.invoices.length === 0, 'no database yet: empty list');
}

// ── Both plans on sale, API key mode, prices from settings ──────
{
  const e = makeEnv({ PLANS_ON_SALE: 'pro, proai', SEPAY_WEBHOOK_SECRET: undefined, SEPAY_API_KEY: 'key-not-real', PRICE_PRO_AI_MONTH: '500000', PRICE_PRO_YEAR: '400000', PRICE_PRO_6MONTH: '222000', PAY_CODE_PREFIX: 'satlab' });
  const o = (await call(e, 'POST', '/api/pay/order', { token: 'tok-ann', body: { plan: 'proai' } })).data.order;
  ok(o.amount === 500000 && o.months === 1 && /^SATLAB[A-Z2-9]{8}$/.test(o.code), 'price and prefix come from settings');
  ok((await call(e, 'POST', '/api/pay/order', { token: 'tok-bo', body: { plan: 'pro', months: 12 } })).data.order.amount === 400000, 'the year\'s price comes from settings too');
  ok((await call(e, 'POST', '/api/pay/order', { token: 'tok-bo', body: { plan: 'pro', months: 6 } })).data.order.amount === 222000, 'and so does the 6-month price');
  ok((await sepay(e, { transferAmount: 500000, content: o.code }, { headers: { Authorization: 'Apikey nope' } })).status === 401, 'wrong API key refused');
  const before = clock;
  await sepay(e, { transferAmount: 500000, content: o.code }, { headers: { Authorization: 'Apikey key-not-real' } });
  const p = await plan(e, 'tok-ann');
  ok(p.plan === 'proai' && Date.parse(p.proaiUntil) > before + 27 * 24 * 3600000 && Date.parse(p.proaiUntil) < before + 32 * 24 * 3600000, 'API key mode: Pro + AI opened for 1 month');
  const o2 = (await call(e, 'POST', '/api/pay/order', { token: 'tok-ann', body: { plan: 'pro' } })).data.order;
  await sepay(e, { transferAmount: 294000, content: o2.code }, { headers: { Authorization: 'Apikey key-not-real' } });
  const p2 = await plan(e, 'tok-ann');
  ok(p2.plan === 'proai' && p2.proUntil && p2.proaiUntil, 'Pro + AI stays the plan when Pro is also bought');
}

// ── Admin ───────────────────────────────────────────────────────
{
  ok((await call(env, 'GET', '/api/pay/admin/overview', { token: 'tok-ann' })).status === 403, 'overview: admin only');
  ok((await call(env, 'GET', '/api/pay/admin/overview')).status === 401, 'overview: needs login');
  const ov = (await call(env, 'GET', '/api/pay/admin/overview', { token: 'tok-admin' })).data;
  ok(ov.store.ready === true && ov.store.webhookAuth === 'hmac' && ov.orders.length === 3 && ov.payments.length >= 6, 'overview lists orders and transfers');
  ok(ov.payments.some(p => p.order_code === null && p.content === 'tien an trua'), 'overview shows the transfer that matched no order');
  ok(!JSON.stringify(ov).includes(SECRET), 'overview never shows the secret');
  ok((await call(env, 'POST', '/api/pay/admin/grant', { token: 'tok-ann', body: { email: 'x@y.test', plan: 'proai', months: 1 } })).status === 403, 'grant: admin only');
  const g = await call(env, 'POST', '/api/pay/admin/grant', { token: 'tok-admin', body: { email: 'New@Student.test', plan: 'proai', months: 2 } });
  ok(g.status === 200 && g.data.plan === 'proai' && g.data.email === 'new@student.test', 'admin can give a plan');
  const t = await call(env, 'POST', '/api/pay/admin/grant', { token: 'tok-admin', body: { email: 'new@student.test', plan: 'proai', months: 0 } });
  ok(t.data.plan === 'free', 'admin can take a plan away');
  ok((await call(env, 'POST', '/api/pay/admin/grant', { token: 'tok-admin', body: { email: 'nope', plan: 'proai', months: 2 } })).status === 400, 'grant checks its input');
  const closed = (await call(makeEnv({ STORE_OPEN: 'false', SEPAY_BANK_CODE: '' }), 'GET', '/api/pay/admin/overview', { token: 'tok-admin' })).data;
  ok(closed.store.ready === false && closed.store.missing.join() === 'SEPAY_BANK_CODE', 'overview names the setting that is still empty');
}

// ── Account Worker down, token cache, flood, unknown path ───────
{
  const e = makeEnv();
  authDown = true; clock += 61000;
  ok((await call(e, 'GET', '/api/pay/me', { token: 'tok-bo' })).status === 502, 'account server down: says so, no guess');
  authDown = false;
  const n = authCalls;
  for (let i = 0; i < 5; i++) await call(e, 'GET', '/api/pay/me', { token: 'tok-bo' });
  ok(authCalls === n + 1, 'login check is remembered for a minute');
  let last;
  for (let i = 0; i < 22; i++) { e.DB.raw.exec("UPDATE orders SET status = 'paid'"); last = await call(e, 'POST', '/api/pay/order', { token: 'tok-bo', body: { plan: 'pro' } }); }
  ok(last.status === 429, 'more than 20 orders an hour is refused');
  ok((await call(e, 'GET', '/api/pay/nothing')).status === 404, 'unknown address');
  const noDb = makeEnv({ DB: undefined });
  ok((await call(noDb, 'GET', '/api/pay/me', { token: 'tok-bo' })).data.plan === 'free', 'no database yet: everyone is free, nothing breaks');
}

// ── The three lengths ───────────────────────────────────────────
{
  tokens['tok-fi'] = 'fi@example.test';
  const e = makeEnv();
  const start = clock;
  const m = (await call(e, 'POST', '/api/pay/order', { token: 'tok-fi', body: { plan: 'pro', months: 1 } })).data.order;
  ok(m.amount === 49000 && m.months === 1, 'a 1-month order costs the month price');
  const y = (await call(e, 'POST', '/api/pay/order', { token: 'tok-fi', body: { plan: 'pro', months: 12 } })).data.order;
  ok(y.code !== m.code && y.amount === 490000 && y.months === 12, 'a 1-year order is its own order, at the year price');
  const six = (await call(e, 'POST', '/api/pay/order', { token: 'tok-fi', body: { plan: 'pro', months: 6 } })).data.order;
  ok(six.code !== m.code && six.code !== y.code && six.amount === 245000 && six.months === 6, 'a 6-month order is its own order, at the 6-month price');
  const three = await call(e, 'POST', '/api/pay/order', { token: 'tok-fi', body: { plan: 'pro', months: 3 } });
  ok(three.status === 400 && three.data.code === 'no-such-length', 'a length that is not sold is refused');
  const cfg = (await call(e, 'GET', '/api/pay/config')).data.plans;
  ok(JSON.stringify(cfg.find(p => p.id === 'pro').terms) === JSON.stringify([{ months: 1, amount: 49000 }, { months: 6, amount: 245000 }, { months: 12, amount: 490000 }]) && JSON.stringify(cfg.find(p => p.id === 'proai').terms.map(t => t.amount)) === '[105000,525000,1050000]', 'the page is told all three lengths of each plan');
  await sepay(e, { transferAmount: 49000, content: m.code });
  const month = new Date(start); month.setUTCMonth(month.getUTCMonth() + 1);
  ok(Date.parse((await plan(e, 'tok-fi')).proUntil) === month.getTime(), 'a paid month opens Pro for 1 month');
  await sepay(e, { transferAmount: 49000, content: y.code });
  ok(Date.parse((await plan(e, 'tok-fi')).proUntil) === month.getTime(), 'a month\'s money does not pay for a year');
  await sepay(e, { transferAmount: 441000, content: y.code });
  const both = new Date(month); both.setUTCFullYear(both.getUTCFullYear() + 1);
  ok(Date.parse((await plan(e, 'tok-fi')).proUntil) === both.getTime(), 'the year is added after the month');
  await sepay(e, { transferAmount: 245000, content: six.code });
  const all = new Date(both); all.setUTCMonth(all.getUTCMonth() + 6);
  ok(Date.parse((await plan(e, 'tok-fi')).proUntil) === all.getTime(), 'and the 6 months after the year');
}

// ── A logins server that refuses callers who don't say which page they come from ──
// The live one answered 403 to every login check from this Worker on Dec 23, 2026, so signed-in students were told to sign in.
{
  tokens['tok-cy'] = 'cy@example.test';
  const strict = { fetch: async req => (req.headers.get('Origin') === 'https://satlaboratory.com' ? AUTH.fetch(req) : new Response('Forbidden', { status: 403 })) };
  const e = makeEnv({ AUTH: strict });
  const o = await call(e, 'POST', '/api/pay/order', { token: 'tok-cy', body: { plan: 'pro' } });
  ok(o.status === 200 && !!(o.data && o.data.order), 'logins server that wants the page it is asked from: a signed-in student can order');
  tokens['tok-di'] = 'di@example.test';
  ok((await call(e, 'GET', '/api/pay/me', { token: 'tok-di', origin: 'https://evil.test' })).status === 401, 'another site\'s origin is not passed on');
  // Still refused: the refusal is kept where the owner can read it, so the cause is not a guess next time.
  tokens['tok-ed'] = 'ed@example.test';
  clock += 61000; // refusals are recorded at most once a minute
  const e2 = makeEnv({ AUTH: { fetch: async () => new Response('Forbidden: caller not allowed', { status: 403, headers: { 'Content-Type': 'text/plain' } }) } });
  ok((await call(e2, 'GET', '/api/pay/me', { token: 'tok-ed' })).status === 401, 'refused login check: the student is asked to sign in');
  let row = null; try { row = e2.DB.raw.prepare("SELECT value FROM notes WHERE key = 'auth_refusal'").get(); } catch (err) {}
  const note = row ? JSON.parse(row.value) : {};
  ok(note.status === 403 && note.body === 'Forbidden: caller not allowed', 'refused login check: status and reason are recorded');
  ok(!JSON.stringify(note).includes('tok-ed'), 'the record holds no login token');
}

Date.now = realNow;
console.log(passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
