import type { LocaleCode } from "./site";

type UseGroup = {
  title: string;
  description: string;
  items: { name: string; note: string; href?: string }[];
};

type UsesCopy = { title: string; lead: string; groups: UseGroup[] };

const usesCopy: Record<LocaleCode, UsesCopy> = {
  "zh-cn": {
    title: "工具与资源",
    lead: "我长期在用或愿意推荐的工具。只保留真正进入日常工作流的选择。",
    groups: [
      { title: "构建", description: "从想法到可运行项目。", items: [
        { name: "Astro", note: "本网站的内容与页面框架。", href: "https://astro.build" },
        { name: "TypeScript", note: "让前端和工具代码更容易维护。", href: "https://www.typescriptlang.org" },
        { name: "Vercel", note: "部署与边缘缓存。", href: "https://vercel.com" }
      ] },
      { title: "学习", description: "把学习过程留下来。", items: [
        { name: "OpenCV", note: "计算机视觉练习与实验。", href: "https://opencv.org" },
        { name: "Memos", note: "短记录、碎片想法与日常动态。", href: "https://usememos.com" }
      ] },
      { title: "写作与整理", description: "为未来的自己留下可检索的上下文。", items: [
        { name: "RSS", note: "让长文保持开放、可订阅。" },
        { name: "GitHub / Gitea", note: "保存项目、实验与公开代码。", href: "https://github.com" }
      ] }
    ]
  },
  en: {
    title: "Uses and resources",
    lead: "Tools I use regularly or would genuinely recommend. This is deliberately short: only things that are part of the workflow.",
    groups: [
      { title: "Building", description: "From an idea to a running project.", items: [
        { name: "Astro", note: "The content and page framework behind this site.", href: "https://astro.build" },
        { name: "TypeScript", note: "Keeps frontend and tooling code maintainable.", href: "https://www.typescriptlang.org" },
        { name: "Vercel", note: "Deployment and edge caching.", href: "https://vercel.com" }
      ] },
      { title: "Learning", description: "Leaving a useful trail while learning.", items: [
        { name: "OpenCV", note: "Computer-vision exercises and experiments.", href: "https://opencv.org" },
        { name: "Memos", note: "Short notes, fragments, and daily updates.", href: "https://usememos.com" }
      ] },
      { title: "Writing and organizing", description: "Keeping context that future me can find.", items: [
        { name: "RSS", note: "Keeps longer writing open and subscribable." },
        { name: "GitHub / Gitea", note: "Homes for projects, experiments, and public code.", href: "https://github.com" }
      ] }
    ]
  }
};

export function getUsesCopy(locale: LocaleCode) {
  return usesCopy[locale];
}
