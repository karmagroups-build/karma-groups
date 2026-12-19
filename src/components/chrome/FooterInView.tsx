"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const InView = createContext(false);

/** Whether the footer is on screen, for parts that cost to run. */
export const useFooterInView = () => useContext(InView);

/** Wraps the footer and reports whether any of it is on screen. */
export function FooterInView({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "25% 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrap}>
      <InView.Provider value={inView}>{children}</InView.Provider>
    </div>
  );
}
