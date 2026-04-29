import type { LocaleCode } from "../data/site";

export function formatDate(value: string, locale: LocaleCode) {
  const dateLocale = locale === "zh-cn" ? "zh-CN" : "en";

  return new Intl.DateTimeFormat(dateLocale, {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(value));
}
