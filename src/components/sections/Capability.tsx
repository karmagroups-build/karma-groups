"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { GlassIcon, SolarIcon, type GlassIconName } from "@/components/ui/Icon";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { services } from "@/content/services";

/**
 * Beat 03 — Capability.
 *
 * Six pillars on one rail, not six tiles. A spine runs the length of the list
 * and draws itself as the section arrives, so the disciplines read as a single
 * system. The detail lives on /services; here there is only the name.
 */
export function Capability() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const node = root.current;
      if (!node || prefersReducedMotion()) return;

      const spine = node.querySelector<HTMLElement>(".js-spine");
      const rows = node.querySelectorAll<HTMLElement>(".js-pillar");

      const tl = gsap.timeline({
        scrollTrigger: { trigger: node, start: "top 72%", once: true },
      });
      if (spine) {
        tl.from(
          spine,
          { scaleY: 0, transformOrigin: "50% 0%", duration: 1.2, ease: "power3.inOut" },
          0,
        );
      }
      tl.from(rows, { opacity: 0, y: 26, duration: 0.7, ease: "power3.out", stagger: 0.08 }, 0.15);

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    [],
    root,
  );

  return (
    <section ref={root} id="capability" className="relative z-10 bg-black py-28 md:py-36">
      <div className="shell">
        <SplitReveal as="h2" className="t-2xl max-w-[16ch] text-balance">
          From product direction to reliable release.
        </SplitReveal>

        <div className="relative mt-20">
          <span
            aria-hidden="true"
            className="js-spine absolute left-[1.9rem] top-0 hidden h-full w-px bg-[var(--rule-strong)] md:block"
          />

          <ul>
            {services.map((service) => (
              <li key={service.slug} className="js-pillar relative">
                <Link
                  href={`/services#${service.slug}`}
                  className="group flex items-center gap-6 border-t border-[var(--rule)] py-7 transition-colors duration-500 hover:border-light/60 focus-visible:border-light/60 md:gap-10"
                >
                  <span className="relative z-[1] grid size-16 shrink-0 place-items-center rounded-sm bg-graphite ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:bg-white/10">
                    <GlassIcon name={service.icon as GlassIconName} size={32} />
                  </span>

                  <span className="t-label hidden text-mid tabular-nums sm:block">
                    {service.index}
                  </span>

                  <h3 className="t-xl flex-1">{service.name}</h3>

                  <span className="shrink-0 text-mid transition-all duration-500 group-hover:translate-x-1 group-hover:text-white">
                    <SolarIcon name="alt-arrow-right-linear" size={22} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className="block border-t border-[var(--rule)]" />
        </div>
      </div>
    </section>
  );
}
