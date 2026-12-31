"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { useMotion } from "@/lib/motion";

/** Turns the page's animation on or off. Smaller screens have the same control inside the menu. */
export function MotionToggle({ t }: { t: Dictionary["motion"] }) {
  const { on, toggle } = useMotion();
  const Icon = on ? PauseIcon : PlayIcon;
  const label = on ? t.pause : t.play;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="lang-trigger hidden size-11 place-items-center rounded-full text-gold-200 lg:grid"
    >
      <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
    </button>
  );
}
