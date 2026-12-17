import type { CollectionEntry } from "astro:content";

export type Article = CollectionEntry<"articles">;
export type Series = CollectionEntry<"series">;

export function published(articles: Article[]): Article[] {
  return articles
    .filter((a) => !a.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function readingTime(entry: Article): string {
  const words = entry.body?.split(/\s+/).filter(Boolean).length ?? 0;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function seriesArticles(articles: Article[], seriesSlug: string): Article[] {
  return published(articles)
    .filter((a) => a.data.series === seriesSlug)
    .sort((a, b) => (a.data.part ?? 0) - (b.data.part ?? 0));
}

export function allTags(articles: Article[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const a of published(articles)) {
    for (const t of a.data.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
