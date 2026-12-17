/**
 * epoch314 email list — Cloudflare Worker (free plan is enough).
 *
 * Three capabilities, activated purely by setting environment variables:
 *
 *   1. COLLECT (no config needed)
 *      POST /subscribe { email, topics[] } → stored in KV under a sha256 key.
 *
 *   2. FORWARD TO A NEWSLETTER PROVIDER (optional)
 *      Set BUTTONDOWN_API_KEY → each registration is also created as a
 *      subscriber in Buttondown (free tier), which handles sending, opt-out
 *      links and deliverability. Then you write emails in Buttondown's UI.
 *      (Other providers: adapt forwardToProvider().)
 *
 *   3. SEND DIGESTS OURSELVES (optional, needs your own domain)
 *      Set RESEND_API_KEY + MAIL_FROM (e.g. "epoch314@yourdomain.com") and
 *      the daily cron trigger emails each subscriber the new articles since
 *      the previous run, filtered by their topic choices (read from the
 *      site's RSS, which carries each article's tags).
 *
 * Deploy:
 *   cd worker/subscribe
 *   wrangler login
 *   wrangler kv namespace create SUBS          # put the id in wrangler.toml
 *   wrangler deploy                             # collect mode is now live
 *   wrangler secret put RESEND_API_KEY          # only if you want mode 3
 * Then set ENDPOINT in src/pages/subscribe.astro and commit.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

const json = (body, status, cors) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

async function sha256hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/* ---------- mode 2: provider forwarding ---------- */

async function forwardToProvider(env, email, topics) {
  if (!env.BUTTONDOWN_API_KEY) return;
  // Buttondown: add subscriber with tags. Swap for Mailchimp/ConvertKit here.
  await fetch("https://api.buttondown.email/v1/subscribers", {
    method: "POST",
    headers: {
      Authorization: `Token ${env.BUTTONDOWN_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email_address: email, tags: topics }),
  });
}

/* ---------- mode 3: digest sender ---------- */

function parseFeed(xml) {
  const items = [];
  const blocks = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const block of blocks) {
    const pick = (re) => (block.match(re) || [])[1] || "";
    items.push({
      title: pick(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/),
      link: pick(/<link>([\s\S]*?)<\/link>/),
      date: new Date(pick(/<pubDate>([\s\S]*?)<\/pubDate>/)),
      categories: [...block.matchAll(/<category>([\s\S]*?)<\/category>/g)].map((m) => m[1]),
    });
  }
  return items.filter((i) => i.title && i.link && !isNaN(i.date));
}

function digestEmail(newItems, topics) {
  const list = newItems
    .map((i) => `<li style="margin:0 0 10px"><a href="${i.link}" style="color:#00b266">${i.title}</a></li>`)
    .join("");
  return `<div style="font-family:ui-monospace,monospace;background:#0a0f0d;color:#dce7e2;padding:24px;border-radius:8px">
  <p style="color:#00e080;margin:0 0 4px;font-size:12px;letter-spacing:2px">EPOCH314 — NEW SIGNAL</p>
  <ul style="padding-left:18px;margin:12px 0">${list}</ul>
  <p style="color:#7f948c;font-size:12px;margin-top:18px">
    You receive this because you subscribed${topics ? ` to: ${topics.map((t) => "#" + t).join(" ")}` : ""}.
    Reply to this email to leave the list.
  </p>
</div>`;
}

async function sendDigests(env) {
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) return; // mode 3 not activated

  const FEED_URL = env.FEED_URL || "https://epoch314.github.io/rss.xml";
  const MARKER_KEY = "state:last-sent";
  const oneDay = 24 * 60 * 60 * 1000;

  const feed = await (await fetch(FEED_URL)).text();
  const items = parseFeed(feed);

  const marker = await env.SUBS.get(MARKER_KEY);
  const lastSent = marker ? new Date(marker) : new Date(Date.now() - oneDay);
  const fresh = items.filter((i) => i.date > lastSent);
  if (fresh.length === 0) return;

  const { keys } = await env.SUBS.list({ prefix: "sub:" });
  for (const key of keys) {
    const sub = JSON.parse((await env.SUBS.get(key.name)) || "{}");
    if (!sub.email) continue;
    const matched = sub.topics?.length
      ? fresh.filter((i) => i.categories.some((c) => sub.topics.includes(c)))
      : fresh;
    if (matched.length === 0) continue;
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.MAIL_FROM,
        to: sub.email,
        subject: matched.length === 1 ? matched[0].title : `epoch314 — ${matched.length} new articles`,
        html: digestEmail(matched, sub.topics),
      }),
    });
  }

  await env.SUBS.put(MARKER_KEY, new Date().toISOString());
}

/* ---------- worker ---------- */

export default {
  async fetch(request, env) {
    const cors = corsHeaders(env.ALLOWED_ORIGIN || "*");

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true }, 200, cors);
    }

    if (request.method === "POST" && url.pathname === "/subscribe") {
      let payload;
      try {
        payload = await request.json();
      } catch {
        return json({ error: "invalid json" }, 400, cors);
      }
      const email = String(payload.email || "").trim().toLowerCase();
      const topics = Array.isArray(payload.topics)
        ? payload.topics.slice(0, 20).map((t) => String(t).slice(0, 40))
        : [];
      if (!EMAIL_RE.test(email)) {
        return json({ error: "invalid email" }, 400, cors);
      }

      const id = await sha256hex(email);
      await env.SUBS.put(
        `sub:${id}`,
        JSON.stringify({ email, topics, createdAt: new Date().toISOString() })
      );
      await forwardToProvider(env, email, topics); // no-op unless configured
      return json({ ok: true }, 200, cors);
    }

    return new Response("not found", { status: 404, headers: cors });
  },

  // Runs daily at 13:00 UTC (see triggers.crons in wrangler.toml).
  // No-op until RESEND_API_KEY + MAIL_FROM secrets exist.
  async scheduled(_event, env) {
    await sendDigests(env);
  },
};
