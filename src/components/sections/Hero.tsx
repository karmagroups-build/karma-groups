"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import ParticleRays from "@/components/fx/ParticleRays";
import { ChromeMark } from "@/components/brand/ChromeMark";
import { Noise } from "@/components/fx/Noise";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

const LINES = ["From your idea", "to a product that works."];

const SUPPORT =
  "We help businesses and founders turn ideas into reliable digital products — strategy, design, engineering, quality assurance and AI.";

/**
 * Beat 01 — Arrival.
 *
 * The chrome mark under a field of rays, and the promise in two lines at the
 * bottom left. Each line rises out of its own mask. The hero pins at the top
 * of the document and the next section scrolls over it, so the statement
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

      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(node.querySelectorAll<HTMLElement>(".js-hero-line"), {
        yPercent: 110,
        duration: 1.15,
        ease: "power4.out",
        stagger: 0.12,
      })
        .from(
          node.querySelectorAll<HTMLElement>(".js-hero-rise"),
          { opacity: 0, y: 18, duration: 0.9, ease: "power3.out", stagger: 0.1 },
          0.45,
        )
        .from(
          node.querySelector(".js-hero-art"),
          { opacity: 0, scale: 1.08, duration: 1.6, ease: "power3.out" },
          0,
        );

      const pin = ScrollTrigger.create({
        trigger: node,
        start: "top top",
        end: "bottom top",
        pin: true,
        pinSpacing: false,
        invalidateOnRefresh: true,
      });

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

  // The pin wraps the section in a spacer div. The outer div is what React
  // tracks as the page's child, so the spacer never moves a node React owns.
  return (
    <div>
      <section
        ref={root}
        id="promise"
        className="relative isolate z-0 flex min-h-svh flex-col justify-end overflow-hidden bg-black pb-14 pt-32 md:pb-16"
      >
        <div className="absolute inset-0 z-0">
          <ParticleRays
            color="#c0c0be"
            particleColor="#8d8d8b"
            intensity={0.8}
            spread={1.15}
            length={1.05}
            originX={0.5}
            angle={0}
            rayCount={12}
            particleCount={12000}
            sparkle={0.7}
            rippleStrength={0.55}
            intro
          />
        </div>

        <div className="js-hero-art pointer-events-none absolute inset-x-0 top-[6%] z-[1] h-[44%] md:h-[52%] lg:h-[56%]">
          <ChromeMark />
        </div>

        <Noise opacity={0.04} />

        <div className="js-hero-inner shell relative z-[3] origin-bottom-left">
          <h1 className="t-display font-normal">
            {LINES.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <span className="js-hero-line block">{line}</span>
              </span>
            ))}
          </h1>
          <p className="js-hero-rise t-md mt-6 max-w-[38rem] text-light md:mt-8">{SUPPORT}</p>
          <div className="js-hero-rise mt-7 flex flex-wrap items-center gap-3 md:mt-9">
            <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
            <ButtonLink href="/#studio" variant="ghost">
              See our products
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
