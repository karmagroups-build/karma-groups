"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type RefObject,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * The instance is shared through a ref rather than state. Every consumer reads
 * it from an event handler or an effect, so publishing it does not need to
 * re-render the tree.
 */
type Ctx = RefObject<Lenis | null>;
const SmoothScrollContext = createContext<Ctx>({ current: null });

export const useLenis = (): Ctx => useContext(SmoothScrollContext);

/**
 * Lenis drives the scroll and GSAP's ticker drives Lenis, so ScrollTrigger and
 * the smoothing agree on one clock. Reduced motion opts out entirely and the
 * page falls back to native scrolling.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const raf = useRef<((time: number) => void) | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    const instance = new Lenis({
      autoRaf: false,
      syncTouch: true,
      duration: 1.05,
      lerp: 0.1,
    });

    const update = (time: number) => instance.raf(time * 1000);
    raf.current = update;
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Lenis scrolls the window itself, so ScrollTrigger needs no scrollerProxy:
    // it only needs to be told when the scroll position changed.
    instance.on("scroll", ScrollTrigger.update);
    ScrollTrigger.refresh();

    lenisRef.current = instance;

    return () => {
      if (raf.current) gsap.ticker.remove(raf.current);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={lenisRef}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
