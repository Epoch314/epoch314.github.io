import type { APIRoute } from "astro";

export const GET: APIRoute = () => {
  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: https://epoch314.github.io/sitemap-index.xml\n`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } }
  );
};
