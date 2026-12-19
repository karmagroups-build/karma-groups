"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { setNavTheme, type NavTheme } from "@/lib/navTheme";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cx } from "@/lib/utils";

/** Square tiles across the panel's longer side, whichever way round it is. */
const TILES = 16;

/** Share of a viewport, at the end of the hold, spent dissolving. */
export const DISSOLVE = 0.5;

/**
 * A surface that holds while you read it, then dissolves pixel by pixel into
 * the section that follows. Adapted from React Bits' PixelTransition.
 *
 * The surface is a grid of tiles rather than a background. The panel sticks
 * to the viewport for `hold` viewport heights, and the section after it is
 * pulled up underneath by one viewport height, so it rises behind the tiles
 * and lands at the top of the screen just as the hold ends. In the last
 * stretch the content fades and the tiles drop out in random order, so what
 * shows through the holes is the next section itself. Scrolling back up
 * rebuilds the surface tile by tile.
 *
 * Under reduced motion the tiles stay put and the sections stack normally.
 */
export function PixelTransition({
  id,
  children,
  className,
  tileColor = "var(--color-white)",
  navTheme = "light",
  hold = 1.6,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  /** The surface colour, painted on the tiles. */
  tileColor?: string;
  /** Header theme while the surface is under it. */
  navTheme?: NavTheme;
  /** Viewport heights the panel stays pinned. */
  hold?: number;
}) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [grid, setGrid] = useState({ cols: TILES, rows: 10, tile: 0 });
  const count = grid.cols * grid.rows;

  /* Fit whole square tiles over the panel; the last row and column may run
     past its edges, where the panel's overflow trims them. */
  useEffect(() => {
    const panel = root.current?.querySelector<HTMLElement>(".js-pt-panel");
    if (!panel) return;
    const observer = new ResizeObserver(() => {
      const w = panel.clientWidth;
      const h = panel.clientHeight;
      const tile = Math.max(w, h) / TILES;
      if (!tile) return;
      setGrid({ cols: Math.ceil(w / tile), rows: Math.ceil(h / tile), tile });
    });
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  useGsap(
    () => {
      const node = root.current;
      if (!node) return;

      if (prefersReducedMotion()) {
        const band = ScrollTrigger.create({
          trigger: node,
          start: "top 72px",
          end: "bottom 72px",
          onToggle: (self) => setNavTheme(self.isActive ? navTheme : "dark"),
        });
        return () => {
          band.kill();
          setNavTheme("dark");
        };
      }

      const panel = node.querySelector<HTMLElement>(".js-pt-panel");
      const content = node.querySelector<HTMLElement>(".js-pt-content");
      const pixels = node.querySelectorAll<HTMLElement>(".js-pixel");

      node.style.marginBottom = "-100svh";

      const dissolve = gsap.timeline({
        scrollTrigger: {
          trigger: node,
          start: () => `bottom bottom+=${window.innerHeight * DISSOLVE}`,
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      dissolve
        .to(content, { opacity: 0, duration: 0.2, ease: "none" }, 0)
        .to(
          pixels,
          { opacity: 0, duration: 0.001, stagger: { amount: 0.75, from: "random" } },
          0.2,
        )
        .set(panel, { pointerEvents: "none" });

      const band = ScrollTrigger.create({
        trigger: node,
        start: "top 72px",
        end: () => `bottom bottom+=${window.innerHeight * DISSOLVE * 0.4}`,
        invalidateOnRefresh: true,
        onToggle: (self) => setNavTheme(self.isActive ? navTheme : "dark"),
      });

      return () => {
        dissolve.scrollTrigger?.kill();
        dissolve.kill();
        band.kill();
        node.style.marginBottom = "";
        setNavTheme("dark");
      };
    },
    [navTheme, count],
    root,
  );

  return (
    <section
      ref={root}
      id={id}
      // The section's box reaches down over the next section, so only the
      // panel takes pointer input, and it lets go once it has dissolved.
      className={cx("pointer-events-none relative z-20", className)}
      style={reduced ? undefined : { height: `calc(100svh + ${hold * 100}svh)` }}
    >
      <div className="js-pt-panel pointer-events-auto sticky top-0 h-svh overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 grid h-full w-full"
          style={{
            gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
            gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
            ...(grid.tile
              ? { width: grid.cols * grid.tile, height: grid.rows * grid.tile }
              : null),
          }}
        >
          {Array.from({ length: count }).map((_, i) => (
            // A hair of overlap so no seam shows between neighbouring tiles.
            <div key={i} className="js-pixel -m-px" style={{ backgroundColor: tileColor }} />
          ))}
        </div>
        <div className="js-pt-content relative h-full">{children}</div>
      </div>
    </section>
  );
}
