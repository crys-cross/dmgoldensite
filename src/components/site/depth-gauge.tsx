"use client";

import { useEffect, useRef } from "react";

/** Decorative depth gauge: reads scroll progress as 0–40 m. */
export function DepthGauge() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tickRef = useRef<HTMLDivElement>(null);
  const readRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, scrollY / max) : 0;
      if (tickRef.current && trackRef.current) {
        tickRef.current.style.transform = `translateY(${p * trackRef.current.clientHeight - 6}px)`;
      }
      if (readRef.current) readRef.current.textContent = `${Math.round(p * 40)} m`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-1/2 right-6 z-40 hidden h-[46vh] w-10 -translate-y-1/2 xl:block"
    >
      <span className="absolute -top-1 right-[5px] h-[7px] w-[7px] rounded-full border border-lagoon-100/60" />
      <div className="absolute inset-y-0 right-2 w-px bg-linear-to-b from-lagoon-100/60 via-lagoon-100/25 to-lagoon-100/10" />
      <div ref={tickRef} className="gauge-tick absolute top-0 right-0 flex items-center gap-2">
        <span ref={readRef} className="tag text-[9px]! whitespace-nowrap text-gold-200 normal-case!">
          0 m
        </span>
        <span className="block h-px w-4 bg-gold-300" style={{ boxShadow: "0 0 8px rgba(255,213,90,.8)" }} />
      </div>
      <span className="absolute right-[5px] -bottom-1 h-[7px] w-[7px] rounded-full bg-lagoon-100/30" />
    </div>
  );
}
