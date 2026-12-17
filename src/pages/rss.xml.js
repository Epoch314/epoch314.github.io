import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { published } from "../utils/content";

export async function GET(context) {
  const articles = published(await getCollection("articles"));
  return rss({
    title: "Epoch314 — The Telco AI & Cloud review",
    description:
      "Evidence-first writing on AI and cloud in telecom networks. Signal, not vendor theatre.",
    site: context.site,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.pubDate,
      link: `/articles/${a.id}`,
      categories: a.data.tags,
    })),
    customData: "<language>en</language>",
  });
}
