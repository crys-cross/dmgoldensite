import { notFound } from "next/navigation";
import { HomePage, homeMetadata } from "@/components/site/home-page";
import { hasLocale, translatedLocales } from "@/i18n/config";

export const generateStaticParams = () => translatedLocales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  return hasLocale(lang) ? homeMetadata(lang) : {};
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang) || lang === "en") notFound();
  return <HomePage locale={lang} />;
}
