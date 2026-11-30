import { SplitReveal } from "@/components/fx/SplitReveal";
import { Eyebrow } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { SolarIcon } from "@/components/ui/Icon";
import { beats } from "@/content/home";
import { site } from "@/content/site";

const expectations = [
  "A 30-minute call. You describe what you want to build and who it is for.",
  "We ask about constraints, timing and what success would look like.",
  "You get a written summary with a suggested shape of work — no obligation.",
];

/**
 * Beat 08 — Invitation.
 */
export function Invitation() {
  return (
    <section id="invitation" className="relative z-10 bg-graphite py-28 md:py-36">
      <div className="shell">
        <Eyebrow className="text-light/70">{beats.invitation.eyebrow}</Eyebrow>

        <SplitReveal as="h2" className="t-display mt-10 max-w-[14ch] text-balance">
          {beats.invitation.headline}
        </SplitReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
              <ButtonLink href={site.cta.partnership.href} variant="ghost">
                {site.cta.partnership.label}
              </ButtonLink>
            </div>

            <div className="mt-10 flex flex-col gap-4">
              <a
                href={`mailto:${site.contacts.general}`}
                className="t-md inline-flex items-center gap-3 text-light underline-offset-4 hover:text-white hover:underline"
              >
                <SolarIcon name="letter-linear" size={18} />
                {site.contacts.general}
              </a>
              <a
                href={site.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="t-md inline-flex items-center gap-3 text-light underline-offset-4 hover:text-white hover:underline"
              >
                <SolarIcon name="link-linear" size={18} />
                LinkedIn
                <SolarIcon name="arrow-right-up-linear" size={13} />
              </a>
            </div>
          </div>

          <div>
            <p className="t-label mb-6 text-mid">What the first conversation looks like</p>
            <ol className="flex flex-col gap-5">
              {expectations.map((item, i) => (
                <li key={item} className="flex gap-4 border-t border-white/10 pt-5">
                  <span className="t-label-sm shrink-0 text-mid">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="t-md text-light">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
