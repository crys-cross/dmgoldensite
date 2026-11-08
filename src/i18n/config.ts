export const locales = ["en", "zh-CN", "zh-TW", "vi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Translated locales served under /[lang]; English lives at the site root. */
export const translatedLocales = locales.filter((l) => l !== defaultLocale) as Exclude<Locale, "en">[];

type LocaleInfo = {
  /** Value for <html lang> and hreflang */
  htmlLang: string;
  /** Name of the language in its own script, shown in the switcher menu */
  label: string;
  /** Secondary line in the menu (dialect / script) */
  detail: string;
  /** Compact badge on the switcher trigger */
  short: string;
};

export const localeInfo: Record<Locale, LocaleInfo> = {
  en: { htmlLang: "en", label: "English", detail: "English", short: "EN" },
  "zh-CN": { htmlLang: "zh-CN", label: "简体中文", detail: "普通话", short: "简" },
  "zh-TW": { htmlLang: "zh-TW", label: "繁體中文", detail: "國語（台灣）", short: "繁" },
  vi: { htmlLang: "vi", label: "Tiếng Việt", detail: "Vietnamese", short: "VI" },
};

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const localeHref = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}`);

/** hreflang alternates for metadata. */
export const languageAlternates = Object.fromEntries([
  ...locales.map((l) => [localeInfo[l].htmlLang, localeHref(l)]),
  ["x-default", "/"],
]);

/** Replace `{key}` placeholders. */
export const fmt = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
