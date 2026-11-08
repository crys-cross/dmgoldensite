"use client";

import { useEffect, useRef, useState } from "react";
import { HUB, MARKETS, SOURCES, curve, project } from "@/lib/data";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

const LONS = [100, 105, 110, 115, 120, 125, 130];
const LATS = [0, 5, 10, 15, 20, 25];
const [hx, hy] = project(HUB.lon, HUB.lat);

type Props = { t: Dictionary["map"]; places: Record<string, string> };

export function RouteMap({ t, places }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    // On narrow screens, open the swipeable map centred on the hub
    const scroller = scrollRef.current;
    if (scroller && scroller.scrollWidth > scroller.clientWidth) {
      scroller.scrollLeft = (hx / 1200) * scroller.scrollWidth - scroller.clientWidth * 0.6;
    }
    const svg = svgRef.current;
    if (!svg) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className="surface-float relative flex flex-col overflow-hidden rounded-[28px]"
      style={{
        background: "linear-gradient(180deg, rgba(23,70,118,.38), rgba(18,58,99,.5))",
        WebkitBackdropFilter: "blur(6px)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div className="scales pointer-events-none absolute inset-0 opacity-40" />
      <div ref={scrollRef} className="relative overflow-x-auto md:overflow-visible">
        <svg
          ref={svgRef}
          viewBox="0 0 1200 760"
          className={cn("block h-auto w-[820px] max-w-none md:w-full", on && "map-on")}
          role="img"
          aria-label={t.ariaLabel}
        >
          <defs>
            <linearGradient id="gold-line" x1="0" x2="1">
              <stop offset="0" stopColor="#FFF3C9" />
              <stop offset=".5" stopColor="#FFD55A" />
              <stop offset="1" stopColor="#F2B705" />
            </linearGradient>
            <radialGradient id="hub-glow">
              <stop offset="0" stopColor="#FFD55A" stopOpacity=".5" />
              <stop offset="1" stopColor="#FFD55A" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Graticule */}
          <g stroke="rgba(205,234,247,.13)" strokeWidth={1} className="font-mono">
            {LONS.map((lon) => {
              const [x] = project(lon, 0);
              return (
                <g key={`lon${lon}`}>
                  <line x1={x} y1={20} x2={x} y2={740} />
                  <text x={x + 4} y={748} fill="rgba(205,234,247,.45)" stroke="none" fontSize={10}>
                    {lon}°E
                  </text>
                </g>
              );
            })}
            {LATS.map((lat) => {
              const [, y] = project(98, lat);
              return (
                <g key={`lat${lat}`}>
                  <line x1={20} y1={y} x2={1180} y2={y} />
                  <text x={24} y={y - 4} fill="rgba(205,234,247,.45)" stroke="none" fontSize={10}>
                    {lat}°N
                  </text>
                </g>
              );
            })}
          </g>

          {/* Feeder routes: sources → hub */}
          <g>
            {SOURCES.map((s, i) => (
              <path
                key={s.code}
                d={curve(s, HUB, 0.18)}
                className="route"
                fill="none"
                stroke="rgba(235,248,255,.6)"
                strokeWidth={1.4}
                strokeDasharray="3 5"
                style={{ transitionDelay: `${i * 120}ms` }}
              />
            ))}
          </g>

          {/* Export routes: hub → markets, with halo and a travelling glow */}
          <g>
            {MARKETS.map((m, i) => {
              const d = curve(HUB, m, -0.22);
              const delay = { transitionDelay: `${700 + i * 140}ms` };
              return (
                <g key={m.code}>
                  <path d={d} className="route" fill="none" stroke="rgba(255,213,90,.18)" strokeWidth={8} strokeLinecap="round" style={delay} />
                  <path d={d} className="route" fill="none" stroke="url(#gold-line)" strokeWidth={2.2} strokeLinecap="round" style={delay} />
                  <circle r={4} fill="#FFF3C9" style={{ filter: "drop-shadow(0 0 6px rgba(255,213,90,.95))" }}>
                    <animateMotion dur={`${4 + i * 0.6}s`} repeatCount="indefinite" path={d} begin={`${i * 0.5}s`} />
                  </circle>
                </g>
              );
            })}
          </g>

          {/* Sourcing nodes */}
          {SOURCES.map((s) => {
            const [x, y] = project(s.lon, s.lat);
            return (
              <g key={s.code}>
                <circle cx={x} cy={y} r={4.5} fill="#fff" stroke="#174676" strokeWidth={2} />
                <text x={x + 10} y={y + 4} fill="rgba(244,238,220,.92)" fontSize={13} fontWeight={600} className="font-sans">
                  {places[s.code]}
                </text>
              </g>
            );
          })}

          {/* Hub */}
          <circle cx={hx} cy={hy} r={50} fill="url(#hub-glow)" />
          <circle cx={hx} cy={hy} r={10} fill="none" stroke="#FFD55A" strokeWidth={1.5} className="pulse" />
          <circle cx={hx} cy={hy} r={8} fill="#FFD55A" stroke="#174676" strokeWidth={3} />
          <text x={hx + 16} y={hy - 6} fill="#FFF3C9" fontSize={18} fontWeight={800} className="font-display">
            {places[HUB.code]}
          </text>
          <text x={hx + 16} y={hy + 12} fill="rgba(205,234,247,.7)" fontSize={10} letterSpacing={1.5} className="font-mono">
            {t.hubTag}
          </text>

          {/* Markets */}
          {MARKETS.map((m, i) => {
            const [x, y] = project(m.lon, m.lat);
            const tx = x + (m.dx ?? 14);
            const ty = y + (m.dy ?? 0);
            const anchor = m.anchor ?? "start";
            return (
              <g key={m.code}>
                <circle cx={x} cy={y} r={9} fill="none" stroke="#FFD55A" strokeWidth={1.2} className="pulse" style={{ animationDelay: `${i * 0.35}s` }} />
                <circle cx={x} cy={y} r={6} fill="#FFD55A" stroke="#174676" strokeWidth={2} />
                <text x={tx} y={ty - 2} fill="#F4EEDC" fontSize={17} fontWeight={800} textAnchor={anchor} className="font-display">
                  {places[m.code]}
                </text>
                <text x={tx} y={ty + 14} fill="#FFD55A" fontSize={10} letterSpacing={1.5} textAnchor={anchor} className="font-mono">
                  {m.code}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="tag px-4 pb-3 text-[10px]! text-lagoon-100/55 md:hidden">{t.swipeHint}</p>
      <div className="relative order-first flex flex-wrap gap-2 p-4 md:absolute md:top-6 md:left-6 md:p-0">
        <span className="tag rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-ivory/85 backdrop-blur-sm">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-white" />
          {t.legendSourcing}
        </span>
        <span className="tag rounded-full border border-gold-300/30 bg-white/10 px-3 py-1.5 text-ivory/85 backdrop-blur-sm">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gold-300" />
          {t.legendMarket}
        </span>
      </div>
    </div>
  );
}
