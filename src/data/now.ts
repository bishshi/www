import type { LocaleCode } from "./site";

type NowEntry = {
  period: string;
  title: string;
  detail: string;
  state: "doing" | "next";
};

type NowCopy = {
  title: string;
  lead: string;
  updatedLabel: string;
  updatedAt: string;
  entries: NowEntry[];
};

const nowCopy: Record<LocaleCode, NowCopy> = {
  "zh-cn": {
    title: "现在",
    lead: "一份会随工作和学习节奏更新的简短记录。这里不追求完整履历，只说明眼下真正投入的事情。",
    updatedLabel: "最近更新",
    updatedAt: "2026-09",
    entries: [
      { period: "正在进行", title: "用 AI 加速真实项目", detail: "把想法、实现、验证和复盘连接成可重复的工作流。", state: "doing" },
      { period: "正在学习", title: "计算机视觉与 OpenCV", detail: "通过练习、实验代码和笔记，把零散学习沉淀成可复用的理解。", state: "doing" },
      { period: "下一步", title: "持续写作与整理", detail: "把项目中的判断、工具和方法整理成更容易检索的长期内容。", state: "next" }
    ]
  },
  en: {
    title: "Now",
    lead: "A short, living record of what I am actually spending time on. It is not a full résumé; it is the current focus.",
    updatedLabel: "Last updated",
    updatedAt: "Sep 2026",
    entries: [
      { period: "In progress", title: "Using AI to move real projects forward", detail: "Connecting ideas, implementation, validation, and reflection into repeatable workflows.", state: "doing" },
      { period: "Learning", title: "Computer vision and OpenCV", detail: "Turning exercises, experiments, and notes into knowledge I can return to.", state: "doing" },
      { period: "Next", title: "Writing and organizing", detail: "Making project decisions, tools, and methods easier to find and reuse over time.", state: "next" }
    ]
  }
};

export function getNowCopy(locale: LocaleCode) {
  return nowCopy[locale];
}
