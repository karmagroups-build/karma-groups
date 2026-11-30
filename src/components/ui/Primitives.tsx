import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cx("t-label flex items-center gap-2.5 text-mid", className)}>
      <span aria-hidden="true" className="block size-1.5 bg-current" />
      {children}
    </p>
  );
}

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

/** Number + label pair used for section indexes. */
export function IndexLabel({
  index,
  label,
  className,
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cx("t-label flex items-baseline gap-3 text-mid", className)}>
      <span className="tabular-nums">[{index}]</span>
      <span>{label}</span>
    </div>
  );
}
