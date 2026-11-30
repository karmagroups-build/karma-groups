"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { ButtonLink } from "@/components/ui/Button";
import { InteractiveGrid } from "@/components/fx/InteractiveGrid";
import { MarkLattice } from "@/components/fx/MarkLattice";
import { Noise } from "@/components/fx/Noise";
import { site } from "@/content/site";

/**
 * Beat 01 — Arrival.
 *
 * The promise and the primary action, and nothing else. The hero pins at the
 * top of the document and the next section scrolls over it, so the statement
 * stays put while the page arrives on top of it.
 *
 * Everything here is plain HTML and legible before a single tween runs.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const node = root.current;
      if (!node || prefersReducedMotion()) return;

      const tl = gsap.timeline({ delay: 0.1 });
      tl.from(node.querySelectorAll<HTMLElement>(".js-hero-stagger"), {
        yPercent: 70,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.09,
      }).from(
        node.querySelector(".js-hero-art"),
        { opacity: 0, scale: 1.08, duration: 1.6, ease: "power3.out" },
        0,
      );

      /* Pin, and let what follows slide over the top. */
      const pin = ScrollTrigger.create({
        trigger: node,
        start: "top top",
        end: "bottom top",
        pin: true,
        pinSpacing: false,
        invalidateOnRefresh: true,
      });

      /* Settle back as it is covered, so the overlap reads as deliberate. */
      const settle = gsap.to(node.querySelector(".js-hero-inner"), {
        scale: 0.94,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      return () => {
        tl.kill();
        settle.scrollTrigger?.kill();
        settle.kill();
        pin.kill();
      };
    },
    [],
    root,
  );

  return (
    <section
      ref={root}
      id="promise"
      className="relative isolate z-0 flex min-h-svh flex-col justify-end overflow-hidden bg-black pb-16 pt-32"
    >
      <InteractiveGrid variant="dark" className="opacity-50" />
      <Noise opacity={0.05} />

      <MarkLattice className="js-hero-art absolute right-[-14%] top-1/2 z-[1] h-[115vh] w-[78vw] -translate-y-1/2 text-white/80 md:right-[-6%] md:w-[52vw]" />

      <div className="js-hero-inner shell relative z-[3] origin-bottom-left">
        {/* Two lines on a wide screen; the measure is set so the second line
            holds together rather than breaking into a third. */}
        <h1 className="t-display max-w-[11ch] text-balance sm:max-w-[26ch]">
          <span className="js-hero-stagger block">From your idea</span>
          <span className="js-hero-stagger block">
            to a product <span className="text-mid">that works.</span>
          </span>
        </h1>

        <div className="js-hero-stagger mt-12 flex flex-wrap items-center gap-3">
          <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
          <ButtonLink href={site.cta.secondary.href} variant="ghost">
            {site.cta.secondary.label}
          </ButtonLink>
        </div>
      </div>

      {/* Scroll cue: a rule that fills, rather than a line of small print. */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 z-[3] h-16 w-px -translate-x-1/2 overflow-hidden bg-white/15"
      >
        <span className="block h-1/3 w-full animate-[scrollcue_2.4s_ease-in-out_infinite] bg-white" />
      </span>
    </section>
  );
}
