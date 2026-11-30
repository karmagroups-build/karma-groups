"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { GlassIcon, SolarIcon, type GlassIconName } from "@/components/ui/Icon";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { Eyebrow } from "@/components/ui/Primitives";
import { services } from "@/content/services";
import { beats } from "@/content/home";

/**
 * Beat 03 — Capability.
 *
 * Six pillars drawn as one connected rail rather than six separate tiles: a
 * continuous spine runs through every row, and each row opens on hover, tap or
 * keyboard focus — the disclosure is never hover-only.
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
      if (spine) tl.from(spine, { scaleY: 0, transformOrigin: "50% 0%", duration: 1.2, ease: "power3.inOut" }, 0);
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
        <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:items-end">
          <div>
            <Eyebrow>{beats.capability.eyebrow}</Eyebrow>
            <SplitReveal as="h2" className="t-2xl mt-8 max-w-[16ch] text-balance">
              {beats.capability.headline}
            </SplitReveal>
          </div>
          <p className="t-md max-w-md text-light lg:justify-self-end lg:text-right">
            {beats.capability.supporting}
          </p>
        </div>

        <div className="relative mt-20">
          {/* The spine that makes six services read as one system. */}
          <span
            aria-hidden="true"
            className="js-spine absolute left-[1.6rem] top-0 hidden h-full w-px bg-[var(--rule-strong)] md:block"
          />

          <ul>
            {services.map((service) => (
              <li key={service.slug} className="js-pillar relative">
                <Link
                  href={`/services#${service.slug}`}
                  className="group block border-t border-[var(--rule)] py-7 transition-colors duration-500 hover:border-light/60 focus-visible:border-light/60"
                >
                  <div className="flex items-start gap-5 md:gap-8">
                    <span className="relative z-[1] mt-1 grid size-14 shrink-0 place-items-center rounded-sm bg-graphite ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:bg-black">
                      <GlassIcon name={service.icon as GlassIconName} size={28} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="t-label-sm text-mid">[{service.index}]</span>
                        <h3 className="t-xl">{service.name}</h3>
                      </div>

                      <p className="t-md mt-2 max-w-2xl text-light">{service.capability}</p>

                      {/* Opens on hover, tap and keyboard focus alike. */}
                      <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 [transition-timing-function:var(--ease-power4)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] motion-reduce:grid-rows-[1fr]">
                        <div className="overflow-hidden">
                          <p className="t-label mt-5 text-mid">
                            Representative deliverable — {service.artifact}
                          </p>
                        </div>
                      </div>
                    </div>

                    <span className="mt-2 hidden shrink-0 items-center gap-2 text-mid transition-colors duration-300 group-hover:text-white md:flex">
                      <span className="t-label-sm">Services</span>
                      <SolarIcon name="alt-arrow-right-linear" size={16} />
                    </span>
                  </div>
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
