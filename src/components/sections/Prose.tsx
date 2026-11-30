import type { ReactNode } from "react";

/** Long-form legal / policy copy. White text on black at a readable measure. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="flex max-w-3xl flex-col gap-6 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-8 [&_h2]:text-[1.35rem] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:text-white [&_li]:text-light [&_p]:text-light [&_ul]:flex [&_ul]:list-none [&_ul]:flex-col [&_ul]:gap-3">
      {children}
    </div>
  );
}
