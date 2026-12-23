/* satlab-pay: SATLab's payment Worker (Cloudflare Workers + a D1 database bound as DB).

   What it does
     1. A logged-in student picks a plan on premium.html. POST /api/pay/order makes an order with a
        short code (e.g. SLK7WQ2M9P) and answers with the bank details and a QR picture address.
     2. The student transfers the money with that code as the transfer note.
     3. SePay sees the transfer on the linked bank account and calls POST /api/pay/sepay-webhook.
        Only a call that carries SePay's signature (or API key) is believed. If the note holds an
        order code and enough money has arrived, the order is marked paid and the account gets the
        plan for the order's number of months.
     4. premium.html keeps asking GET /api/pay/order?code=… and shows "paid" once that happened.
        Every page reads the account's plan from GET /api/pay/me (plan.js).

   Who is logged in is checked with SATLab's existing account Worker (its /api/me), so this Worker
   never sees a password and the account Worker needs no change.

   Nothing secret lives in this file. Settings are read from the Worker's own variables and secrets
   (see README.md): SEPAY_WEBHOOK_SECRET or SEPAY_API_KEY, SEPAY_BANK_ACCOUNT, SEPAY_BANK_CODE,
   SEPAY_ACCOUNT_NAME, STORE_OPEN, PLANS_ON_SALE, the six prices (PRICE_PRO_MONTH, PRICE_PRO_6MONTH,
   PRICE_PRO_YEAR, PRICE_PRO_AI_MONTH, PRICE_PRO_AI_6MONTH, PRICE_PRO_AI_YEAR), SELLER_NAME.

   Plans: 'pro' is SATLab Pro, 'proai' is SATLab Pro + AI (which includes Pro). Each is sold for 1 month, 6 months or 1 year. */

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I: easy to read and type
const CODE_LEN = 8;
const ADMIN_SHA256_DEFAULT = '2f41ff8131a14fa60c632276c0cd7b7e9411caf00e92373f04bc93dfecded19a'; // same hash as plan.js
const PLAN_COL = { pro: 'pro_until', proai: 'proai_until' };
// The prices, in đồng, unless the Worker's settings give others. One payment buys 1, 6 or 12 months; nothing renews by itself.
const PRICES = { pro: { month: 49000, half: 245000, year: 490000 }, proai: { month: 105000, half: 525000, year: 1050000 } }; // 6 months cost 5, a year costs 10

function posInt(v, d) { const n = parseInt(v, 10); return Number.isFinite(n) && n > 0 ? n : d; }

// A plan's three lengths. The first is the one an order gets when it names none.
function terms(month, half, year) { return [{ months: 1, amount: month }, { months: 6, amount: half }, { months: 12, amount: year }]; }

function settings(env) {
  const pro = terms(posInt(env.PRICE_PRO_MONTH, PRICES.pro.month), posInt(env.PRICE_PRO_6MONTH, PRICES.pro.half), posInt(env.PRICE_PRO_YEAR, PRICES.pro.year));
  const proai = terms(posInt(env.PRICE_PRO_AI_MONTH, PRICES.proai.month), posInt(env.PRICE_PRO_AI_6MONTH, PRICES.proai.half), posInt(env.PRICE_PRO_AI_YEAR, PRICES.proai.year));
  const onSale = String(env.PLANS_ON_SALE || 'pro').split(',').map(s => s.trim().toLowerCase());
  const missing = [];
  if (!env.DB) missing.push('DB');
  if (!env.SEPAY_WEBHOOK_SECRET && !env.SEPAY_API_KEY) missing.push('SEPAY_WEBHOOK_SECRET');
  if (!env.SEPAY_BANK_ACCOUNT) missing.push('SEPAY_BANK_ACCOUNT');
  if (!env.SEPAY_BANK_CODE) missing.push('SEPAY_BANK_CODE');
  const open = String(env.STORE_OPEN || '').trim().toLowerCase() === 'true';
  return {
    authApi: String(env.AUTH_API || 'https://sat.mrnoobyesyes.workers.dev').replace(/\/+$/, ''),
    origins: String(env.ALLOWED_ORIGINS || 'https://satlaboratory.com,https://www.satlaboratory.com').split(',').map(s => s.trim()).filter(Boolean),
    prefix: String(env.PAY_CODE_PREFIX || 'SL').toUpperCase().replace(/[^A-Z0-9]/g, '') || 'SL',
    adminHash: String(env.ADMIN_EMAIL_SHA256 || ADMIN_SHA256_DEFAULT).toLowerCase(),
    plans: {
      pro: { id: 'pro', name: 'SATLab Pro', terms: pro, amount: pro[0].amount, months: pro[0].months, onSale: onSale.includes('pro') },
      proai: { id: 'proai', name: 'SATLab Pro + AI', terms: proai, amount: proai[0].amount, months: proai[0].months, onSale: onSale.includes('proai') }
    },
    seller: String(env.SELLER_NAME || 'SATLab').trim().slice(0, 80),
    bank: { account: String(env.SEPAY_BANK_ACCOUNT || '').trim(), code: String(env.SEPAY_BANK_CODE || '').trim(), holder: String(env.SEPAY_ACCOUNT_NAME || '').trim() },
    qrBase: String(env.QR_BASE || 'https://vietqr.app/img'),
    holdMinutes: posInt(env.ORDER_HOLD_MINUTES, 30),
    open, missing, ready: open && missing.length === 0
  };
}

// ── Small helpers ──────────────────────────────────────────────
function sqlTime(d) { return new Date(d).toISOString().slice(0, 19).replace('T', ' '); } // UTC, the form SQLite's datetime() uses
function isoTime(s) { return s ? String(s).replace(' ', 'T') + 'Z' : null; }
function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), b => ('0' + b.toString(16)).slice(-2)).join(''); }
async function sha256Hex(text) { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))); }
async function hmacHex(secret, text) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text)));
}
// Compare without stopping at the first different character.
function sameText(a, b) {
  a = String(a); b = String(b);
  let diff = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i % (b.length || 1));
  return diff === 0;
}
function newCode(prefix) {
  const r = crypto.getRandomValues(new Uint8Array(CODE_LEN));
  let s = prefix;
  for (let i = 0; i < CODE_LEN; i++) s += CODE_CHARS[r[i] % CODE_CHARS.length];
  return s;
}

function corsHeaders(req, c) {
  const origin = req.headers.get('Origin') || '';
  const h = { 'Vary': 'Origin' };
  if (origin && c.origins.includes(origin)) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Headers'] = 'Authorization, Content-Type';
    h['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    h['Access-Control-Max-Age'] = '86400';
  }
  return h;
}
function json(body, status, extra) {
  return new Response(JSON.stringify(body), { status: status || 200, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, extra || {}) });
}

// ── Database ───────────────────────────────────────────────────
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS orders (code TEXT PRIMARY KEY, email TEXT NOT NULL, plan TEXT NOT NULL, amount INTEGER NOT NULL, months INTEGER NOT NULL,
     status TEXT NOT NULL DEFAULT 'pending', granted INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, expires_at TEXT NOT NULL, paid_at TEXT,
     period_start TEXT, period_end TEXT)`,
  `CREATE INDEX IF NOT EXISTS orders_email ON orders (email, created_at)`,
  `CREATE TABLE IF NOT EXISTS payments (tx_id TEXT PRIMARY KEY, order_code TEXT, amount INTEGER NOT NULL, content TEXT, gateway TEXT, tx_date TEXT, reference TEXT, received_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS payments_order ON payments (order_code)`,
  `CREATE TABLE IF NOT EXISTS subs (email TEXT PRIMARY KEY, pro_until TEXT, proai_until TEXT, updated_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS grants (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, plan TEXT NOT NULL, months INTEGER NOT NULL, by_email TEXT NOT NULL, at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS notes (key TEXT PRIMARY KEY, value TEXT, at TEXT)`
];
const schemaDone = new WeakSet();
async function db(env) {
  if (!schemaDone.has(env.DB)) {
    await env.DB.batch(SCHEMA.map(s => env.DB.prepare(s)));
    schemaDone.add(env.DB);
  }
  return env.DB;
}

async function planOf(env, email, now) {
  const out = { plan: 'free', proUntil: null, proaiUntil: null };
  if (!env.DB || !email) return out;
  const row = await (await db(env)).prepare('SELECT pro_until, proai_until FROM subs WHERE email = ?1').bind(email).first();
  if (!row) return out;
  const t = sqlTime(now);
  if (row.pro_until && row.pro_until > t) { out.plan = 'pro'; out.proUntil = isoTime(row.pro_until); }
  if (row.proai_until && row.proai_until > t) { out.plan = 'proai'; out.proaiUntil = isoTime(row.proai_until); }
  return out;
}

// Adds `months` to the plan's end date (counted from now if it has run out), only while `guard` holds.
// One statement, so two payments landing together can't lose each other's months.
function grantSQL(plan, fromOrder) {
  const col = PLAN_COL[plan];
  if (!col) throw new Error('unknown plan');
  return fromOrder
    ? `INSERT INTO subs (email, ${col}, updated_at)
         SELECT o.email, datetime(?2, '+' || o.months || ' months'), ?2 FROM orders o
          WHERE o.code = ?1 AND o.status = 'paid' AND o.granted = 0 AND o.plan = '${plan}'
       ON CONFLICT(email) DO UPDATE SET
         ${col} = datetime(MAX(COALESCE(subs.${col}, ''), excluded.updated_at), '+' || (SELECT months FROM orders WHERE code = ?1) || ' months'),
         updated_at = excluded.updated_at`
    : `INSERT INTO subs (email, ${col}, updated_at) VALUES (?1, datetime(?2, '+' || ?3 || ' months'), ?2)
       ON CONFLICT(email) DO UPDATE SET
         ${col} = datetime(MAX(COALESCE(subs.${col}, ''), excluded.updated_at), '+' || ?3 || ' months'),
         updated_at = excluded.updated_at`;
}

// ── Who is calling ─────────────────────────────────────────────
const tokenCache = new Map(); // token hash → { email, until }: saves a call to the account Worker on every poll
async function whoAmI(req, env, c) {
  const h = req.headers.get('Authorization') || '';
  if (!/^Bearer \S+$/.test(h)) return { status: 401 };
  const key = await sha256Hex(h);
  const hit = tokenCache.get(key);
  if (hit && hit.until > Date.now()) return { email: hit.email };
  let res;
  try {
    const url = c.authApi + '/api/me';
    // Say which SATLab page is asking, as the student's browser did: the account Worker refused (403) every check that came without it.
    const headers = { Authorization: h };
    const origin = req.headers.get('Origin') || '';
    if (origin && c.origins.includes(origin)) headers.Origin = origin;
    // A service binding named AUTH (the account Worker) is the dependable way to call a Worker on the same Cloudflare account.
    res = env.AUTH && typeof env.AUTH.fetch === 'function'
      ? await env.AUTH.fetch(new Request(url, { headers }))
      : await fetch(url, { headers });
  } catch (e) { return { status: 502 }; }
  if (!res.ok) await noteRefusal(env, res);
  if (res.status === 401 || res.status === 403) return { status: 401 };
  if (!res.ok) return { status: 502 };
  let data = null;
  try { data = await res.json(); } catch (e) {}
  const email = String((data && data.email) || '').trim().toLowerCase();
  if (!email) return { status: 401 };
  if (tokenCache.size > 500) tokenCache.clear();
  tokenCache.set(key, { email, until: Date.now() + 60000 });
  return { email };
}
// Keeps the account Worker's last refusal (status and the start of its answer, never a token) in the database,
// at most once a minute, so the reason can be read instead of guessed.
let refusalNoted = 0;
async function noteRefusal(env, res) {
  if (!env.DB || Date.now() - refusalNoted < 60000) return;
  refusalNoted = Date.now();
  try {
    const body = (await res.clone().text()).slice(0, 300);
    const value = JSON.stringify({ status: res.status, type: res.headers.get('Content-Type') || '', body });
    await (await db(env)).prepare(`INSERT INTO notes (key, value, at) VALUES ('auth_refusal', ?1, ?2) ON CONFLICT(key) DO UPDATE SET value = excluded.value, at = excluded.at`)
      .bind(value, sqlTime(Date.now())).run();
  } catch (e) {}
}
function authError(who, cors) {
  return who.status === 401
    ? json({ error: 'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.', code: 'login' }, 401, cors)
    : json({ error: 'Chưa kiểm tra được tài khoản. Thử lại sau ít phút.', code: 'auth-down' }, 502, cors);
}

// ── Routes ─────────────────────────────────────────────────────
function publicPlans(c) {
  return Object.keys(c.plans).map(k => { const p = c.plans[k]; return { id: p.id, name: p.name, terms: p.terms, amount: p.amount, months: p.months, onSale: c.ready && p.onSale }; });
}

function orderView(o, c, received) {
  const q = new URLSearchParams({ acc: c.bank.account, bank: c.bank.code, amount: String(o.amount), des: o.code });
  return {
    code: o.code, plan: o.plan, planName: (c.plans[o.plan] || {}).name || o.plan, amount: o.amount, months: o.months,
    status: o.status, received: received || 0, createdAt: isoTime(o.created_at), expiresAt: isoTime(o.expires_at), paidAt: isoTime(o.paid_at),
    periodStart: isoTime(o.period_start), periodEnd: isoTime(o.period_end),
    bank: { code: c.bank.code, account: c.bank.account, holder: c.bank.holder }, qr: c.qrBase + '?' + q.toString()
  };
}

async function createOrder(req, env, c, cors, now) {
  if (!c.ready) return json({ error: 'Cửa hàng chưa mở.', code: 'closed' }, 409, cors);
  const who = await whoAmI(req, env, c);
  if (!who.email) return authError(who, cors);
  let body = {};
  try { body = await req.json(); } catch (e) {}
  const plan = c.plans[String((body && body.plan) || '')];
  if (!plan || !plan.onSale) return json({ error: 'Gói này chưa mở bán.', code: 'not-on-sale' }, 409, cors);
  // Which length: the one asked for, or the first when the page names none (a page from before the lengths).
  const asked = body && body.months != null ? parseInt(body.months, 10) : plan.terms[0].months;
  const term = plan.terms.find(x => x.months === asked);
  if (!term) return json({ error: 'Gói này không bán theo thời hạn đó.', code: 'no-such-length' }, 400, cors);
  const d = await db(env);
  const t = sqlTime(now);
  // The same student opening the box again gets the order they already have, not a new code each time.
  const old = await d.prepare(`SELECT * FROM orders WHERE email = ?1 AND plan = ?2 AND amount = ?3 AND months = ?4 AND status = 'pending' AND expires_at > ?5 ORDER BY created_at DESC LIMIT 1`)
    .bind(who.email, plan.id, term.amount, term.months, t).first();
  if (old) return json({ order: orderView(old, c, 0) }, 200, cors);
  const recent = await d.prepare('SELECT COUNT(*) AS n FROM orders WHERE email = ?1 AND created_at > ?2').bind(who.email, sqlTime(now - 3600000)).first();
  if (recent && recent.n >= 20) return json({ error: 'Bạn tạo quá nhiều đơn. Thử lại sau một giờ.', code: 'slow-down' }, 429, cors);
  const expires = sqlTime(now + c.holdMinutes * 60000);
  for (let i = 0; i < 4; i++) {
    const code = newCode(c.prefix);
    const r = await d.prepare(`INSERT OR IGNORE INTO orders (code, email, plan, amount, months, status, granted, created_at, expires_at) VALUES (?1, ?2, ?3, ?4, ?5, 'pending', 0, ?6, ?7)`)
      .bind(code, who.email, plan.id, term.amount, term.months, t, expires).run();
    if (r.meta && r.meta.changes === 1) {
      return json({ order: orderView({ code, plan: plan.id, amount: term.amount, months: term.months, status: 'pending', created_at: t, expires_at: expires, paid_at: null }, c, 0) }, 200, cors);
    }
  }
  return json({ error: 'Chưa tạo được đơn. Thử lại.', code: 'retry' }, 500, cors);
}

async function readOrder(req, env, c, cors, now, url) {
  const who = await whoAmI(req, env, c);
  if (!who.email) return authError(who, cors);
  if (!env.DB) return json({ error: 'Không tìm thấy đơn.', code: 'no-order' }, 404, cors);
  const d = await db(env);
  const code = String(url.searchParams.get('code') || '').toUpperCase();
  const o = await d.prepare('SELECT * FROM orders WHERE code = ?1 AND email = ?2').bind(code, who.email).first();
  if (!o) return json({ error: 'Không tìm thấy đơn.', code: 'no-order' }, 404, cors);
  const sum = await d.prepare('SELECT COALESCE(SUM(amount), 0) AS s FROM payments WHERE order_code = ?1').bind(code).first();
  return json({ order: orderView(o, c, sum ? sum.s : 0), me: await planOf(env, who.email, now) }, 200, cors);
}

// The account's billing history: every paid order, and an order still waiting inside its hold.
async function invoices(req, env, c, cors, now) {
  const who = await whoAmI(req, env, c);
  if (!who.email) return authError(who, cors);
  let rows = [];
  if (env.DB) {
    rows = (await (await db(env)).prepare(`SELECT * FROM orders WHERE email = ?1 AND (status = 'paid' OR expires_at > ?2) ORDER BY COALESCE(paid_at, created_at) DESC LIMIT 60`)
      .bind(who.email, sqlTime(now)).all()).results || [];
  }
  return json(Object.assign({ email: who.email, seller: c.seller, ready: c.ready, plans: publicPlans(c), invoices: rows.map(o => {
    const v = orderView(o, c, 0);
    delete v.qr; delete v.bank; delete v.received; // the list needs neither; a waiting order is paid from the buy page
    return v;
  }) }, await planOf(env, who.email, now)), 200, cors);
}

async function me(req, env, c, cors, now) {
  const who = await whoAmI(req, env, c);
  if (!who.email) return authError(who, cors);
  const p = await planOf(env, who.email, now);
  return json(Object.assign({ email: who.email, ready: c.ready, plans: publicPlans(c) }, p), 200, cors);
}

// ── SePay's call ───────────────────────────────────────────────
async function sepayTrusted(req, env, raw, now) {
  if (env.SEPAY_WEBHOOK_SECRET) {
    // HMAC-SHA256 over "timestamp.body" with the secret shown once when the webhook was made.
    const sig = req.headers.get('X-SePay-Signature') || '';
    const ts = req.headers.get('X-SePay-Timestamp') || '';
    if (!/^\d+$/.test(ts) || Math.abs(now / 1000 - parseInt(ts, 10)) > 300) return false;
    return sameText(sig, 'sha256=' + await hmacHex(env.SEPAY_WEBHOOK_SECRET, ts + '.' + raw));
  }
  if (env.SEPAY_API_KEY) {
    const h = req.headers.get('Authorization') || '';
    return h.indexOf('Apikey ') === 0 && sameText(h.slice(7), env.SEPAY_API_KEY);
  }
  return false; // no secret set: believe nobody
}

async function parseBody(req, raw) {
  const type = (req.headers.get('Content-Type') || '').toLowerCase();
  if (type.indexOf('application/x-www-form-urlencoded') > -1) return Object.fromEntries(new URLSearchParams(raw));
  if (type.indexOf('multipart/form-data') > -1) {
    const out = {};
    (await new Response(raw, { headers: { 'Content-Type': req.headers.get('Content-Type') } }).formData()).forEach((v, k) => { out[k] = typeof v === 'string' ? v : ''; });
    return out;
  }
  return JSON.parse(raw);
}

// Order codes found in a transfer note. Banks change case and drop or add spaces and punctuation,
// so the note is reduced to letters and digits first.
function codesIn(c, texts) {
  const found = [];
  texts.forEach(text => {
    const s = String(text == null ? '' : text).toUpperCase().replace(/[^A-Z0-9]/g, '');
    let i = -1;
    while ((i = s.indexOf(c.prefix, i + 1)) > -1 && found.length < 12) {
      const code = s.substr(i, c.prefix.length + CODE_LEN);
      if (code.length === c.prefix.length + CODE_LEN && found.indexOf(code) < 0) found.push(code);
    }
  });
  return found;
}

async function sepayWebhook(req, env, c, now) {
  const raw = await req.text();
  if (!(await sepayTrusted(req, env, raw, now))) return json({ success: false, message: 'Unauthorized' }, 401);
  if (!env.DB) return json({ success: false, message: 'Database is not set up' }, 500);
  let p;
  try { p = await parseBody(req, raw); } catch (e) { return json({ success: false, message: 'Bad body' }, 400); }
  const amount = parseInt(p && p.transferAmount, 10);
  // Money going out, or a call without a transaction id or amount (e.g. a test ping): nothing to record.
  if (!p || p.id == null || p.id === '' || String(p.transferType || '').toLowerCase() !== 'in' || !(amount > 0)) return json({ success: true });
  const d = await db(env);
  const t = sqlTime(now);
  const txId = String(p.id);

  let order = null;
  const codes = codesIn(c, [p.code, p.content, p.description]);
  if (codes.length) {
    const marks = codes.map((_, i) => '?' + (i + 1)).join(', ');
    const rows = (await d.prepare(`SELECT * FROM orders WHERE code IN (${marks}) ORDER BY created_at DESC`).bind(...codes).all()).results || [];
    order = rows.find(o => o.status === 'pending') || rows[0] || null;
  }

  const record = d.prepare(`INSERT OR IGNORE INTO payments (tx_id, order_code, amount, content, gateway, tx_date, reference, received_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`)
    .bind(txId, order ? order.code : null, amount, String(p.content || '').slice(0, 500), String(p.gateway || '').slice(0, 60), String(p.transactionDate || '').slice(0, 30), String(p.referenceCode || '').slice(0, 80), t);
  if (!order || !PLAN_COL[order.plan]) { await record.run(); return json({ success: true }); } // kept for the admin page to match by hand

  // One transaction, safe to run again: SePay repeats a call it thinks failed, and the same transfer must never count twice
  // (tx_id is unique) nor open a plan twice (granted flips once).
  await d.batch([
    record,
    d.prepare(`UPDATE orders SET status = 'paid', paid_at = ?2 WHERE code = ?1 AND status = 'pending'
                 AND amount <= (SELECT COALESCE(SUM(amount), 0) FROM payments WHERE order_code = ?1)`).bind(order.code, t),
    d.prepare(grantSQL(order.plan, true)).bind(order.code, t),
    // ...and the order keeps the months it paid for, which is what its invoice shows
    d.prepare(`UPDATE orders SET granted = 1,
                 period_end = (SELECT ${PLAN_COL[order.plan]} FROM subs WHERE email = orders.email),
                 period_start = datetime((SELECT ${PLAN_COL[order.plan]} FROM subs WHERE email = orders.email), '-' || months || ' months')
               WHERE code = ?1 AND status = 'paid' AND granted = 0`).bind(order.code)
  ]);
  return json({ success: true });
}

// ── Admin ──────────────────────────────────────────────────────
async function adminOnly(req, env, c) {
  const who = await whoAmI(req, env, c);
  if (!who.email) return who;
  return sameText(await sha256Hex(who.email), c.adminHash) ? who : { status: 403 };
}

async function adminOverview(req, env, c, cors) {
  const who = await adminOnly(req, env, c);
  if (!who.email) return who.status === 403 ? json({ error: 'Admin only.' }, 403, cors) : authError(who, cors);
  const out = {
    store: {
      open: c.open, ready: c.ready, missing: c.missing, // names of settings still empty, never their values
      webhookAuth: env.SEPAY_WEBHOOK_SECRET ? 'hmac' : env.SEPAY_API_KEY ? 'apikey' : 'none',
      accountLink: env.AUTH && typeof env.AUTH.fetch === 'function' ? 'binding' : 'fetch',
      plans: Object.keys(c.plans).map(k => c.plans[k]), holdMinutes: c.holdMinutes, codePrefix: c.prefix
    },
    orders: [], payments: [], subs: []
  };
  if (env.DB) {
    const d = await db(env);
    out.orders = (await d.prepare('SELECT code, email, plan, amount, months, status, created_at, paid_at FROM orders ORDER BY created_at DESC LIMIT 30').all()).results || [];
    out.payments = (await d.prepare(`SELECT p.tx_id, p.order_code, p.amount, p.content, p.gateway, p.tx_date, p.received_at, o.status AS order_status, o.amount AS order_amount, o.email
                                       FROM payments p LEFT JOIN orders o ON o.code = p.order_code ORDER BY p.received_at DESC LIMIT 30`).all()).results || [];
    out.subs = (await d.prepare('SELECT email, pro_until, proai_until, updated_at FROM subs ORDER BY updated_at DESC LIMIT 50').all()).results || [];
  }
  return json(out, 200, cors);
}

// Admin: give or take away a plan by hand (a transfer with the wrong note, a refund).
async function adminGrant(req, env, c, cors, now) {
  const who = await adminOnly(req, env, c);
  if (!who.email) return who.status === 403 ? json({ error: 'Admin only.' }, 403, cors) : authError(who, cors);
  if (!env.DB) return json({ error: 'The database (DB) is not bound yet.' }, 500, cors);
  let b = {};
  try { b = await req.json(); } catch (e) {}
  const email = String(b.email || '').trim().toLowerCase();
  const plan = String(b.plan || '');
  const months = parseInt(b.months, 10);
  if (!/^[^\s@]+@[^\s@]+$/.test(email) || !PLAN_COL[plan] || !(months >= 0 && months <= 36)) return json({ error: 'Need an email, a plan (pro or proai) and months from 0 to 36.' }, 400, cors);
  const d = await db(env);
  const t = sqlTime(now);
  const log = d.prepare('INSERT INTO grants (email, plan, months, by_email, at) VALUES (?1, ?2, ?3, ?4, ?5)').bind(email, plan, months, who.email, t);
  if (months === 0) await d.batch([d.prepare(`UPDATE subs SET ${PLAN_COL[plan]} = NULL, updated_at = ?2 WHERE email = ?1`).bind(email, t), log]); // 0 months: take the plan away
  else await d.batch([d.prepare(grantSQL(plan, false)).bind(email, t, months), log]);
  return json(Object.assign({ email }, await planOf(env, email, now)), 200, cors);
}

export default {
  async fetch(req, env) {
    const c = settings(env);
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, '');
    const now = Date.now();
    const cors = corsHeaders(req, c);
    try {
      if (path === '/api/pay/sepay-webhook') return req.method === 'POST' ? await sepayWebhook(req, env, c, now) : json({ success: false, message: 'POST only' }, 405);
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (path === '/api/pay/config' && req.method === 'GET') return json({ ready: c.ready, plans: publicPlans(c) }, 200, Object.assign({}, cors, { 'Cache-Control': 'public, max-age=120' }));
      if (path === '/api/pay/me' && req.method === 'GET') return await me(req, env, c, cors, now);
      if (path === '/api/pay/invoices' && req.method === 'GET') return await invoices(req, env, c, cors, now);
      if (path === '/api/pay/order' && req.method === 'POST') return await createOrder(req, env, c, cors, now);
      if (path === '/api/pay/order' && req.method === 'GET') return await readOrder(req, env, c, cors, now, url);
      if (path === '/api/pay/admin/overview' && req.method === 'GET') return await adminOverview(req, env, c, cors);
      if (path === '/api/pay/admin/grant' && req.method === 'POST') return await adminGrant(req, env, c, cors, now);
      return json({ error: 'Not found' }, 404, cors);
    } catch (e) {
      // SePay repeats a failed call later, so a short database hiccup loses nothing.
      console.error('satlab-pay', path, e && e.stack || e);
      return json({ success: false, error: 'Lỗi máy chủ. Thử lại sau ít phút.' }, 500, cors);
    }
  }
};
