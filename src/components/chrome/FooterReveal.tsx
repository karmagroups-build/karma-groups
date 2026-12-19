"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useLenis } from "./SmoothScroll";

const InView = createContext(false);

/** Whether the footer is currently uncovered, for parts that cost to run. */
export const useFooterInView = () => useContext(InView);

/**
 * The footer stays fixed to the bottom of the viewport and the page lifts
 * off it. The wrapper holds the footer's place at the end of the document
 * and clips it to that box, so it only ever shows where the page has scrolled
 * past its last section — never through a gap higher up.
 *
 * A fixed element always reports itself as on screen, so whether the footer
 * is uncovered is read from the wrapper instead. Tabbing into the footer
 * while it is still covered scrolls to the end first.
 */
export function FooterReveal({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const el = wrap.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onFocus = () => {
    if (inView) return;
    const end = document.documentElement.scrollHeight - window.innerHeight;
    if (lenis.current) lenis.current.scrollTo(end, { immediate: true });
    else window.scrollTo({ top: end });
  };

  return (
    <div ref={wrap} className="relative h-svh" style={{ clipPath: "inset(0)" }} onFocus={onFocus}>
      <div className="fixed inset-x-0 bottom-0 h-svh">
        <InView.Provider value={inView}>{children}</InView.Provider>
      </div>
    </div>
  );
}
