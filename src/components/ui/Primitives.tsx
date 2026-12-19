import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

/** Status language is fixed by PRD 7.1; this only styles it. */
export function StatusTag({ children }: { children: ReactNode }) {
  return (
    <span className="t-label-sm inline-block border border-mid/50 px-2.5 py-1.5 text-light">
      {children}
    </span>
  );
}

export function Rule({ className }: { className?: string }) {
  return (
    <hr
      className={cx("h-px w-full border-0 bg-[var(--rule)]", className)}
      aria-hidden="true"
    />
  );
}

