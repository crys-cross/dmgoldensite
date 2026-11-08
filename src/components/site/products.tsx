"use client";

import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { fmt } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { CATEGORIES, PRODUCTS, pad2, type Product } from "@/lib/data";
import { Accent } from "./accent";
import { Shaft } from "./ambient";

type Filter = (typeof CATEGORIES)[number];
type T = Pick<Dictionary, "products" | "species">;

function ProductCard({ product, index, hidden, t }: { product: Product; index: number; hidden: boolean; t: T }) {
  const name = t.species[product.id as keyof T["species"]];
  return (
    // display is toggled via style (not className) so the imperatively-added `.in` reveal class survives re-renders
    <a href="#contact" className="card reveal group relative block rounded-[22px]" style={{ display: hidden ? "none" : undefined }}>
      <Card className="surface-elev h-full gap-0 overflow-hidden rounded-[22px] bg-transparent py-0 text-ivory ring-0">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.image}
            alt={fmt(t.products.imageAlt, { name, latin: product.latin })}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#2F7CC0] opacity-25 mix-blend-multiply" />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-40" />
          <Badge
            variant="outline"
            className="tag absolute top-4 left-4 h-auto text-[11px] rounded-full border-gold-200/40 bg-lagoon-900/40 px-3 py-1 font-normal text-gold-100 backdrop-blur-sm"
          >
            {t.products.categories[product.category]}
          </Badge>
          <Badge
            className="tag absolute top-4 right-4 h-auto text-[11px] rounded-full px-3 py-1 font-bold text-ink"
            style={{ background: "linear-gradient(180deg,#FFE38A,#F2B705)" }}
          >
            {pad2(index + 1)}
          </Badge>
        </div>
        <div className="relative flex items-end justify-between gap-3 p-5">
          <div>
            <h3 className="display text-xl leading-tight font-black text-ivory">{name}</h3>
            <p className="display mt-1 text-[15px] text-gold-200 italic">{product.latin}</p>
          </div>
          <span
            aria-hidden="true"
            className="arrow relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-gold-200/35 text-gold-200"
          >
            <span className="arrow-fill absolute inset-0 rounded-full" style={{ background: "linear-gradient(180deg,#FFE38A,#F2B705)" }} />
            <span className="relative group-hover:text-ink">→</span>
          </span>
        </div>
      </Card>
      <div
        className="glint pointer-events-none absolute inset-0 rounded-[22px]"
        style={{ boxShadow: "inset 0 0 0 1px rgba(255,213,90,.6), 0 30px 60px -25px rgba(242,183,5,.4)" }}
      />
    </a>
  );
}

export function Products({ t }: { t: T }) {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <section id="products" className="zone-shallow relative isolate overflow-hidden py-[112px]">
      <Shaft left="70%" rotate={16} opacity={0.5} width="14%" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="reveal mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">{fmt(t.products.eyebrow, { count: PRODUCTS.length })}</p>
            <h2 className="display text-5xl font-black md:text-7xl">
              <Accent parts={t.products.headline} />
            </h2>
          </div>
          <ToggleGroup
            aria-label={t.products.filterLabel}
            value={[filter]}
            onValueChange={(v) => v[0] && setFilter(v[0] as Filter)}
            className="flex-wrap gap-2"
          >
            {CATEGORIES.map((c) => (
              <ToggleGroupItem
                key={c}
                value={c}
                className="chip tag h-auto min-w-0 text-[11px] rounded-full px-4 py-2 font-normal"
              >
                {t.products.categories[c]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} t={t} hidden={filter !== "all" && p.category !== filter} />
          ))}
        </div>
      </div>
    </section>
  );
}
