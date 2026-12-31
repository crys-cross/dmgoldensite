import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/get-dictionary";
import { HUB, LICENSE, MARKETS, PRODUCTS, SOURCES } from "@/lib/data";
import { Accent } from "./accent";
import { Caustics, Shaft } from "./ambient";
import { Bubbles } from "./bubbles";
import { RouteMap } from "./route-map";

type Props = { t: Pick<Dictionary, "hero" | "map" | "stats" | "places"> };

/** The brand mark. It sits above the headline on small screens and above the intro on wide ones. */
function Emblem({ className }: { className: string }) {
  return <Image src="/mark.webp" alt="" width={720} height={651} sizes="300px" priority className={`float pointer-events-none h-auto ${className}`} />;
}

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
      <div className="hero-depth absolute inset-0" />
      <Bubbles />

      <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-5 pt-28 pb-12 md:px-10 md:pt-32 lg:pt-36 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Emblem className="mb-6 w-40 md:w-52 lg:hidden" />
          <p className="eyebrow mb-6 inline-flex items-center rounded-full border border-gold-200/30 bg-lagoon-800/45 px-4 py-1.5 text-[10px]! tracking-[.16em]! whitespace-nowrap text-gold-100! backdrop-blur-sm sm:text-[11px]! sm:tracking-[.26em]!">
            {t.hero.eyebrow}
          </p>
          <h1
            className="display text-[46px] font-black text-ivory sm:text-7xl lg:text-[92px]"
            style={{ textShadow: "0 4px 30px rgba(10,40,92,.35)" }}
          >
            <Accent parts={t.hero.headline} foil />
          </h1>
        </div>
        <div className="lg:col-span-5 lg:pb-3">
          <Emblem className="mb-8 hidden w-64 lg:block xl:w-72" />
          <p className="max-w-md text-[17px] text-ivory">{t.hero.intro}</p>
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
              <dd className="display mt-2 text-gold-300 text-5xl font-black">{s.value}</dd>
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
