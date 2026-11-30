"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cx } from "@/lib/utils";

/**
 * A field of opaque tiles separated by hairline gaps, over a soft blob that
 * tracks the pointer. Only the gaps let the blob through, so moving the cursor
 * lights the grid lines rather than the surface.
 *
 * Tile size is resolved from the container, not hard-coded, so the pattern
 * keeps the same density at every breakpoint.
 */
export function InteractiveGrid({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const blob = useRef<HTMLDivElement>(null);
  const [grid, setGrid] = useState({ rows: 5, cols: 9 });

  useEffect(() => {
    const root = container.current;
    const point = blob.current;
    if (!root || !point) return;

    const host = root.parentElement;
    if (!host) return;

    const resize = new ResizeObserver(() => {
      const unit = window.innerWidth < 768 ? 150 : 255;
      setGrid({
        rows: Math.max(2, Math.round(root.clientHeight / unit) + 2),
        cols: Math.max(2, Math.round(root.clientWidth / unit) + 2),
      });
    });
    resize.observe(root);

    if (prefersReducedMotion()) {
      return () => resize.disconnect();
    }

    const toX = gsap.quickTo(point, "x", { duration: 0.3, ease: "power3" });
    const toY = gsap.quickTo(point, "y", { duration: 0.3, ease: "power3" });
    const toO = gsap.quickTo(point, "opacity", { duration: 0.4, ease: "power2" });
    toO(0);

    let idle: ReturnType<typeof setTimeout> | undefined;

    const onMove = (e: MouseEvent) => {
      const pb = point.getBoundingClientRect();
      const rb = root.getBoundingClientRect();
      toX(e.clientX - rb.left - pb.width / 2);
      toY(e.clientY - rb.top - pb.height / 2);
      toO(1);
      if (idle) clearTimeout(idle);
      idle = setTimeout(() => toO(0), 750);
    };

    host.addEventListener("mousemove", onMove);
    return () => {
      host.removeEventListener("mousemove", onMove);
      resize.disconnect();
      if (idle) clearTimeout(idle);
    };
  }, []);

  const surface = variant === "light" ? "bg-smoke" : "bg-black";
  const glow = variant === "light" ? "from-black" : "from-white";

  return (
    <div
      ref={container}
      aria-hidden="true"
      className={cx("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)}
    >
      <div
        className={cx(
          "relative flex h-full w-full flex-col items-center justify-center gap-px",
          surface,
        )}
      >
        {Array.from({ length: grid.rows }).map((_, r) => (
          <div
            key={r}
            className={cx(
              "flex w-full shrink-0 items-center gap-px overflow-hidden",
              r % 2 === 1 ? "justify-start" : "justify-center",
            )}
          >
            {Array.from({ length: grid.cols }).map((__, c) => (
              <div
                key={c}
                className={cx("z-10 aspect-square shrink-0", surface)}
                style={{ height: "clamp(150px, 16vw, 255px)" }}
              />
            ))}
          </div>
        ))}
        <div
          ref={blob}
          className={cx(
            "absolute left-0 top-0 h-1/2 w-1/2 rounded-full bg-radial to-transparent to-40% opacity-0",
            glow,
          )}
        />
      </div>
    </div>
  );
}
