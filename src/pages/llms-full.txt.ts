import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { published } from "../utils/content";

const SITE = "https://epoch314.github.io";

export const GET: APIRoute = async () => {
  const articles = published(await getCollection("articles")).slice().reverse();

  const parts = articles.map((a) => {
    const head = [
      `# ${a.data.title}`,
      "",
      `> ${a.data.description}`,
      "",
      `- URL: ${SITE}/articles/${a.id}`,
      `- Published: ${a.data.pubDate.toISOString().slice(0, 10)}`,
      a.data.updatedDate ? `- Updated: ${a.data.updatedDate.toISOString().slice(0, 10)}` : "",
      `- Topics: ${a.data.tags.map((t) => `#${t}`).join(" ")}`,
      a.data.series ? `- Series: ${a.data.series}${a.data.part ? ` (part ${a.data.part})` : ""}` : "",
      "",
      "---",
      "",
    ].filter(Boolean);
    return [...head, a.body ?? "", ""].join("\n");
  });

  const preamble = `# epoch314 — full article text

> Complete text of every Epoch314 article in Markdown, for LLM consumption
> and archival. Individual articles: ${SITE}/articles/{slug}. Index: ${SITE}/llms.txt

`;

  return new Response(preamble + parts.join("\n\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
