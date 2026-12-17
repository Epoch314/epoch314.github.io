# The email list — what exists, and how to activate it later

This page is the single switchboard for the future email list. Nothing on the
live site depends on it until you decide to turn it on.

## What already exists (all free, all inert until you deploy)

```
reader visits /subscribe
        │
        ▼
[form: email + topic checkboxes]          ← live today, posts nowhere yet
        │  (after activation)
        ▼
Cloudflare Worker: POST /subscribe        ← code is in worker/subscribe/
        │
        ├─► KV store: your subscriber list (email + topics, sha256-keyed)
        │
        ├─► optional: Buttondown account  ← you write/send emails in their UI
        │
        └─► optional: daily cron (13:00 UTC) checks the site's RSS and
                     emails subscribers the new articles matching
                     their topics
```

The Worker is the "runner" you offered — a single Cloudflare Worker on the free
plan, no server, no cost. KV stores the list; the cron trigger sends digests.

## Activation runbook (when you are ready)

### Step 0 — publish the site (if not done yet)
The subscribe form posts to `ENDPOINT` in `src/pages/subscribe.astro`.
It stays in "coming soon" mode until you set that constant.

### Step 1 — start collecting emails (~5 minutes)

```bash
cd worker/subscribe
wrangler login
wrangler kv namespace create SUBS     # copy the printed id into wrangler.toml
wrangler deploy
wrangler secret put BUTTONDOWN_API_KEY   # optional, see step 2
```

Set `ENDPOINT` in `src/pages/subscribe.astro` to:

```
https://epoch314-subscribe.<your-account>.workers.dev/subscribe
```

Commit and push. Registrations now flow into your KV list. That is all —
you can stay at this step indefinitely and collect emails.

### Step 2 — actually send articles (pick ONE)

**Option A — newsletter provider (recommended).**
Create a free Buttondown account (or Mailchimp/ConvertKit — adapt
`forwardToProvider()` in the worker, ~10 lines). Set the
`BUTTONDOWN_API_KEY` secret. Every new registration is added to the provider
with its topic tags; you write and send from their UI with their deliverability.
Cost: free to start. You never touch email infrastructure.

**Option B — send digests yourself from the Worker.**
Works once you own a sending domain (you cannot send email from
`epoch314.github.io` — no domain you control, no sending). With a domain:

1. Add it to [resend.com](https://resend.com) (free: 100 emails/day) and get an API key.
2. `wrangler secret put RESEND_API_KEY`
3. `wrangler secret put MAIL_FROM` → `epoch314@yourdomain.com`
4. Done. The daily cron (already coded) reads the site's RSS, picks up new
   articles, and emails each subscriber only those matching their topics.
   No new code needed.

## Where things live

| Thing | Location |
|---|---|
| Subscribe form page | `src/pages/subscribe.astro` (`ENDPOINT` constant) |
| Worker code | `worker/subscribe/src/index.js` |
| Worker config + secrets | `worker/subscribe/wrangler.toml` |
| Subscriber list | Cloudflare KV namespace `SUBS` (yours to export anytime) |
| Digest source | the site's RSS (`/rss.xml`), which carries article tags |

## Ground rules baked in

- Addresses stored under a SHA-256 key, never in plain logs.
- CORS locked to the site's origin.
- One-click unsubscribe: Option A gives it automatically; Option B tells
  readers to reply — replace with a real unsubscribe link before scale.
- The form is inert until you deploy; visitors see an honest "coming soon".
