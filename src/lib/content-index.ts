import { getDailyItems } from "./daily";
import { getRecentPosts } from "./rss";
import type { LocaleCode } from "../data/site";

export type ContentSource = "blog" | "daily";

export type ContentIndexItem = {
  id: string;
  source: ContentSource;
  title: string;
  excerpt: string;
  href: string;
  publishedAt: string;
  tags: string[];
  coverImage?: string;
};

export function topicSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getItemYear(item: ContentIndexItem) {
  const date = new Date(item.publishedAt);
  return Number.isNaN(date.getTime()) ? "" : String(date.getFullYear());
}

export async function getContentIndex(locale: LocaleCode): Promise<ContentIndexItem[]> {
  const [posts, dailyItems] = await Promise.all([getRecentPosts(locale), getDailyItems(locale)]);

  const blogItems = posts.map((post) => ({
    id: `blog:${post.href}`,
    source: "blog" as const,
    title: post.title,
    excerpt: post.summary,
    href: post.href,
    publishedAt: post.publishedAt,
    tags: post.tag ? [post.tag] : [],
    coverImage: post.coverImage
  }));

  const daily = dailyItems.map((item) => ({
    id: `daily:${item.id}`,
    source: "daily" as const,
    title: item.contentText.slice(0, 72) || (locale === "zh-cn" ? "未命名动态" : "Untitled note"),
    excerpt: item.contentText,
    href: item.href,
    publishedAt: new Date(item.createdAt * 1000).toISOString(),
    tags: item.tags
  }));

  return [...blogItems, ...daily].sort(
    (left, right) => new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime()
  );
}

export function getTopics(items: ContentIndexItem[]) {
  const topics = new Map<string, string>();

  items.forEach((item) => {
    item.tags.forEach((tag) => {
      const slug = topicSlug(tag);
      if (slug && !topics.has(slug)) topics.set(slug, tag);
    });
  });

  return [...topics.entries()]
    .map(([slug, label]) => ({ slug, label }))
    .sort((left, right) => left.label.localeCompare(right.label));
}
