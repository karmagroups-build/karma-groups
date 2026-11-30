"use client";

import { useLayoutEffect, useEffect, useRef, type RefObject } from "react";
import { gsap } from "./gsap";

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Scoped GSAP context. Everything created inside `setup` is reverted on
 * cleanup, which keeps ScrollTriggers from leaking across route changes.
 */
export function useGsap(
  setup: (ctx: { scope: HTMLElement | null }) => void | (() => void),
  deps: unknown[] = [],
  scopeRef?: RefObject<HTMLElement | null>,
) {
  const setupRef = useRef(setup);

  // Keep the latest closure without writing a ref during render. This runs
  // before the keyed effect below on every render, so the effect always sees
  // the current setup function.
  useIsomorphicLayoutEffect(() => {
    setupRef.current = setup;
  });

  useIsomorphicLayoutEffect(() => {
    const scope = scopeRef?.current ?? undefined;
    const ctx = gsap.context(() => setupRef.current({ scope: scope ?? null }), scope);
    return () => ctx.revert();
  }, deps);
}
