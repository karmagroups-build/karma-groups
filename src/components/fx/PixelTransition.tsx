"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { cx } from "@/lib/utils";

const COLS = 17;
const ROWS = 9;
const CELL = 68.3;
const GAP = 1.01; // the reference leaves a sub-pixel seam between tiles

/**
 * Pixel dissolve between two sections.
 *
 * The section pins, holds while you read it, then tiles the viewport in random
 * order with the colour of whatever comes next, and finally drops out — so the
 * next section is already behind the pixels when the pin releases.
 *
 * Without scroll animation (reduced motion, or no JS) it is an ordinary
 * section: the tiles never become visible and nothing is pinned.
 */
export function PixelTransition({
  children,
  className,
  pixelClassName = "text-black",
  id,
  navbarTheme,
}: {
  children: ReactNode;
  className?: string;
  /** Colour of the incoming section, applied to the tiles via currentColor. */
  pixelClassName?: string;
  id?: string;
  navbarTheme?: "light" | "dark";
}) {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const node = root.current;
      if (!node || prefersReducedMotion()) return;

      const rects = node.querySelectorAll<SVGPathElement>(".js-pixel");
      if (!rects.length) return;

      const mm = gsap.matchMedia();
      mm.add(
        { desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean };
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: node,
              start: "top top",
              end: "bottom top",
              pin: true,
              pinSpacing: false,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          // Hold for the first stretch, then dissolve. Tiles start hidden in
          // the markup, so a page without JavaScript never sees them.
          tl.to(
            rects,
            {
              opacity: 1,
              duration: 0.01,
              stagger: { each: desktop ? 0.025 : 0.06, from: "random" },
            },
            desktop ? 9 : 11,
          )
            // Hold once every tile has landed, so the section is fully covered
            // before it drops out. Without this the last tile is still a hole
            // when the pin releases, and it flashes.
            .to({}, { duration: 1.6 })
            .set(node, { opacity: 0 });
        },
      );

      return () => mm.revert();
    },
    [],
    root,
  );

  return (
    <section
      ref={root}
      id={id}
      data-navbar-theme={navbarTheme}
      className={cx("relative isolate flex min-h-svh flex-col justify-center overflow-hidden", className)}
    >
      {children}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
        <svg
          preserveAspectRatio="none"
          viewBox={`0 0 ${COLS * CELL} ${ROWS * CELL}`}
          className={cx("h-full w-full", pixelClassName)}
          role="presentation"
        >
          {Array.from({ length: ROWS }).flatMap((_, r) =>
            Array.from({ length: COLS }).map((__, c) => (
              <path
                key={`${r}-${c}`}
                className="js-pixel"
                fill="currentColor"
                style={{ opacity: 0 }}
                d={`M${(c * CELL).toFixed(2)} ${(r * CELL).toFixed(2)}h${(CELL + GAP).toFixed(
                  2,
                )}v${(CELL + GAP).toFixed(2)}h-${(CELL + GAP).toFixed(2)}z`}
              />
            )),
          )}
        </svg>
      </div>
    </section>
  );
}
