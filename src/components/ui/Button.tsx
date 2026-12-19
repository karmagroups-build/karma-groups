"use client";

import Link from "next/link";
import { useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { attachScramble } from "@/lib/scramble";
import { SolarIcon } from "./Icon";
import { cx } from "@/lib/utils";

/** `ink` is the primary button for white surfaces. */
type Variant = "primary" | "ink" | "ghost";

/**
 * Near-square corners with the bottom-right one cut away, and a sheen that
 * crosses on hover. The shape and the shimmer live in globals.css (`.btn`),
 * because the slanted edge needs a clip-path and a gradient working together
 * and neither survives being spelled out in utility classes.
 */
const BASE =
  "btn group inline-flex items-center gap-3 px-6 py-3.5 t-label transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-45";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-white text-black hover:bg-light",
  ink: "bg-black text-white hover:bg-graphite",
  ghost: "btn--outline text-current",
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
      <Shimmer />
      <span ref={label} className="relative">
        {children}
      </span>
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
      <Shimmer />
      <span ref={label} className="relative">
        {children}
      </span>
      {icon && <Arrow external={external} />}
    </Link>
  );
}

function Shimmer() {
  return <span aria-hidden="true" className="btn__shimmer" />;
}

function Arrow({ external }: { external?: boolean }) {
  return (
    <span aria-hidden="true" className="relative z-[1] block size-4 overflow-hidden">
      <span className="absolute inset-0 transition-transform duration-[340ms] [transition-timing-function:var(--ease-power4)] group-hover:translate-x-full">
        <SolarIcon name={external ? "arrow-right-up-linear" : "alt-arrow-right-linear"} size={16} />
      </span>
      <span className="absolute inset-0 -translate-x-full transition-transform duration-[340ms] [transition-timing-function:var(--ease-power4)] group-hover:translate-x-0">
        <SolarIcon name={external ? "arrow-right-up-linear" : "alt-arrow-right-linear"} size={16} />
      </span>
    </span>
  );
}
