"use client";

import Link from "next/link";
import { useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { attachScramble } from "@/lib/scramble";
import { SolarIcon } from "./Icon";
import { cx } from "@/lib/utils";

type Variant = "primary" | "ghost" | "inverse";

const BASE =
  "group relative inline-flex items-center gap-3 rounded-full px-6 py-3.5 t-label transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-45";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-white text-black hover:bg-light",
  ghost: "border border-current/35 text-current hover:border-current",
  inverse: "bg-black text-white hover:bg-graphite",
};

function useScrambleLabel() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return attachScramble(el);
  }, []);
  return ref;
}

export function Button({
  children,
  variant = "primary",
  className,
  icon = true,
  ...props
}: {
  children: ReactNode;
  variant?: Variant;
  icon?: boolean;
} & ComponentProps<"button">) {
  const label = useScrambleLabel();
  return (
    <button className={cx(BASE, VARIANTS[variant], className)} {...props}>
      <span ref={label}>{children}</span>
      {icon && <Arrow />}
    </button>
  );
}

export function ButtonLink({
  children,
  href,
  variant = "primary",
  className,
  icon = true,
  external,
  ...props
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
  icon?: boolean;
  external?: boolean;
} & Omit<ComponentProps<typeof Link>, "href">) {
  const label = useScrambleLabel();
  const extra = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Link href={href} className={cx(BASE, VARIANTS[variant], className)} {...extra} {...props}>
      <span ref={label}>{children}</span>
      {icon && <Arrow external={external} />}
    </Link>
  );
}

function Arrow({ external }: { external?: boolean }) {
  return (
    <span aria-hidden="true" className="relative block size-4 overflow-hidden">
      <span className="absolute inset-0 transition-transform duration-[340ms] [transition-timing-function:var(--ease-power4)] group-hover:translate-x-full">
        <SolarIcon name={external ? "arrow-right-up-linear" : "alt-arrow-right-linear"} size={16} />
      </span>
      <span className="absolute inset-0 -translate-x-full transition-transform duration-[340ms] [transition-timing-function:var(--ease-power4)] group-hover:translate-x-0">
        <SolarIcon name={external ? "arrow-right-up-linear" : "alt-arrow-right-linear"} size={16} />
      </span>
    </span>
  );
}
