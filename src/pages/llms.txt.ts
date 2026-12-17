import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { published, allTags } from "../utils/content";

const SITE = "https://epoch314.github.io";

export const GET: APIRoute = async () => {
  const articles = published(await getCollection("articles"));
  const series = await getCollection("series");
  const tags = allTags(await getCollection("articles")).map((t) => t.tag);

  const articleLines = articles.map(
    (a) =>
      `- [${a.data.title}](${SITE}/articles/${a.id}): ${a.data.description}`
  );
  const seriesLines = series.map(
    (s) => `- [${s.data.title} (series)](${SITE}/series/${s.id}): ${s.data.description}`
  );

  const body = `# epoch314 — The Telco AI & Cloud review

> Evidence-first publication on AI and cloud in telecom networks: foundation
> models, benchmarks, datasets, RAN/AI-RAN, agents, AIOps, the open source
> telco stack and cloud-native plumbing. Signal, not vendor theatre.

The publication grows out of two curated open maps maintained by the Epoch314
organization: awesome-telco-ai (https://github.com/Epoch314/awesome-telco-ai)
and awesome-telco-cloud (https://github.com/Epoch314/awesome-telco-cloud).
Articles anchor every claim to a primary source: a paper, a spec, a dataset,
a repository, or a field trial. Deployed, piloted and promised are labeled
as such.

The full text of all articles is available at ${SITE}/llms-full.txt.

## Articles

${articleLines.join("\n")}

## Series

${seriesLines.join("\n")}

## Topics

${tags.map((t) => `- [#${t}](${SITE}/tags/${t})`).join("\n")}

## About

- [About & editorial standards](${SITE}/about): primary sources only, no hype
  taxonomy, public corrections, no tracking.
- [RSS feed](${SITE}/rss.xml)
- [GitHub org](https://github.com/Epoch314) · [X @IamEpoch314](https://x.com/IamEpoch314)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
