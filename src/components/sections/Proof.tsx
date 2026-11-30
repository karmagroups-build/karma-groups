import { SplitReveal } from "@/components/fx/SplitReveal";
import { ButtonLink } from "@/components/ui/Button";
import { cases } from "@/content/work";
import { pad2 } from "@/lib/utils";

/**
 * Beat 05 — Proof.
 *
 * No client is named. The PRD forbids company-level attribution without
 * written permission, and none of these engagements has an approval record
 * yet — so the work is shown by what we actually did, and the one line that
 * explains the absence stays because removing it would be misleading.
 */
export function Proof() {
  return (
    <section id="proof" className="relative z-10 bg-black py-28 md:py-36">
      <div className="shell">
        <SplitReveal as="h2" className="t-2xl max-w-[16ch] text-balance">
          Technology built around real business problems.
        </SplitReveal>

        <ul className="mt-20">
          {cases.slice(0, 4).map((item, i) => (
            <li
              key={item.slug}
              className="grid gap-4 border-t border-[var(--rule)] py-8 md:grid-cols-[4rem_1fr_auto] md:items-baseline md:gap-10"
            >
              <span className="t-label text-mid tabular-nums">{pad2(i + 1)}</span>
              <p className="t-lg max-w-3xl">{item.contribution}</p>
              <span className="t-label text-mid">{item.disciplines[0]}</span>
            </li>
          ))}
          <li aria-hidden="true" className="border-t border-[var(--rule)]" />
        </ul>

        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-md max-w-xl text-light">
            Client names are withheld until each organisation approves the exact
            attribution in writing.
          </p>
          <ButtonLink href="/work" variant="ghost">
            How we publish work
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
