"use client";

import { useEffect } from "react";

/** Fades `.reveal` elements in as they enter the viewport, staggered in groups of four. */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll<HTMLElement>(".reveal").forEach((n, i) => {
      n.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(n);
    });
    return () => io.disconnect();
  }, []);

  return null;
}
