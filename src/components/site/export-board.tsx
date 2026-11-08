import { Badge } from "@/components/ui/badge";
import type { Dictionary } from "@/i18n/get-dictionary";
import { MARKETS } from "@/lib/data";
import { Accent } from "./accent";
import { Shaft } from "./ambient";

export function ExportBoard({ t }: { t: Pick<Dictionary, "exportBoard" | "places"> }) {
  return (
    <section id="export" className="zone-deep relative isolate overflow-hidden py-[112px]">
      <Shaft left="44%" rotate={6} opacity={0.45} width="16%" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">{t.exportBoard.eyebrow}</p>
            <h2 className="display text-5xl font-black md:text-7xl">
              <Accent parts={t.exportBoard.headline} />
            </h2>
          </div>
          <p className="max-w-md text-ivory/80">{t.exportBoard.body}</p>
        </div>
        <div className="surface-elev surface-float reveal relative overflow-hidden rounded-3xl">
          <div className="scales pointer-events-none absolute inset-0 opacity-30" />
          <div className="tag relative hidden grid-cols-[1fr_1fr_2fr_auto] gap-6 border-b border-gold-200/15 px-8 py-4 text-lagoon-100/60 md:grid">
            <span>{t.exportBoard.colFrom}</span>
            <span>{t.exportBoard.colTo}</span>
            <span>{t.exportBoard.colMarket}</span>
            <span>{t.exportBoard.colStatus}</span>
          </div>
          <ul className="relative divide-y divide-gold-200/10">
            {MARKETS.map((m, i) => (
              <li
                key={m.code}
                className="grid grid-cols-[auto_auto_1fr] items-center gap-4 px-5 py-5 md:grid-cols-[1fr_1fr_2fr_auto] md:gap-6 md:px-8"
              >
                <span className="font-mono text-xl font-bold text-lagoon-100/70 md:text-2xl">MNL</span>
                <span className="foil font-mono text-xl font-bold md:text-2xl">→ {m.code}</span>
                <span className="display text-xl font-extrabold md:text-2xl">{t.places[m.code as keyof Dictionary["places"]]}</span>
                <Badge
                  variant="outline"
                  className="tag hidden h-auto text-[11px] items-center rounded-full border-gold-300/40 bg-lagoon-900/30 px-3 py-1.5 font-normal text-gold-100 md:inline-flex"
                >
                  <span
                    className="blink mr-2 inline-block h-2 w-2 rounded-full bg-gold-300"
                    style={{ animationDelay: `${i * 0.3}s`, boxShadow: "0 0 8px rgba(255,213,90,.9)" }}
                  />
                  {t.exportBoard.status}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
