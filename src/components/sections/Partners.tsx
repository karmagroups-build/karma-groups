"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useNavThemeWhileUnderHeader } from "@/lib/navTheme";
import { partners } from "@/content/partners";
import { cx } from "@/lib/utils";

/**
 * Beat 07 — Partners.
 *
 * The first white surface since the belief statement. The process section
 * holds still while this one slides in over it from the right, its leading
 * edge cut on a slant that straightens as it lands, leaving only the
 * bottom-right corner cut. Logos sit on a hairline grid: five to a row on a
 * wide screen, otherwise two, with an odd last one spanning both.
 *
 * The section is pulled up under the end of the process section by one
 * screen more than that section's tail, so the panel is already stuck to the
 * top of the viewport for the whole slide. The empty screen after the panel
 * is that slide's scroll budget.
 *
 * Under reduced motion it is an ordinary section in the flow.
 */
export function Partners() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useNavThemeWhileUnderHeader(root, "light");

  useGsap(
    () => {
      const node = root.current;
      if (!node || prefersReducedMotion()) return;
      const panel = node.querySelector<HTMLElement>(".js-panel");
      const vh = () => window.innerHeight;

      const slide = gsap.fromTo(
        panel,
        { xPercent: 100, "--slant": "38vw" },
        {
          xPercent: 0,
          "--slant": "0vw",
          ease: "none",
          scrollTrigger: {
            trigger: node,
            start: "top top",
            end: () => `+=${vh()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      const reveal = gsap.from(node.querySelectorAll(".js-reveal"), {
        opacity: 0,
        y: 28,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: {
          trigger: node,
          start: () => `top top-=${vh() * 0.6}`,
          once: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        [slide, reveal].forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill();
        });
      };
    },
    [],
    root,
  );

  return (
    <section
      ref={root}
      id="partners"
      data-nav-offset={reduced ? 0 : 1}
      className="relative z-10 overflow-x-clip"
    >
      <div
        className={cx(
          "js-panel flex min-h-svh flex-col justify-center bg-white py-20 text-black [--slant:0vw] md:py-28",
          !reduced && "sticky top-0",
        )}
        style={{
          clipPath:
            "polygon(var(--slant) 0, 100% 0, 100% calc(100% - var(--section-chamfer)), calc(100% - var(--section-chamfer)) 100%, 0 100%)",
        }}
      >
        <div className="shell">
          <p className="js-reveal t-sm text-mid">Partners</p>
          <h2 className="js-reveal t-2xl mt-4 max-w-[18ch] text-balance">
            The teams we build alongside.
          </h2>

          <ul className="mt-14 grid grid-cols-2 gap-px border border-black/10 bg-black/10 md:mt-16 lg:grid-cols-5">
            {partners.map((partner) => (
              <li
                key={partner.name}
                className="js-reveal flex aspect-[3/2] items-center justify-center bg-white p-6 md:aspect-[16/10] md:p-8 lg:aspect-[4/3] lg:p-6 max-lg:last:odd:col-span-2 max-lg:last:odd:aspect-[3/1]"
              >
                {partner.logo ? (
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={200}
                    height={40}
                    unoptimized
                    className={cx("w-auto max-w-full object-contain", partner.size)}
                  />
                ) : (
                  <span className="t-lg">{partner.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {!reduced && <div aria-hidden="true" className="h-svh" />}
    </section>
  );
}
