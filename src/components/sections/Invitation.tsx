import { SplitReveal } from "@/components/fx/SplitReveal";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

/**
 * Beat 08 — Invitation.
 */
export function Invitation() {
  return (
    <section id="invitation" className="relative z-10 bg-graphite py-32 md:py-44">
      <div className="shell">
        <SplitReveal as="h2" className="t-display max-w-[14ch] text-balance">
          Tell us what you want to build.
        </SplitReveal>

        <div className="mt-14 flex flex-wrap items-center gap-3">
          <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
          <ButtonLink href={site.cta.partnership.href} variant="ghost">
            {site.cta.partnership.label}
          </ButtonLink>
        </div>

        <a
          href={`mailto:${site.contacts.general}`}
          className="t-xl mt-16 inline-block text-light underline-offset-8 transition-colors duration-300 hover:text-white hover:underline"
        >
          {site.contacts.general}
        </a>
      </div>
    </section>
  );
}
