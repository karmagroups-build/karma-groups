"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { LEFT_K, RIGHT_K, MARK_W, MARK_H } from "@/components/brand/KarmaMark";
import { cx } from "@/lib/utils";

const RINGS = 9;

/**
 * The logomark drawn as a lattice: the two Ks repeated outward at decreasing
 * opacity, so the shape reads as depth rather than as a flat logo. The whole
 * figure tilts a little towards the pointer and drifts on its own when nothing
 * is moving.
 *
 * Decorative: it carries no information the page needs, and reduced motion
 * leaves it perfectly still.
 */
export function MarkLattice({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const node = root.current;
    const svg = inner.current;
    if (!node || !svg || prefersReducedMotion()) return;

    const rings = svg.querySelectorAll<SVGGElement>(".js-ring");

    const drift = gsap.to(rings, {
      scale: (i: number) => 1 + (i + 1) * 0.004,
      transformOrigin: "50% 50%",
      duration: 3.4,
      ease: "sine.inOut",
      stagger: { each: 0.08, yoyo: true, repeat: -1 },
      yoyo: true,
      repeat: -1,
    });

    const toX = gsap.quickTo(svg, "rotationY", { duration: 0.9, ease: "power3" });
    const toY = gsap.quickTo(svg, "rotationX", { duration: 0.9, ease: "power3" });

    const onMove = (e: PointerEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      toX((e.clientX / w - 0.5) * 22);
      toY((0.5 - e.clientY / h) * 16);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      drift.kill();
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className={cx("pointer-events-none select-none", className)}
      style={{ perspective: "1200px" }}
    >
      <svg
        ref={inner}
        viewBox={`${-MARK_W * 0.35} ${-MARK_H * 0.45} ${MARK_W * 1.7} ${MARK_H * 1.9}`}
        fill="none"
        className="h-full w-full"
      >
        {Array.from({ length: RINGS }).map((_, i) => {
          const t = i / (RINGS - 1);
          const scale = 1 + t * 0.62;
          return (
            <g
              key={i}
              className="js-ring"
              transform={`translate(${MARK_W / 2} ${MARK_H / 2}) scale(${scale}) translate(${
                -MARK_W / 2
              } ${-MARK_H / 2})`}
              stroke="currentColor"
              strokeWidth={0.8 + t * 0.5}
              opacity={0.5 - t * 0.44}
            >
              <path d={LEFT_K} />
              <path d={RIGHT_K} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
