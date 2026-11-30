import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { SolarIcon } from "@/components/ui/Icon";
import { Rise } from "@/components/fx/SplitReveal";
import { Eyebrow, Rule } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { cases, caseStructure, publishedCases } from "@/content/work";
import { site } from "@/content/site";
import { pad2 } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Work",
  description:
    "How KARMA publishes client work: exact scope, approved attribution and evidence we can show. Named references are available on request.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Proof of execution"
        title="We publish what we can evidence."
        lede="A case study is a claim about someone else's business. We do not make one until the organisation has approved the exact wording, the scope and the assets — so this page shows the work, and tells you plainly what is still held."
      />

      <section className="relative z-10 bg-black pb-24">
        <div className="shell">
          <Eyebrow>Engagements</Eyebrow>
          <p className="t-md mt-6 max-w-2xl text-light">
            {publishedCases.length > 0
              ? "Approved client cases."
              : "Described by contribution. Client names, logos and metrics are withheld until each organisation has given written permission."}
          </p>

          <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-2">
            {cases.map((item, i) => (
              <Rise key={item.slug} className="bg-black p-8 md:p-10">
                <article>
                  <div className="flex items-start justify-between gap-4">
                    <span className="t-label-sm text-mid">{pad2(i + 1)}</span>
                    <span className="t-label-sm rounded-full border border-mid/40 px-2.5 py-1.5 text-mid">
                      {item.published ? "Published" : "Pending permission"}
                    </span>
                  </div>

                  <h2 className="t-xl mt-6">
                    {item.published ? item.client : "Client withheld"}
                  </h2>
                  <p className="t-md mt-4 max-w-md text-light">{item.context}</p>

                  <p className="t-label mt-8 text-mid">Our contribution</p>
                  <p className="t-md mt-3 max-w-md text-light">{item.contribution}</p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.disciplines.map((d) => (
                      <li
                        key={d}
                        className="t-label-sm rounded-full border border-mid/35 px-2.5 py-1.5 text-mid"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              </Rise>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-6 border border-dashed border-mid/40 p-8 md:flex-row md:items-center md:justify-between">
            <p className="t-md flex max-w-2xl items-start gap-3 text-light">
              <SolarIcon name="info-circle-linear" size={20} className="mt-1 text-mid" />
              <span>
                Want the named references? Ask us in an inquiry and we will share what
                each client has agreed we can share, directly with you.
              </span>
            </p>
            <ButtonLink href={site.cta.primary.href}>Ask for references</ButtonLink>
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-graphite py-28">
        <div className="shell">
          <Eyebrow className="text-light/70">Our publishing standard</Eyebrow>
          <h2 className="t-2xl mt-8 max-w-[17ch] text-balance">
            What goes into every case we publish.
          </h2>

          <ol className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {caseStructure.map((field, i) => (
              <li key={field.name} className="bg-graphite p-8">
                <span className="t-label-sm text-mid">{pad2(i + 1)}</span>
                <h3 className="t-lg mt-3">{field.name}</h3>
                <p className="t-sm mt-3 text-light">{field.question}</p>
              </li>
            ))}
          </ol>

          <Rule className="my-12" />

          <ul className="flex flex-col gap-4">
            {[
              "No invented logos, testimonials, metrics or URLs.",
              "A team member's personal career history is never presented as a KARMA engagement.",
              "Each published case has an approval record naming the owner, the permission status and the evidence source.",
            ].map((rule) => (
              <li key={rule} className="t-md flex items-start gap-3 text-light">
                <SolarIcon name="shield-check-linear" size={18} className="mt-1 text-white" />
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
