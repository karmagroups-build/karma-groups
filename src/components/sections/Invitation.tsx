"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import ParticleRays from "@/components/fx/ParticleRays";
import { DISSOLVE } from "@/components/fx/PixelTransition";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { ButtonLink } from "@/components/ui/Button";
import { useLenis } from "@/components/chrome/SmoothScroll";
import { snapBetween } from "@/lib/scrollSnap";
import { site } from "@/content/site";

/**
 * Beat 09 — Invitation.
 *
 * A graphite surface waiting underneath the team section, showing through as
 * that one dissolves. The rays from the hero return, so the page closes the
 * way it opened.
 *
 * As the footer scrolls in, the surface draws in from the sides with its
 * bottom-right corner cut, keeping just enough height to leave the footer the
 * rest of the screen. It never leaves the screen entirely. The panel is a clip
 * rather than a resize, so the rays canvas never has to reallocate.
 *
 * Stopping part-way through the dissolve, or part-way into the footer, glides
 * to whichever end is nearer.
 */
export function Invitation() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useGsap(
    () => {
      const node = root.current;
      if (!node || prefersReducedMotion()) return;
      const panel = node.querySelector<HTMLElement>(".js-cta-panel");
      const copy = node.querySelector<HTMLElement>(".js-cta-copy");
      if (!panel || !copy) return;

      const vh = () => window.innerHeight;
      const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const footerHeight = () => document.querySelector("footer")?.offsetHeight ?? 0;
      const compact = window.matchMedia("(max-width: 767.98px)");
      const state = { q: 0 };

      const render = () => {
        const { q } = state;
        if (q <= 0) {
          panel.style.clipPath = "";
          copy.style.paddingInline = "";
          return;
        }
        const W = panel.offsetWidth;
        const H = panel.offsetHeight;
        const m = rem() * (compact.matches ? 0.5 : 2) * q;
        const cut = rem() * (compact.matches ? 1.5 : 2.25) * q;
        // Margins only at the sides: the top follows the footer up off-screen,
        // but never so far that the copy is cut into.
        const top = Math.min(q * footerHeight(), Math.max(0, copy.offsetTop - rem()));
        panel.style.clipPath = `polygon(${m}px ${top}px, ${W - m}px ${top}px, ${W - m}px ${
          H - cut
        }px, ${W - m - cut}px ${H}px, ${m}px ${H}px)`;
        // The narrow gutter is smaller than the margin; push the copy in with it.
        copy.style.paddingInline = compact.matches ? `calc(var(--gutter) + ${m}px)` : "";
      };

      const shrink = gsap.to(state, {
        q: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: node,
          start: "bottom bottom",
          end: () => `+=${footerHeight()}`,
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: render,
        },
      });

      const unsnap = snapBetween(() => {
        const st = shrink.scrollTrigger;
        if (!st) return [];
        return [st.start - vh() * DISSOLVE, st.start, st.end];
      }, lenis);

      return () => {
        shrink.scrollTrigger?.kill();
        shrink.kill();
        unsnap();
        panel.style.clipPath = "";
        copy.style.paddingInline = "";
      };
    },
    [],
    root,
  );

  return (
    <section ref={root} id="invitation" className="relative z-10 h-svh text-white">
      <div className="js-cta-panel absolute inset-0 isolate overflow-hidden bg-graphite">
        <div className="absolute inset-0 -z-10">
          <ParticleRays
            color="#c0c0be"
            particleColor="#8d8d8b"
            intensity={0.75}
            spread={1.2}
            length={1.1}
            originX={0.5}
            angle={0}
            rayCount={12}
            particleCount={8000}
            sparkle={0.7}
            rippleStrength={0.55}
            intro
          />
        </div>

        <div className="relative flex h-full flex-col justify-end pb-16 md:pb-20">
          <div className="js-cta-copy shell">
            <SplitReveal as="h2" className="t-display max-w-[14ch] text-balance">
              Tell us what you want to build.
            </SplitReveal>

            <div className="mt-10 flex flex-wrap items-center gap-3 md:mt-12">
              <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
              <ButtonLink href={site.cta.partnership.href} variant="ghost">
                {site.cta.partnership.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
