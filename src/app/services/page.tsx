import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { GlassIcon, SolarIcon, type GlassIconName } from "@/components/ui/Icon";
import { Rise } from "@/components/fx/SplitReveal";
import { Rule } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { services, engagementModels, commercialNotes } from "@/content/services";
import { stages } from "@/content/method";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Six disciplines that work as one delivery system: product strategy and design, software engineering, quality assurance, AI and automation, security and reliability, cloud and DevOps.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Six disciplines, one delivery system.">
        <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
      </PageHeader>

      <section className="relative z-10 bg-black pb-28">
        <div className="shell">
          {services.map((service) => (
            <article key={service.slug} id={service.slug} className="scroll-mt-28">
              <Rule />
              <div className="grid gap-8 py-16 lg:grid-cols-[auto_1fr_1fr] lg:gap-12">
                <span className="grid size-20 shrink-0 place-items-center rounded-sm bg-graphite ring-1 ring-inset ring-white/10">
                  <GlassIcon name={service.icon as GlassIconName} size={42} />
                </span>

                <h2 className="t-2xl max-w-[12ch] text-balance">{service.name}</h2>

                <ul className="flex flex-col gap-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="t-md flex items-start gap-3 text-light">
                      <SolarIcon name="check-circle-linear" size={17} className="mt-1 text-mid" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <Rule />
        </div>
      </section>

      <section className="relative z-10 bg-graphite py-28">
        <div className="shell">
          <h2 className="t-2xl max-w-[16ch] text-balance">
            Three ways to engage, priced per engagement.
          </h2>

          <div className="mt-16 grid gap-px bg-white/10 lg:grid-cols-3">
            {engagementModels.map((model) => (
              <Rise key={model.name} className="bg-graphite p-8 md:p-10">
                <h3 className="t-xl">{model.name}</h3>
                <p className="t-md mt-5 text-light">{model.summary}</p>
              </Rise>
            ))}
          </div>

          <ul className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-8">
            {commercialNotes.map((note) => (
              <li key={note} className="t-md flex items-start gap-3 text-light">
                <span aria-hidden="true" className="mt-2.5 block size-1.5 shrink-0 bg-mid" />
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative z-10 bg-black py-28">
        <div className="shell">
          <h2 className="t-2xl max-w-[16ch] text-balance">
            Every engagement runs the same six stages.
          </h2>

          <ol className="mt-16 grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {stages.map((stage) => (
              <li key={stage.index} className="border-t border-[var(--rule)] pt-7">
                <GlassIcon name={stage.icon as GlassIconName} size={34} />
                <p className="t-label mt-5 text-mid tabular-nums">{stage.index}</p>
                <h3 className="t-lg mt-2">{stage.name}</h3>
                <p className="t-sm mt-4 text-light">{stage.experience}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16">
            <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
