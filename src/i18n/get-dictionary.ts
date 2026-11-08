import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  "zh-CN": () => import("./dictionaries/zh-CN").then((m) => m.default),
  "zh-TW": () => import("./dictionaries/zh-TW").then((m) => m.default),
  vi: () => import("./dictionaries/vi").then((m) => m.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();

export type { Dictionary };
