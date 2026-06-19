import { getSiteCopy, type LocaleCode, type PostCard } from "../data/site";

const FEED_URL = "https://blog.biss.click/rss.xml";

function decodeXml(value: string) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(Number.parseInt(code, 16)))
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

function stripHtml(value: string) {
  return decodeXml(value)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/p>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/<[^>]*$/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchFirst(input: string, pattern: RegExp) {
  return input.match(pattern)?.[1]?.trim() ?? "";
}

function readTag(input: string, tagName: string) {
  return matchFirst(input, new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i"));
}

function readAttribute(input: string, tagName: string, attributeName: string, contains = "") {
  const tags = input.match(new RegExp(`<${tagName}\\b[^>]*>`, "gi")) ?? [];
  const tag = tags.find((candidate) => candidate.includes(contains));

  if (!tag) {
    return "";
  }

  return matchFirst(tag, new RegExp(`${attributeName}=["']([^"']+)["']`, "i"));
}

function normalizePost(post: PostCard): PostCard {
  return {
    ...post,
    summary: post.summary.slice(0, 140),
    tag: post.tag || "Blog"
  };
}

function parseRssItems(xml: string): PostCard[] {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];

  return items
    .map((item) => {
      const description = readTag(item, "description") || readTag(item, "content:encoded");

      return normalizePost({
        title: stripHtml(readTag(item, "title")),
        summary: stripHtml(description),
        href: decodeXml(readTag(item, "link")),
        publishedAt: readTag(item, "pubDate") || readTag(item, "dc:date"),
        tag: stripHtml(readTag(item, "category")) || "Blog",
        coverImage:
          readAttribute(item, "enclosure", "url", "image/") ||
          readAttribute(item, "media:content", "url", "image/") ||
          readAttribute(item, "media:thumbnail", "url")
      });
    })
    .filter((post) => post.title && post.href && post.publishedAt);
}

function parseAtomEntries(xml: string): PostCard[] {
  const entries = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) ?? [];

  return entries
    .map((entry) =>
      normalizePost({
        title: stripHtml(readTag(entry, "title")),
        summary: stripHtml(readTag(entry, "summary") || readTag(entry, "content")),
        href: readAttribute(entry, "link", "href", "alternate") || readAttribute(entry, "link", "href"),
        publishedAt: readTag(entry, "published") || readTag(entry, "updated"),
        tag: readAttribute(entry, "category", "term") || "Blog",
        coverImage: readAttribute(entry, "link", "href", "enclosure")
      })
    )
    .filter((post) => post.title && post.href && post.publishedAt);
}

function parseFeed(xml: string): PostCard[] {
  return [...parseRssItems(xml), ...parseAtomEntries(xml)];
}

export async function getRecentPosts(locale: LocaleCode): Promise<PostCard[]> {
  try {
    const response = await fetch(FEED_URL, {
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml"
      }
    });

    if (!response.ok) {
      throw new Error(`Feed request failed with ${response.status}`);
    }

    const xml = await response.text();
    const posts = parseFeed(xml);

    if (posts.length > 0) {
      return posts;
    }
  } catch (error) {
    console.warn("Falling back to sample posts because the blog feed could not be parsed.", error);
  }

  return getSiteCopy(locale).samplePosts;
}
