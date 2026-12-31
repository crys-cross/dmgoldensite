"use client";

import { useEffect, useState } from "react";

type Bubble = { left: string; size: string; duration: string; delay: string };

const COUNT = 8;

const make = (): Bubble[] =>
  Array.from({ length: COUNT }, () => ({
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 8 + 4}px`,
    duration: `${14 + Math.random() * 12}s`,
    delay: `${-Math.random() * 22}s`,
  }));

/** A few rising air bubbles. Generated after mount so server and client markup match. */
export function Bubbles() {
  const [items, setItems] = useState<Bubble[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random layout must be client-only
    setItems(make());
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {items.map((b, i) => (
        <span
          key={i}
          className="bubble"
          style={{ left: b.left, width: b.size, height: b.size, animationDuration: b.duration, animationDelay: b.delay }}
        />
      ))}
    </div>
  );
}
