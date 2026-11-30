import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { GlassIcon, SolarIcon, type GlassIconName } from "@/components/ui/Icon";
import { Rise } from "@/components/fx/SplitReveal";
import { Eyebrow, Rule } from "@/components/ui/Primitives";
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
      <PageHeader
        eyebrow="What we deliver"
        title="Six disciplines, one delivery system."
        lede="We do not sell services in isolation. Strategy informs engineering, QA starts at discovery, and the people who build it are the people who hand it over."
      >
        <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
      </PageHeader>

      <section className="relative z-10 bg-black pb-28">
        <div className="shell">
          {services.map((service) => (
            <article key={service.slug} id={service.slug} className="scroll-mt-28">
              <Rule />
              <div className="grid gap-8 py-14 lg:grid-cols-[auto_1fr_1fr] lg:gap-12">
                <div className="flex items-start gap-5 lg:w-64">
                  <span className="grid size-16 shrink-0 place-items-center rounded-sm bg-graphite ring-1 ring-inset ring-white/10">
                    <GlassIcon name={service.icon as GlassIconName} size={34} />
                  </span>
                  <span className="t-label-sm mt-2 text-mid">[{service.index}]</span>
                </div>

                <div>
                  <h2 className="t-2xl max-w-[14ch] text-balance">{service.name}</h2>
                  <p className="t-md mt-5 max-w-md text-light">{service.capability}</p>
                </div>

                <div>
                  <p className="t-label mb-5 text-mid">What you get</p>
                  <ul className="flex flex-col gap-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="t-md flex items-start gap-3 text-light">
                        <SolarIcon name="check-circle-linear" size={17} className="mt-1 text-mid" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
          <Rule />
        </div>
      </section>

      <section className="relative z-10 bg-graphite py-28">
        <div className="shell">
          <Eyebrow className="text-light/70">How we work together</Eyebrow>
          <h2 className="t-2xl mt-8 max-w-[18ch] text-balance">
            Three ways to engage, priced per engagement.
          </h2>

          <div className="mt-14 grid gap-px bg-white/10 lg:grid-cols-3">
            {engagementModels.map((model) => (
              <Rise key={model.name} className="bg-graphite p-8 md:p-10">
                <h3 className="t-xl">{model.name}</h3>
                <p className="t-md mt-4 text-light">{model.summary}</p>
                <p className="t-label mt-8 text-mid">{model.fit}</p>
              </Rise>
            ))}
          </div>

          <div className="mt-12 border border-dashed border-mid/40 p-8">
            <p className="t-label mb-5 text-mid">What is standard, and what is scoped separately</p>
            <ul className="flex flex-col gap-3">
              {commercialNotes.map((note) => (
                <li key={note} className="t-md flex items-start gap-3 text-light">
                  <span aria-hidden="true" className="mt-2.5 block size-1.5 shrink-0 bg-mid" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-black py-28">
        <div className="shell">
          <Eyebrow>The approach</Eyebrow>
          <h2 className="t-2xl mt-8 max-w-[16ch] text-balance">
            Every engagement runs the same six stages.
          </h2>

          <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {stages.map((stage) => (
              <li key={stage.index} className="border-t border-[var(--rule)] pt-6">
                <div className="flex items-center gap-3">
                  <GlassIcon name={stage.icon as GlassIconName} size={28} />
                  <span className="t-label-sm text-mid">{stage.index}</span>
                </div>
                <h3 className="t-lg mt-4">{stage.name}</h3>
                <p className="t-sm mt-3 text-light">{stage.experience}</p>
                <p className="t-label-sm mt-5 text-mid">{stage.deliverable}</p>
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
