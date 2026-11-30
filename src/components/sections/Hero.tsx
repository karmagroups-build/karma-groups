"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { ButtonLink } from "@/components/ui/Button";
import { SolarIcon } from "@/components/ui/Icon";
import { InteractiveGrid } from "@/components/fx/InteractiveGrid";
import { Noise } from "@/components/fx/Noise";
import { KarmaMark } from "@/components/brand/KarmaMark";
import { beats } from "@/content/home";
import { site } from "@/content/site";

/**
 * Beat 01 — Arrival.
 *
 * The brand, the promise and the primary action are plain HTML and are legible
 * before a single tween runs; motion only sharpens the entrance.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const node = root.current;
      if (!node || prefersReducedMotion()) return;

      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(node.querySelectorAll<HTMLElement>(".js-hero-stagger"), {
        yPercent: 60,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.085,
      })
        .from(
          node.querySelectorAll<SVGPathElement>(".js-hero-mark path"),
          { scale: 0, transformOrigin: "50% 50%", duration: 1.2, ease: "power4.out", stagger: 0.08 },
          0.1,
        )
        .from(
          node.querySelectorAll<SVGElement>(".js-hero-spine > *"),
          { scaleX: 0, transformOrigin: "0% 50%", opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.07 },
          0.35,
        );

      return () => tl.kill();
    },
    [],
    root,
  );

  return (
    <section
      ref={root}
      id="promise"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-black pb-10 pt-28"
    >
      <InteractiveGrid variant="dark" className="opacity-[0.55]" />
      <Noise opacity={0.05} />

      {/* Ghosted mark: the identity is present before anything moves. */}
      <KarmaMark className="js-hero-mark pointer-events-none absolute -right-[8%] top-[46%] z-[1] w-[52vw] -translate-y-1/2 text-white/[0.028] md:w-[32vw]" />

      <div className="shell relative z-[3]">
        <div className="js-hero-stagger t-label mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-mid">
          <span className="text-white">{site.brand}</span>
          <span aria-hidden="true">—</span>
          <span>{site.descriptor}</span>
        </div>

        <h1 className="t-display max-w-[16ch] text-balance">
          <span className="js-hero-stagger block">From your idea</span>
          <span className="js-hero-stagger block">to a product</span>
          <span className="js-hero-stagger block text-mid">that works.</span>
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="js-hero-stagger t-lg max-w-2xl text-light">
            {beats.promise.supporting}
          </p>

          <div className="js-hero-stagger flex flex-wrap items-center gap-3">
            <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
            <ButtonLink href={site.cta.secondary.href} variant="ghost">
              {site.cta.secondary.label}
            </ButtonLink>
          </div>
        </div>

        {/* The six-stage spine, stated once in the first viewport. */}
        <div className="js-hero-spine mt-12 hidden items-center gap-1.5 sm:flex" aria-hidden="true">
          {["Understand", "Design", "Build", "Test", "Launch", "Improve"].map((stage, i) => (
            <div key={stage} className="flex flex-1 flex-col gap-2">
              <span className="block h-px w-full bg-light/35" />
              <span className="t-label-sm text-mid">
                {String(i + 1).padStart(2, "0")} {stage}
              </span>
            </div>
          ))}
        </div>

        <div className="js-hero-stagger mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="t-label text-mid">{site.slogan}</p>
          <p className="t-label flex items-center gap-2 text-mid">
            Scroll to explore
            <SolarIcon name="arrow-down-linear" size={14} />
          </p>
        </div>
      </div>
    </section>
  );
}
