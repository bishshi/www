import type { APIRoute } from "astro";

export const prerender = true;

const SITE_ORIGIN = "https://www.biss.click";
const routePairs = [
  { zh: "/", en: "/en/" },
  { zh: "/about/", en: "/en/about/" },
  { zh: "/daily/", en: "/en/daily/" },
  { zh: "/projects/", en: "/en/projects/" },
  { zh: "/blog/", en: "/en/blog/" },
  { zh: "/explore/", en: "/en/explore/" },
  { zh: "/now/", en: "/en/now/" },
  { zh: "/uses/", en: "/en/uses/" }
];

function absoluteUrl(path: string) {
  return new URL(path, SITE_ORIGIN).href;
}

function renderUrl(location: string, zh: string, en: string) {
  return [
    "  <url>",
    `    <loc>${absoluteUrl(location)}</loc>`,
    `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${absoluteUrl(zh)}" />`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${absoluteUrl(en)}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(zh)}" />`,
    "  </url>"
  ].join("\n");
}

export const GET: APIRoute = () => {
  const entries = routePairs.flatMap(({ zh, en }) => [renderUrl(zh, zh, en), renderUrl(en, zh, en)]);
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>"
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
};
