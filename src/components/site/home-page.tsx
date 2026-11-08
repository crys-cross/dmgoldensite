import type { Metadata } from "next";
import { languageAlternates, localeHref, localeInfo, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Contact } from "./contact";
import { Credentials } from "./credentials";
import { DepthGauge } from "./depth-gauge";
import { ExportBoard } from "./export-board";
import { Header } from "./header";
import { Hero } from "./hero";
import { Products } from "./products";
import { RevealObserver } from "./reveal-observer";
import { Sourcing } from "./sourcing";

export async function homeMetadata(locale: Locale): Promise<Metadata> {
  const t = await getDictionary(locale);
  return {
    metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: localeHref(locale), languages: languageAlternates },
    openGraph: { title: t.meta.title, description: t.meta.description, locale: localeInfo[locale].htmlLang.replace("-", "_") },
  };
}

export async function HomePage({ locale }: { locale: Locale }) {
  const t = await getDictionary(locale);
  return (
    <>
      <DepthGauge />
      <Header locale={locale} t={t} />
      <main>
        <Hero t={t} />
        <Products t={{ products: t.products, species: t.species }} />
        <Sourcing t={t} />
        <ExportBoard t={t} />
        <Credentials t={t.credentials} />
      </main>
      <Contact t={t.contact} footer={t.footer} />
      <RevealObserver />
    </>
  );
}
