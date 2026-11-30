"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "./SmoothScroll";
import { homeBeats } from "@/content/site";
import { cx } from "@/lib/utils";

/**
 * Where you are in the homepage narrative.
 *
 * It lives in the page gutter as a stack of rules, so it never sits on top of
 * content: the active beat is the long, bright rule, and labels only slide out
 * on hover or keyboard focus. It stays hidden through the hero, where the
 * title block already occupies that column, and over the footer.
 */
export function NavSpy() {
  const [active, setActive] = useState(homeBeats[0].id);
  const lenisRef = useLenis();

  useEffect(() => {
    const triggers = homeBeats
      .map((beat) => {
        const el = document.getElementById(beat.id);
        if (!el) return null;
        return ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onToggle: ({ isActive }) => isActive && setActive(beat.id),
        });
      })
      .filter(Boolean) as ScrollTrigger[];

    return () => triggers.forEach((t) => t.kill());
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(el, { offset: 0 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const onHero = active === homeBeats[0].id;
  const onFooter = active === homeBeats[homeBeats.length - 1].id;

  return (
    <nav
      aria-label="Page sections"
      className={cx(
        "fixed left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-3 pl-3 transition-opacity duration-500 xl:flex",
        onHero || onFooter ? "pointer-events-none opacity-0" : "opacity-100",
      )}
      style={{ zIndex: "var(--z-spy)" }}
    >
      {homeBeats.map((beat) => {
        const current = active === beat.id;
        return (
          <a
            key={beat.id}
            href={`#${beat.id}`}
            onClick={go(beat.id)}
            aria-current={current ? "true" : undefined}
            className="group relative flex items-center py-1 mix-blend-difference"
          >
            <span className="sr-only">{beat.label}</span>
            <span
              aria-hidden="true"
              className={cx(
                "block h-px bg-white transition-all duration-500 [transition-timing-function:var(--ease-power4)]",
                current ? "w-7 opacity-100" : "w-3 opacity-40 group-hover:w-5 group-hover:opacity-80",
              )}
            />
            {/* Labels stay out of the layout until asked for, so the rail
                never covers the page content beside it. */}
            <span
              aria-hidden="true"
              className={cx(
                "t-label-sm pointer-events-none absolute left-full ml-2 whitespace-nowrap text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100",
                current && "font-medium",
              )}
            >
              {beat.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
