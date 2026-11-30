import type { ReactNode } from "react";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { InteractiveGrid } from "@/components/fx/InteractiveGrid";
import { MarkLattice } from "@/components/fx/MarkLattice";
import { Noise } from "@/components/fx/Noise";

/** One headline, one optional action. Nothing above the title. */
export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-black pb-24 pt-44 md:pb-32 md:pt-52">
      <InteractiveGrid variant="dark" className="opacity-45" />
      <Noise opacity={0.04} />
      <MarkLattice className="absolute right-[-18%] top-1/2 h-[150%] w-[70vw] -translate-y-1/2 text-white/60 md:right-[-8%] md:w-[42vw]" />

      <div className="shell relative z-10">
        <SplitReveal as="h1" className="t-display max-w-[14ch] text-balance">
          {title}
        </SplitReveal>
        {children && <div className="mt-12">{children}</div>}
      </div>
    </header>
  );
}
