import type { Dictionary } from "@/i18n/get-dictionary";
import { LICENSE } from "@/lib/data";
import { Accent } from "./accent";

export function Credentials({ t }: { t: Dictionary["credentials"] }) {
  return (
    <section className="zone-deeper relative py-[112px]">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="surface-elev reveal relative grid items-center gap-10 overflow-hidden rounded-[32px] p-8 md:grid-cols-[auto_1fr_auto] md:p-14">
          <div className="scales pointer-events-none absolute inset-0 opacity-40" />
          <div
            className="relative mx-auto grid h-36 w-36 place-items-center rounded-full"
            style={{
              background: "conic-gradient(from 200deg, #B88600, #FFF3C9, #F2B705, #8A6500, #FFD55A, #B88600)",
              boxShadow: "0 20px 50px -10px rgba(242,183,5,.45)",
            }}
          >
            <div className="grid h-[124px] w-[124px] place-items-center rounded-full bg-lagoon-800" style={{ boxShadow: "inset 0 2px 10px rgba(8,30,66,.6)" }}>
              <svg viewBox="0 0 24 24" className="h-14 w-14" fill="none" stroke="#FFD55A" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d="M12 2l7 3v6c0 5-3.5 9-7 11-3.5-2-7-6-7-11V5l7-3z" />
                <path d="M8.5 12l2.5 2.5L16 9.5" />
              </svg>
            </div>
          </div>
          <div className="relative">
            <p className="eyebrow mb-3">{t.eyebrow}</p>
            <h2 className="display text-3xl font-black md:text-4xl">
              <Accent parts={t.headline} />
            </h2>
            <p className="mt-4 text-ivory/75">{t.body}</p>
          </div>
          <div className="relative rounded-2xl border border-gold-300/40 bg-lagoon-900/40 px-6 py-5 text-center" style={{ boxShadow: "0 0 0 4px rgba(255,213,90,.06)" }}>
            <p className="tag text-lagoon-100/60">{t.licenseLabel}</p>
            <p className="mt-1 font-mono text-lg font-bold whitespace-nowrap text-gold-200">{LICENSE}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
