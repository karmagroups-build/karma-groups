import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Primitives";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { InteractiveGrid } from "@/components/fx/InteractiveGrid";
import { Noise } from "@/components/fx/Noise";

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-black pb-20 pt-36 md:pb-28 md:pt-44">
      <InteractiveGrid variant="dark" className="opacity-50" />
      <Noise opacity={0.04} />
      <div className="shell relative z-10">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitReveal as="h1" className="t-display mt-8 max-w-[15ch] text-balance">
          {title}
        </SplitReveal>
        <p className="t-lg mt-10 max-w-2xl text-light">{lede}</p>
        {children && <div className="mt-12">{children}</div>}
      </div>
    </header>
  );
}
