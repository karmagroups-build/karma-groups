import { SolarIcon } from "@/components/ui/Icon";
import { SplitReveal, Rise } from "@/components/fx/SplitReveal";
import { Eyebrow, Rule } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { cases, caseStructure, publishedCases } from "@/content/work";
import { beats } from "@/content/home";
import { pad2 } from "@/lib/utils";

/**
 * Beat 05 — Proof.
 *
 * No client is named here. The PRD forbids company-level attribution without
 * verification and written permission, and none of the five engagements has an
 * approval record yet — so the work is described by contribution and the page
 * says exactly why the names are absent. This is the honest version of a case
 * list, not a placeholder for one.
 */
export function Proof() {
  return (
    <section id="proof" className="relative z-10 bg-black py-28 md:py-36">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>{beats.proof.eyebrow}</Eyebrow>
            <SplitReveal as="h2" className="t-2xl mt-8 max-w-[17ch] text-balance">
              {beats.proof.headline}
            </SplitReveal>
          </div>
          <p className="t-md max-w-md text-light">{beats.proof.supporting}</p>
        </div>

        {publishedCases.length > 0 ? (
          <ul className="mt-16">
            {publishedCases.map((item, i) => (
              <li key={item.slug}>
                <Rule />
                <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 py-7">
                  <span className="t-label-sm text-mid">{pad2(i + 1)}</span>
                  <h3 className="t-xl">{item.client}</h3>
                  <p className="t-md w-full max-w-3xl text-light">{item.contribution}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-16">
            <ul className="grid gap-px bg-white/10 md:grid-cols-2">
              {cases.slice(0, 4).map((item) => (
                <Rise key={item.slug} className="bg-black p-8 md:p-10">
                  <p className="t-label text-mid">Engagement</p>
                  <p className="t-lg mt-4 max-w-md">{item.context}</p>
                  <p className="t-md mt-5 max-w-md text-light">{item.contribution}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.disciplines.map((d) => (
                      <li key={d} className="t-label-sm rounded-full border border-mid/40 px-2.5 py-1.5 text-mid">
                        {d}
                      </li>
                    ))}
                  </ul>
                </Rise>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-6 border border-dashed border-mid/40 p-8 md:flex-row md:items-center md:justify-between">
              <p className="t-md flex max-w-2xl items-start gap-3 text-light">
                <SolarIcon name="lock-keyhole-minimalistic-linear" size={20} className="mt-1 text-mid" />
                <span>
                  Client names, logos and metrics are withheld until each
                  organisation has approved the exact attribution in writing. We
                  would rather show you less than claim something we cannot
                  evidence — the named references are available on request.
                </span>
              </p>
              <ButtonLink href="/work" variant="ghost">
                How we publish work
              </ButtonLink>
            </div>
          </div>
        )}

        <div className="mt-16">
          <p className="t-label mb-6 text-mid">What a published case contains</p>
          <ol className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {caseStructure.map((field, i) => (
              <li key={field.name} className="bg-black p-6">
                <span className="t-label-sm text-mid">{pad2(i + 1)}</span>
                <h4 className="t-lg mt-2">{field.name}</h4>
                <p className="t-sm mt-2 text-light">{field.question}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
