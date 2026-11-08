import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const causticSVG = (seed: number) =>
  `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='640'><filter id='c' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.009' numOctaves='2' seed='${seed}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 -.2'/><feComponentTransfer><feFuncA type='table' tableValues='0 0 0 .9 0 0 0 .7 0 0 0 .8 0 0'/></feComponentTransfer><feGaussianBlur stdDeviation='1.2'/></filter><rect width='100%' height='100%' filter='url(#c)'/></svg>`;

/** Drifting caustic light contours, generated from an SVG turbulence seed. */
export function Caustics({ seed, variant }: { seed: number; variant: "a" | "b" }) {
  return (
    <div
      className={cn("caustics", variant)}
      style={{ backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(causticSVG(seed))}")` }}
    />
  );
}

type ShaftProps = { left: string; rotate: number; width?: string; delay?: string; opacity?: number };

/** A swaying shaft of sunlight. */
export function Shaft({ left, rotate, width, delay, opacity }: ShaftProps) {
  return (
    <div
      aria-hidden="true"
      className="shaft"
      style={{ left, width, opacity, animationDelay: delay, "--r": `${rotate}deg` } as CSSProperties}
    />
  );
}
