/**
 * epoch314 subscribe worker — free-plan Cloudflare Worker.
 *
 * Accepts { email, topics[] } from the site's /subscribe form, stores it in a
 * KV namespace, and keeps the static site server-free. Deploy:
 *
 *   cd worker/subscribe
 *   wrangler login
 *   wrangler kv namespace create SUBS        # put the returned id in wrangler.toml
 *   wrangler deploy
 *
 * Then set ENDPOINT in src/pages/subscribe.astro to:
 *   https://epoch314-subscribe.<your-account>.workers.dev/subscribe
 *
 * To send mail later, keep addresses in KV and export them, or swap the
 * handler to forward to Buttondown / Mailchimp / listmonk.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export default {
  async fetch(request, env) {
    const allowed = env.ALLOWED_ORIGIN || "*";
    const cors = corsHeaders(allowed);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return new Response("ok", { status: 200, headers: cors });
    }

    if (request.method !== "POST" || url.pathname !== "/subscribe") {
      return new Response("not found", { status: 404, headers: cors });
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: "invalid json" }), {
        status: 400,
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }

    const email = String(payload.email || "").trim().toLowerCase();
    const topics = Array.isArray(payload.topics)
      ? payload.topics.slice(0, 20).map((t) => String(t).slice(0, 40))
      : [];

    if (!EMAIL_RE.test(email)) {
      return new Response(JSON.stringify({ error: "invalid email" }), {
        status: 400,
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }

    // id = sha256 of the address, so KV keys never contain raw emails
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
    const id = [...new Uint8Array(digest)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    await env.SUBS.put(`sub:${id}`, JSON.stringify({ email, topics, createdAt: new Date().toISOString() }));

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  },
};
