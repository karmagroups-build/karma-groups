"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { services } from "@/content/services";

/**
 * Beat 03 — Capability.
 *
 * Six service cards on one horizontal track. The section pins and vertical
 * scroll drives the track sideways; inside each card the image drifts the
 * other way within its frame, so the photographs read as a layer behind the
 * cards. Card and image both lose their bottom-right corner, like the buttons.
 *
 * Under reduced motion nothing pins: the track is a native horizontal scroller.
 */
export function Capability() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const node = root.current;
      const track = node?.querySelector<HTMLElement>(".js-track");
      if (!node || !track || prefersReducedMotion()) return;

      gsap.set(track, { overflowX: "visible" });
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      const drifts = Array.from(node.querySelectorAll<HTMLElement>(".js-card")).map((card) =>
        gsap.fromTo(
          card.querySelector(".js-drift"),
          { xPercent: 7 },
          {
            xPercent: -7,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: slide,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        ),
      );

      return () => {
        drifts.forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill();
        });
        slide.scrollTrigger?.kill();
        slide.kill();
        gsap.set(track, { clearProps: "overflowX,transform" });
      };
    },
    [],
    root,
  );

  // The pin wraps the section in a spacer div. The outer div is what React
  // tracks as the page's child, so the spacer never moves a node React owns.
  return (
    <div>
      <section
        ref={root}
        id="capability"
        className="relative z-10 flex min-h-svh flex-col justify-center overflow-hidden bg-black py-24"
      >
        <div className="shell">
          <SplitReveal as="h2" className="t-2xl max-w-[16ch] text-balance">
            From product direction to reliable release.
          </SplitReveal>

          <ul className="js-track mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:mt-16 md:gap-5">
            {services.map((service) => (
              <li
                key={service.slug}
                className="js-card chamfer-br w-[min(82vw,24rem)] shrink-0 snap-start bg-graphite p-3 [--cut:1.75rem] md:w-[clamp(18rem,24vw,24rem)]"
              >
                <div className="chamfer-br relative aspect-[3/2] overflow-hidden bg-black [--cut:1.25rem]">
                  <div className="js-drift absolute inset-y-0 -left-[10%] w-[120%]">
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 32vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="px-2 pb-8 pt-6">
                  <h3 className="t-lg">{service.name}</h3>
                  <p className="t-md mt-2 text-light">{service.capability}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
