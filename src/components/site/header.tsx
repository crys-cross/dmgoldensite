import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import { MotionToggle } from "./motion-toggle";

type Props = { locale: Locale; t: Pick<Dictionary, "nav" | "switcher" | "motion"> };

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
          <a href="#top" aria-label={t.nav.home} className="flex items-center gap-2 sm:gap-3">
            <span
              className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-300"
              style={{ boxShadow: "0 6px 16px -6px rgba(8,30,66,.6)" }}
            >
              <Image src="/mark.webp" alt="" width={72} height={65} className="h-auto w-9" priority />
            </span>
            <span className="leading-none whitespace-nowrap max-[359px]:hidden">
              <span className="display block text-[17px] font-black tracking-tight sm:text-lg">
                <span className="text-ivory max-sm:block">DM</span> <span className="text-gold-300 max-sm:block">GOLDEN</span>
              </span>
              <span className="tag mt-1 hidden text-[9px]! tracking-[.28em]! text-lagoon-100/80 sm:block lg:hidden xl:block">
                {t.nav.brandTagline}
              </span>
            </span>
          </a>
          <ul className="hidden items-center gap-6 text-[13px] font-medium tracking-wide lg:flex xl:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a className="navlink flex h-11 items-center" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <MotionToggle t={t.motion} />
            <LanguageSwitcher locale={locale} t={t.switcher} />
            <Button
              nativeButton={false}
              render={<a href="#contact" />}
              className="btn-gold h-11 rounded-full border-0 px-3 py-0 min-[380px]:px-4 sm:px-5 text-[12px] font-bold tracking-wider uppercase"
            >
              <span className="sm:hidden">{t.nav.quoteShort}</span>
              <span className="hidden sm:inline">{t.nav.quoteLong}</span>
            </Button>
            <MobileMenu label={t.nav.menu} links={links} motion={t.motion} />
          </div>
        </nav>
      </div>
    </header>
  );
}
