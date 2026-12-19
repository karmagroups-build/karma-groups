import ParticleRays from "@/components/fx/ParticleRays";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { Noise } from "@/components/fx/Noise";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

/**
 * Beat 09 — Invitation.
 *
 * Waits underneath the team section and shows through as that one dissolves.
 * The rays from the hero return, so the page closes the way it opened.
 */
export function Invitation() {
  return (
    <section
      id="invitation"
      className="relative isolate z-10 flex min-h-svh flex-col justify-end overflow-hidden bg-black pb-20 pt-40 md:pb-28"
    >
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
      <Noise opacity={0.04} />

      <div className="shell relative">
        <SplitReveal as="h2" className="t-display max-w-[14ch] text-balance">
          Tell us what you want to build.
        </SplitReveal>

        <div className="mt-14 flex flex-wrap items-center gap-3">
          <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
          <ButtonLink href={site.cta.partnership.href} variant="ghost">
            {site.cta.partnership.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
