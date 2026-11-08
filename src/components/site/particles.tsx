"use client";

import { useEffect, useState } from "react";

type Particle = { kind: "mote" | "bubble"; left: string; size: string; duration: string; delay: string };

const make = (kind: Particle["kind"], count: number): Particle[] =>
  Array.from({ length: count }, () => {
    const s = kind === "mote" ? Math.random() * 3 + 1 : Math.random() * 10 + 4;
    const base = kind === "mote" ? [14, 16, 30] : [10, 12, 22];
    return {
      kind,
      left: `${Math.random() * 100}%`,
      size: `${s}px`,
      duration: `${base[0] + Math.random() * base[1]}s`,
      delay: `${-Math.random() * base[2]}s`,
    };
  });

/** Rising gold motes and air bubbles. Generated after mount so server and client markup match. */
export function Particles({ sparse = false }: { sparse?: boolean }) {
  const [items, setItems] = useState<Particle[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random layout must be client-only
    setItems([...make("mote", sparse ? 10 : 22), ...make("bubble", sparse ? 8 : 18)]);
  }, [sparse]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {items.map((p, i) => (
        <span
          key={i}
          className={p.kind}
          style={{ left: p.left, width: p.size, height: p.size, animationDuration: p.duration, animationDelay: p.delay }}
        />
      ))}
    </div>
  );
}
