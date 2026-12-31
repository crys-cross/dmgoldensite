"use client";

import { Menu } from "@base-ui/react/menu";
import { CheckIcon, LanguagesIcon } from "lucide-react";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { localeHref, localeInfo, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

type Props = { locale: Locale; t: Dictionary["switcher"] };

export function LanguageSwitcher({ locale, t }: Props) {
  // Keep the visitor's place on the page (e.g. #products) when switching language.
  const [hash, setHash] = useState("");

  return (
    <DropdownMenu onOpenChange={(open) => open && setHash(window.location.hash)}>
      <DropdownMenuTrigger
        aria-label={`${t.label}: ${localeInfo[locale].label}`}
        className="lang-trigger inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 text-[12px] font-bold tracking-wider text-gold-100 sm:px-3.5"
      >
        <LanguagesIcon aria-hidden="true" className="size-4 text-gold-200" strokeWidth={1.75} />
        <span className="hidden sm:inline">{localeInfo[locale].short}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="lang-menu w-56 rounded-2xl p-1.5 text-ivory ring-0"
      >
        {locales.map((l) => {
          const info = localeInfo[l];
          const current = l === locale;
          return (
            <Menu.LinkItem
              key={l}
              href={`${localeHref(l)}${hash}`}
              hrefLang={info.htmlLang}
              lang={info.htmlLang}
              aria-current={current ? "true" : undefined}
              className={cn(
                "lang-item flex items-center gap-3 rounded-xl px-3 py-2.5 outline-none",
                current && "is-current",
              )}
            >
              <span className="grid flex-1 leading-tight">
                <span className="text-[14px] font-semibold">{info.label}</span>
                <span className="text-[11px] text-lagoon-100/65">{info.detail}</span>
              </span>
              <CheckIcon
                aria-label={current ? t.current : undefined}
                aria-hidden={current ? undefined : true}
                className={cn("size-4 text-gold-300", !current && "opacity-0")}
              />
            </Menu.LinkItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
