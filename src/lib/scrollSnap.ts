import type Lenis from "lenis";
import type { RefObject } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * When scrolling comes to rest strictly between two neighbouring points,
 * glide to the nearer one. Points are read when scrolling stops, so they can
 * depend on layout. Lenis does the scroll so it never fights the smoothing.
 *
 * Returns the cleanup.
 */
export function snapBetween(points: () => number[], lenis: RefObject<Lenis | null>) {
  const onEnd = () => {
    const y = window.scrollY;
    const p = points();
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i];
      const b = p[i + 1];
      if (y > a + 1 && y < b - 1) {
        const target = y - a < b - y ? a : b;
        if (lenis.current) lenis.current.scrollTo(target, { duration: 0.7 });
        else window.scrollTo({ top: target, behavior: "smooth" });
        return;
      }
    }
  };
  ScrollTrigger.addEventListener("scrollEnd", onEnd);
  return () => ScrollTrigger.removeEventListener("scrollEnd", onEnd);
}
