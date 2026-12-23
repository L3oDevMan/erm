# satlab-pay: the payment Worker

This folder is the server side of the SATLab Pro buy page (`premium.html`) and the billing page (`billing.html`). It is a Cloudflare Worker
with a small D1 database. It makes orders, listens for SePay's call when a bank transfer arrives,
and keeps which account has which plan until when, and every paid order as an invoice. The site asks it for the plan through `plan.js`.

The rest of the site does not need it to keep working. Until it is deployed and switched on, the
store is closed: students see no SATLab Pro page and locked items say "Coming soon", as before.

## How a payment goes

1. A logged-in student picks 1 month, 6 months or 1 year and presses a plan on the SATLab Pro page. The Worker makes an order with a short
   code such as `SLK7WQ2M9P` and answers with the bank account, the amount and a QR picture.
2. The student transfers the money with that code as the transfer note.
3. SePay sees the transfer on the linked bank account and calls this Worker. The call is believed
   only with SePay's signature. If the note holds an order code and the full amount has arrived,
   the account gets the plan for the length it bought: 1 month, 6 months or 1 year. A later payment by the same account adds to it.
4. The page, which has been asking every few seconds, shows "Đã nhận thanh toán".
5. The payment appears on the student's billing page as an invoice, with a receipt they can print
   or save as a PDF. The receipt says it is not a VAT invoice.

A transfer with a missing or wrong note opens nothing. It shows on the Admin page as "no order",
and the admin can give the plan by hand there.

## Setting it up (once)

Secrets are typed into Cloudflare, never into a chat, a file or this repo.

### 1. Cloudflare: the Worker and its database

With a terminal, from this folder:

    npx wrangler d1 create satlab-pay      (put the id it prints into wrangler.toml)
    npx wrangler deploy

Or in the Cloudflare dashboard: make a D1 database named `satlab-pay`, make a Worker named
`satlab-pay`, paste `worker.js` into it, and under the Worker's Settings > Bindings add the
D1 database with the variable name `DB`.

Use the same Cloudflare account as the account Worker if you can, and add a service binding named
`AUTH` that points at the account Worker (Settings > Bindings > Service binding). That is the
dependable way for one Worker to call another on the same account. Without it, the Worker calls
the account Worker by its public address, which needs the `global_fetch_strictly_public`
compatibility flag (already in `wrangler.toml`; in the dashboard it is under Settings > Runtime).

### 2. SePay: the webhook

In SePay, add a webhook (their guide: https://developer.sepay.vn/en/sepay-webhooks/bat-dau-nhanh):

- URL: the Worker's address followed by `/api/pay/sepay-webhook`
- Transactions: money in
- Authentication: HMAC-SHA256. SePay shows the secret once. Copy it straight into Cloudflare (next step).
- If SePay offers to skip transfers that carry no payment code, leave that off. The Worker reads
  the note itself, so it does not depend on SePay's payment code settings.

### 3. Cloudflare: the Worker's settings

Under the Worker's Settings > Variables and Secrets:

| Name | Kind | What to put |
|---|---|---|
| `SEPAY_WEBHOOK_SECRET` | Secret | the secret SePay showed when the webhook was made |
| `SEPAY_BANK_ACCOUNT` | Secret | the account number students pay into (the virtual account number, if SePay gave the bank one) |
| `SEPAY_BANK_CODE` | Text | the bank's short name as the QR service knows it, e.g. `Vietcombank`, `MBBank` (list: https://vietqr.app/banks.json) |
| `SEPAY_ACCOUNT_NAME` | Text | the account holder's name, shown to the student (optional) |
| `PLANS_ON_SALE` | Text | `pro` for SATLab Pro alone (the default), or `pro,proai` to also sell SATLab Pro + AI |
| `SELLER_NAME` | Text | the seller's name printed on receipts (default `SATLab`) |
| `STORE_OPEN` | Text | `true` opens the store. Set it last. Anything else closes it. |

Prices, in đồng (each plan is sold for 1 month, 6 months or 1 year; by default 6 months cost 5 months and a year costs 10):

| Name | Default | What it is |
|---|---|---|
| `PRICE_PRO_MONTH` | 49000 | SATLab Pro, 1 month |
| `PRICE_PRO_6MONTH` | 245000 | SATLab Pro, 6 months |
| `PRICE_PRO_YEAR` | 490000 | SATLab Pro, 1 year |
| `PRICE_PRO_AI_MONTH` | 105000 | SATLab Pro + AI, 1 month |
| `PRICE_PRO_AI_6MONTH` | 525000 | SATLab Pro + AI, 6 months |
| `PRICE_PRO_AI_YEAR` | 1050000 | SATLab Pro + AI, 1 year |

Optional:
`ORDER_HOLD_MINUTES` (30), `PAY_CODE_PREFIX` (`SL`), `SEPAY_API_KEY` (only if the webhook uses an
API key instead of a signature), `AUTH_API` and `ALLOWED_ORIGINS` (if the site or the account
Worker ever move).

The price charged is the Worker's. If you change it here, the SATLab Pro page shows the new price.

### 4. The site

`plan.js` expects the Worker at `https://satlab-pay.satlaboratory.workers.dev`. That is where it runs
since Dec 22, 2026: on its own Cloudflare account, not the account Worker's, so there is no `AUTH`
service binding and it reaches the account Worker by its public address. If the Worker ever moves,
change `PAY_API` at the top of `plan.js`.

### 5. Check before opening

- Open the Admin page while logged in as the admin. Under Payments it lists each setting with a
  tick or a circle, never the values.
- In SePay, use "Gửi thử" (send test) on the webhook: it should report success.
- With `STORE_OPEN` set to `true`, make an order on the SATLab Pro page with a student account and
  pay it, or use SePay's test mode to simulate the transfer with the order code as the note.
  The page should turn to "Đã nhận thanh toán" and the order should read "paid" on the Admin page.

## If signed-in students are told to sign in

The Worker asks the account Worker who a login belongs to. When the account Worker refuses that question, the student
sees the sign-in step. The Worker keeps the last refusal (status and the start of the answer, never a token) in the
`notes` table under the key `auth_refusal`. On Dec 23, 2026 every such question was refused with 403; since then the
Worker passes on the `Origin` of the SATLab page that asked.

## Checks

    node pay-worker/test.mjs

runs the Worker against an in-memory database: signatures, repeated calls, short and late
payments, renewals, invoices, the admin tools. Node 22.13 or newer, nothing to install.

## What it does not do

- The Free limits are drawn by the browser, as before. Someone who edits their own browser can get
  past them without paying. Closing that needs the account Worker to ask this Worker for the plan
  before it hands out a locked set.
- No automatic refunds and no automatic renewal: a plan simply ends at its date.
