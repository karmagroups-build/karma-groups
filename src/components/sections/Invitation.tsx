"use client";

import { useRef } from "react";
import ParticleRays from "@/components/fx/ParticleRays";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { ButtonLink } from "@/components/ui/Button";
import { useNavThemeWhileUnderHeader } from "@/lib/navTheme";
import { site } from "@/content/site";

/**
 * Beat 09 — Invitation.
 *
 * A white surface waiting underneath the team section, showing through as
 * that one dissolves. The rays from the hero return in ink, so the page closes
 * the way it opened. Scrolling on lifts it off the footer underneath.
 */
export function Invitation() {
  const root = useRef<HTMLElement>(null);
  useNavThemeWhileUnderHeader(root, "light");

  return (
    <section
      ref={root}
      id="invitation"
      className="relative isolate z-10 flex min-h-svh flex-col justify-end overflow-hidden bg-white pb-20 pt-40 text-black md:pb-28"
    >
      <div className="absolute inset-0 -z-10">
        <ParticleRays
          color="#5c5c5a"
          particleColor="#4b4b49"
          intensity={0.9}
          spread={1.2}
          length={1.1}
          originX={0.5}
          angle={0}
          rayCount={12}
          particleCount={8000}
          sparkle={0.7}
          rippleStrength={0.55}
          lightMode
          intro
        />
      </div>

      <div className="shell relative">
        <SplitReveal as="h2" className="t-display max-w-[14ch] text-balance">
          Tell us what you want to build.
        </SplitReveal>

        <div className="mt-14 flex flex-wrap items-center gap-3">
          <ButtonLink href={site.cta.primary.href} variant="ink">
            {site.cta.primary.label}
          </ButtonLink>
          <ButtonLink href={site.cta.partnership.href} variant="ghost">
            {site.cta.partnership.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
