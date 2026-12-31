"use client";

import { Menu } from "@base-ui/react/menu";
import { MenuIcon, PauseIcon, PlayIcon } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { Dictionary } from "@/i18n/get-dictionary";
import { useMotion } from "@/lib/motion";

type Props = { label: string; links: { href: string; label: string }[]; motion: Dictionary["motion"] };

const itemClass = "lang-item flex min-h-11 items-center gap-3 rounded-xl px-4 text-[15px] font-semibold outline-none";

/** Section links and the animation switch, for screens too narrow for the full header. */
export function MobileMenu({ label, links, motion }: Props) {
  const { on, toggle } = useMotion();
  const Icon = on ? PauseIcon : PlayIcon;

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger aria-label={label} className="lang-trigger grid size-11 shrink-0 place-items-center rounded-full text-gold-200 lg:hidden">
        <MenuIcon aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="lang-menu w-60 rounded-2xl p-1.5 text-ivory ring-0">
        {links.map((l) => (
          <Menu.LinkItem key={l.href} href={l.href} closeOnClick className={itemClass}>
            {l.label}
          </Menu.LinkItem>
        ))}
        <Menu.Separator className="mx-3 my-1.5 h-px bg-gold-200/20" />
        <Menu.Item closeOnClick={false} onClick={toggle} className={`${itemClass} text-lagoon-100`}>
          <Icon aria-hidden="true" className="size-4 text-gold-200" strokeWidth={1.75} />
          {on ? motion.pause : motion.play}
        </Menu.Item>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
