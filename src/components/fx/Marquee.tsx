"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { cx } from "@/lib/utils";

/**
 * Edge-to-edge scrolling band. Duplicated content keeps the loop seamless;
 * the duplicates are hidden from assistive technology so the phrase is
 * announced once.
 */
export function Marquee({
  text,
  repeat = 4,
  speed = 28,
  className,
}: {
  text: string;
  repeat?: number;
  speed?: number;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const el = wrap.current;
      if (!el || prefersReducedMotion()) return;
      const tween = gsap.to(el, {
        xPercent: -100 / repeat,
        duration: speed,
        ease: "none",
        repeat: -1,
      });
      return () => tween.kill();
    },
    [repeat, speed],
    wrap,
  );

  return (
    <div className={cx("relative w-full overflow-hidden", className)}>
      <div ref={wrap} className="flex w-max">
        {Array.from({ length: repeat }).map((_, i) => (
          <span
            key={i}
            aria-hidden={i > 0 ? "true" : undefined}
            className="t-display flex shrink-0 items-center gap-10 whitespace-nowrap pr-10"
          >
            {text}
            <span aria-hidden="true" className="text-mid">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
