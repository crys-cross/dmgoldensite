import { notFound } from "next/navigation";
import { RootDocument } from "@/components/site/root-document";
import { hasLocale, translatedLocales } from "@/i18n/config";

export const generateStaticParams = () => translatedLocales.map((lang) => ({ lang }));

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang) || lang === "en") notFound();
  return <RootDocument locale={lang}>{children}</RootDocument>;
}
