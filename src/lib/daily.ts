import { getSiteCopy, type LocaleCode } from "../data/site";

const DAILY_API_URL = "https://mm.biss.click/api/echo/page";
const DAILY_DETAIL_BASE_URL = "https://mm.biss.click/echo";

export type DailyImage = {
  url: string;
  width?: number;
  height?: number;
  alt: string;
};

export type DailyItem = {
  id: string;
  href: string;
  contentHtml: string;
  contentText: string;
  username: string;
  createdAt: number;
  tags: string[];
  images: DailyImage[];
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatContent(content: string) {
  const safe = escapeHtml(content);

  return safe
    .replace(
      /\[(.*?)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="nofollow noopener">$1</a>'
    )
    .replace(/- \[ \]/g, "□ ")
    .replace(/- \[x\]/gi, "■ ")
    .replace(/\n/g, "<br>");
}

function stripMarkup(content: string) {
  return content.replace(/\[(.*?)\]\((https?:\/\/[^\s)]+)\)/g, "$1").replace(/\s+/g, " ").trim();
}

function getFallbackDaily(locale: LocaleCode): DailyItem[] {
  const zh: DailyItem[] = [
    {
      id: "daily-fallback-1",
      href: `${DAILY_DETAIL_BASE_URL}/daily-fallback-1`,
      contentHtml: "这里会展示你的日常动态。接口不可用时，会先回退到这个占位状态。",
      contentText: "这里会展示你的日常动态。接口不可用时，会先回退到这个占位状态。",
      username: "biss",
      createdAt: Math.floor(Date.now() / 1000),
      tags: ["占位"],
      images: []
    }
  ];

  const en: DailyItem[] = [
    {
      id: "daily-fallback-1",
      href: `${DAILY_DETAIL_BASE_URL}/daily-fallback-1`,
      contentHtml: "Your daily updates will appear here. This placeholder is used when the remote feed is unavailable.",
      contentText: "Your daily updates will appear here. This placeholder is used when the remote feed is unavailable.",
      username: "biss",
      createdAt: Math.floor(Date.now() / 1000),
      tags: ["Fallback"],
      images: []
    }
  ];

  return locale === "zh-cn" ? zh : en;
}

export async function getDailyItems(locale: LocaleCode): Promise<DailyItem[]> {
  try {
    const response = await fetch(DAILY_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        page: 1,
        pageSize: 30
      })
    });

    if (!response.ok) {
      throw new Error(`Daily request failed with ${response.status}`);
    }

    const data = await response.json();
    const items = Array.isArray(data?.data?.items) ? data.data.items : [];

    return items.map((item: any) => {
      const content = String(item.content ?? "");
      const id = String(item.id ?? crypto.randomUUID());
      const images = Array.isArray(item.echo_files)
        ? item.echo_files
            .map((fileItem: any) => fileItem?.file)
            .filter(Boolean)
            .filter((file: any) => file.category === "image" && file.url)
            .map((file: any) => ({
              url: String(file.url),
              width: typeof file.width === "number" ? file.width : undefined,
              height: typeof file.height === "number" ? file.height : undefined,
              alt: content || "Daily image"
            }))
        : [];

      return {
        id,
        href: `${DAILY_DETAIL_BASE_URL}/${id}`,
        contentHtml: formatContent(content),
        contentText: stripMarkup(content),
        username: String(item.username ?? getSiteCopy(locale).site.name),
        createdAt: Number(item.created_at ?? Math.floor(Date.now() / 1000)),
        tags:
          Array.isArray(item.tags) && item.tags.length
            ? item.tags.map((tag: any) => String(tag.name ?? "")).filter(Boolean)
            : [],
        images
      } satisfies DailyItem;
    });
  } catch (error) {
    console.warn("Falling back to placeholder daily items because the remote feed could not be loaded.", error);
    return getFallbackDaily(locale);
  }
}
