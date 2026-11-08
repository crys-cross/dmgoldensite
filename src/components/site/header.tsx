import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LanguageSwitcher } from "./language-switcher";

type Props = { locale: Locale; t: Pick<Dictionary, "nav" | "switcher"> };

export function Header({ locale, t }: Props) {
  const links = [
    { href: "#products", label: t.nav.products },
    { href: "#sourcing", label: t.nav.sourcing },
    { href: "#export", label: t.nav.export },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 md:px-10">
        <nav
          className="flex items-center justify-between rounded-full border border-white/20 bg-lagoon-800/45 px-3 py-2.5 backdrop-blur-xl md:px-6"
          style={{ boxShadow: "0 1px 0 rgba(255,255,255,.15) inset, 0 14px 34px -14px rgba(8,30,66,.7)" }}
        >
          <a href="#top" aria-label={t.nav.home} className="flex items-center gap-3">
            <span
              className="grid h-10 w-10 place-items-center rounded-full bg-ivory"
              style={{ boxShadow: "0 6px 16px -6px rgba(8,30,66,.6)" }}
            >
              <Image src="/mark.svg" alt="" width={28} height={28} className="h-7 w-7" priority />
            </span>
            <span className="leading-none whitespace-nowrap">
              <span className="display text-lg font-black tracking-tight">
                <span className="text-ivory">DMG</span> <span className="foil">MARINE</span>
              </span>
              <span className="tag mt-1 hidden text-[9px]! tracking-[.28em]! text-lagoon-100/70 sm:block">
                {t.nav.brandTagline}
              </span>
            </span>
          </a>
          <ul className="hidden items-center gap-8 text-[13px] font-medium tracking-wide md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a className="navlink" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} t={t.switcher} />
            <Button
              nativeButton={false}
              render={<a href="#contact" />}
              className="btn-gold h-auto rounded-full border-0 px-5 py-2.5 text-[12px] font-bold tracking-wider uppercase"
            >
              <span className="sm:hidden">{t.nav.quoteShort}</span>
              <span className="hidden sm:inline">{t.nav.quoteLong}</span>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
