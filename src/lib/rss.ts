import { getSiteCopy, type LocaleCode, type PostCard } from "../data/site";

const FEED_URL = "https://blog.biss.click/atom.xml";

function decodeXml(value: string) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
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

function parseAtomFeed(xml: string): PostCard[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];

  return entries
    .map((entry) => {
      const title = stripHtml(matchFirst(entry, /<title>([\s\S]*?)<\/title>/));
      const summaryRaw = matchFirst(entry, /<summary[^>]*>([\s\S]*?)<\/summary>/);
      const href = matchFirst(entry, /<link[^>]*href="([^"]+)"[^>]*rel="alternate"[^>]*\/?>/);
      const coverImage = matchFirst(
        entry,
        /<link[^>]*href="([^"]+)"[^>]*rel="enclosure"[^>]*type="image\/[^"]+"[^>]*\/?>/
      );
      const publishedAt =
        matchFirst(entry, /<published>([\s\S]*?)<\/published>/) ||
        matchFirst(entry, /<updated>([\s\S]*?)<\/updated>/);
      const tag = matchFirst(entry, /<category[^>]*term="([^"]+)"/) || "Blog";

      return {
        title,
        summary: stripHtml(summaryRaw).slice(0, 140),
        href,
        publishedAt,
        tag,
        coverImage
      };
    })
    .filter((post) => post.title && post.href && post.publishedAt);
}

export async function getRecentPosts(locale: LocaleCode): Promise<PostCard[]> {
  try {
    const response = await fetch(FEED_URL, {
      headers: {
        Accept: "application/atom+xml, application/xml, text/xml"
      }
    });

    if (!response.ok) {
      throw new Error(`Feed request failed with ${response.status}`);
    }

    const xml = await response.text();
    const posts = parseAtomFeed(xml);

    if (posts.length > 0) {
      return posts;
    }
  } catch (error) {
    console.warn("Falling back to sample posts because the Atom feed could not be parsed.", error);
  }

  return getSiteCopy(locale).samplePosts;
}
