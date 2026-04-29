import { getRelativeLocaleUrl } from "astro:i18n";
import { defaultLocale, locales, type LocaleCode } from "../data/site";

export const pagePaths = {
  home: "",
  about: "about",
  focus: "focus",
  projects: "projects",
  blog: "blog"
} as const;

export type PageKey = keyof typeof pagePaths;

export function isLocale(value: string | undefined): value is LocaleCode {
  return Boolean(value && locales.includes(value as LocaleCode));
}

export function normalizeLocale(value: string | undefined): LocaleCode {
  return isLocale(value) ? value : defaultLocale;
}

export function getPageUrl(locale: LocaleCode, page: PageKey) {
  return getRelativeLocaleUrl(locale, pagePaths[page]);
}

export function getAlternateLocale(locale: LocaleCode): LocaleCode {
  return locale === "zh-cn" ? "en" : "zh-cn";
}
