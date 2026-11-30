import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

/** Status language is fixed by PRD 7.1; this only styles it. */
export function StatusTag({
  children,
  tone = "dark",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={cx(
        "t-label-sm inline-block rounded-full border px-2.5 py-1.5",
        tone === "dark" ? "border-mid/50 text-light" : "border-graphite/35 text-graphite",
      )}
    >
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

