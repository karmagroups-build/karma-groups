import { PixelTransition } from "@/components/fx/PixelTransition";
import { InteractiveGrid } from "@/components/fx/InteractiveGrid";
import { SplitReveal } from "@/components/fx/SplitReveal";

/**
 * Beat 02 — Belief.
 *
 * One statement on a light surface, under a cursor-reactive grid, pinned while
 * you read it and then dissolved pixel by pixel into the dark that follows.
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
        <SplitReveal as="h2" className="t-display max-w-[15ch] text-balance">
          Your idea deserves more than a pitch deck.
        </SplitReveal>
      </div>
    </PixelTransition>
  );
}
