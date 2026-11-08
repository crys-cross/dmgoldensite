import Image from "next/image";
import type { Dictionary } from "@/i18n/get-dictionary";
import { SOURCES, pad2 } from "@/lib/data";
import { Accent } from "./accent";
import { Particles } from "./particles";

export function Sourcing({ t }: { t: Pick<Dictionary, "sourcing" | "places"> }) {
  return (
    <section id="sourcing" className="zone-mid grain relative isolate overflow-hidden py-[112px]">
      <div className="foil-rule absolute inset-x-0 top-0 h-px opacity-40" />
      <Particles sparse />
      <div className="relative z-[1] mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="reveal relative lg:col-span-5">
          <div className="surface-float relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image
              src="/images/sourcing-live-holding.webp"
              alt={t.sourcing.imageAlt}
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#2366A8] opacity-40 mix-blend-multiply" />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <p className="eyebrow mb-2">{t.sourcing.photoEyebrow}</p>
              <p className="display text-3xl font-black">
                <Accent parts={t.sourcing.photoTitle} breakBefore />
              </p>
            </div>
          </div>
          <div className="surface-elev absolute -top-6 -right-3 rounded-2xl px-6 py-5 md:-right-10">
            <p className="tag text-lagoon-100/70">{t.sourcing.hubTag}</p>
            <p className="display foil text-2xl font-black">MNL</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow reveal mb-4">{t.sourcing.eyebrow}</p>
          <h2 className="display reveal mb-6 text-5xl font-black md:text-6xl">
            <Accent parts={t.sourcing.headline} breakBefore />
          </h2>
          <p className="reveal mb-12 max-w-lg text-ivory/80">
            {t.sourcing.body}
          </p>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {SOURCES.map((s, i) => (
              <li key={s.code} className="reveal flex items-center gap-5 border-t border-gold-200/20 py-5">
                <span className="display text-gold-300 italic">{pad2(i + 1)}</span>
                <span className="display flex-1 text-2xl font-semibold">{t.places[s.code as keyof Dictionary["places"]]}</span>
                <span className="rounded-lg border border-gold-200/25 bg-lagoon-900/30 px-3 py-1.5 font-mono text-[12px] font-bold whitespace-nowrap text-gold-200">
                  {s.code} → MNL
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
