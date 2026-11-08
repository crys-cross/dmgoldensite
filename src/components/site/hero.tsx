import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/get-dictionary";
import { HUB, LICENSE, MARKETS, PRODUCTS, SOURCES } from "@/lib/data";
import { Accent } from "./accent";
import { Caustics, Shaft } from "./ambient";
import { Particles } from "./particles";
import { RouteMap } from "./route-map";

type Props = { t: Pick<Dictionary, "hero" | "map" | "stats" | "places"> };

export function Hero({ t }: Props) {
  const stats = [
    { label: t.stats.sourcingRegions, value: SOURCES.length },
    { label: t.stats.exportMarkets, value: MARKETS.length },
    { label: t.stats.liveSpecies, value: PRODUCTS.length },
  ];
  const placeNames = Object.fromEntries([HUB, ...SOURCES, ...MARKETS].map((p) => [p.code, t.places[p.code as keyof typeof t.places]]));

  return (
    <section id="top" className="zone-surface grain relative isolate overflow-hidden">
      <div aria-hidden="true" className="surface-fade absolute inset-0 overflow-hidden">
        <Caustics seed={3} variant="a" />
        <Caustics seed={11} variant="b" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-white/25 to-transparent" />
      <Shaft left="52%" rotate={14} />
      <Shaft left="68%" rotate={20} delay="-4s" width="10%" />
      <Shaft left="34%" rotate={8} delay="-7s" width="12%" />
      <Shaft left="14%" rotate={4} delay="-2s" width="8%" />
      <div className="scales absolute inset-0 opacity-50" />
      <Particles />

      {/* Emblem watermark */}
      <div aria-hidden="true" className="pointer-events-none absolute top-[40px] right-[-170px] hidden h-[520px] w-[520px] lg:block">
        <div
          className="absolute inset-[-10%] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,213,90,.22), rgba(159,211,238,.12) 45%, transparent 70%)" }}
        />
        <div className="absolute inset-0 rounded-full border border-gold-200/20" />
        <div className="absolute inset-[8%] rounded-full border border-gold-200/10" />
        <Image
          src="/mark.svg"
          alt=""
          width={520}
          height={520}
          className="float relative w-full p-[12%] opacity-[.12]"
          style={{ filter: "saturate(.6)" }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-5 pt-36 pb-12 md:px-10 md:pt-44 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-6 inline-flex items-center rounded-full border border-gold-200/30 bg-lagoon-800/45 px-4 py-1.5 text-[10px]! tracking-[.16em]! whitespace-nowrap text-gold-100! backdrop-blur-sm sm:text-[11px]! sm:tracking-[.26em]!">
            <span className="blink mr-3 inline-block h-2 w-2 rounded-full bg-gold-300" style={{ boxShadow: "0 0 10px rgba(255,213,90,.9)" }} />
            {t.hero.eyebrow}
          </p>
          <h1
            className="display text-[46px] font-black text-ivory sm:text-7xl lg:text-[92px]"
            style={{ textShadow: "0 4px 30px rgba(10,40,92,.35)" }}
          >
            <Accent parts={t.hero.headline} />
          </h1>
        </div>
        <div className="lg:col-span-5 lg:pb-3">
          <p className="max-w-md text-[17px] text-white/85">{t.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              nativeButton={false}
              render={<a href="#export" />}
              className="btn-gold h-auto rounded-full border-0 px-7 py-3.5 text-[13px] font-bold tracking-wider uppercase"
            >
              {t.hero.ctaRoutes}
            </Button>
            <Button
              nativeButton={false}
              render={<a href="#products" />}
              variant="ghost"
              className="btn-ghost h-auto rounded-full px-7 py-3.5 text-[13px] font-semibold tracking-wider uppercase backdrop-blur-sm hover:bg-[rgba(235,248,255,.06)] hover:text-gold-100"
            >
              {t.hero.ctaProducts}
            </Button>
          </div>
        </div>
      </div>

      <div className="reveal relative mx-auto max-w-7xl px-3 pb-6 md:px-10">
        <RouteMap t={t.map} places={placeNames} />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-16 md:px-10">
        <div className="foil-rule mb-8" />
        <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="eyebrow text-lagoon-100/75!">{s.label}</dt>
              <dd className="display foil mt-2 text-5xl font-black">{s.value}</dd>
            </div>
          ))}
          <div>
            <dt className="eyebrow text-lagoon-100/75!">{t.stats.license}</dt>
            <dd className="mt-4 font-mono text-[15px] font-bold whitespace-nowrap text-gold-200 sm:text-lg">{LICENSE}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
