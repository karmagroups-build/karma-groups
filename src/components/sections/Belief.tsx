import { PixelTransition } from "@/components/fx/PixelTransition";
import { InteractiveGrid } from "@/components/fx/InteractiveGrid";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { Eyebrow } from "@/components/ui/Primitives";
import { beats, outcomes } from "@/content/home";
import { site } from "@/content/site";

/**
 * Beat 02 — Belief.
 *
 * A light surface held under the cursor-reactive grid, pinned while you read
 * it, then dissolved pixel by pixel into the dark section that follows.
 */
export function Belief() {
  return (
    <PixelTransition
      id="belief"
      navbarTheme="light"
      pixelClassName="text-black"
      className="bg-smoke text-black"
    >
      <InteractiveGrid variant="light" />

      <div className="shell relative z-10 py-28">
        <Eyebrow className="text-graphite/60">{beats.belief.eyebrow}</Eyebrow>

        <SplitReveal
          as="h2"
          className="t-2xl mt-10 max-w-[18ch] text-balance"
        >
          {beats.belief.headline}
        </SplitReveal>

        <SplitReveal
          as="p"
          className="t-lg mt-10 max-w-3xl text-graphite"
          delay={0.1}
        >
          {beats.belief.supporting}
        </SplitReveal>

        <ul className="mt-16 grid gap-px border-t border-graphite/15 md:grid-cols-3">
          {outcomes.map((outcome, i) => (
            <li key={outcome} className="border-t border-graphite/15 pt-6 md:border-t-0 md:pt-8">
              <span className="t-label-sm text-graphite/55">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="t-md mt-3 max-w-xs pr-6 text-graphite">{outcome}</p>
            </li>
          ))}
        </ul>

        <p className="t-label mt-16 text-graphite/55">
          {site.philosophy.join(" · ")}
        </p>
      </div>
    </PixelTransition>
  );
}
