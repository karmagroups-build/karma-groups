"use client";

import { useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { KarmaMarkFill, MARK_W } from "@/components/brand/KarmaMark";
import { Noise } from "@/components/fx/Noise";

/**
 * Entry sequence.
 *
 * The four corner markers flare, the mark fills from its baseline up through
 * its own mask, then the two Ks turn through each other and go. No words —
 * the mark is the whole statement. It plays on every load.
 *
 * The loader is client-only and sits above a page that is already in the DOM:
 * if JavaScript never runs, there is no curtain to lift. Reduced motion skips
 * the sequence entirely.
 */
export function Loader({ onDone }: { onDone?: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useGsap(
    () => {
      const node = root.current;
      if (!node) return;

      const finish = () => {
        setActive(false);
        onDone?.();
      };

      if (prefersReducedMotion()) {
        gsap.set(node, { autoAlpha: 0 });
        finish();
        return;
      }

      const dots = node.querySelectorAll<HTMLElement>(".js-loader-dot");
      const fill = node.querySelector<SVGRectElement>(".js-k-fill");
      const left = node.querySelector<SVGPathElement>(".js-k-left");
      const right = node.querySelector<SVGPathElement>(".js-k-right");
      if (!fill || !left || !right) return;

      const glow = (blur: number, spread: number, alpha: number) =>
        `0px 0px ${blur}px ${spread}px rgba(255, 255, 255, ${alpha})`;

      gsap.set(fill, { yPercent: 100 });
      gsap.set([left, right], { transformOrigin: "center center" });
      gsap.set(dots, { scale: 0 });

      const tl = gsap.timeline({ onComplete: finish });

      tl.to(dots, { scale: 1, duration: 0.3, ease: "power2.out", stagger: 0.04 })
        .to(
          dots,
          {
            keyframes: [
              { boxShadow: glow(34, 10, 0.85), duration: 0.03 },
              { boxShadow: glow(9, 0, 0.5), duration: 0.02 },
              { boxShadow: glow(42, 15, 0.8), duration: 0.04 },
              { boxShadow: glow(8, 1, 0.6), duration: 0.02 },
              { boxShadow: glow(38, 12, 0.85), duration: 0.03 },
              { boxShadow: glow(10, 2, 0.7), duration: 0.02 },
              { boxShadow: glow(45, 18, 0.8), duration: 0.04 },
              { boxShadow: glow(9, 0, 0.5), duration: 0.05 },
            ],
            ease: "none",
            stagger: { each: 0.09, from: "random" },
          },
          0.15,
        )
        // The mark fills up.
        .to(fill, { yPercent: 0, duration: 1.15, ease: "power2.inOut" }, 0.2)
        .to(dots, { scale: 0, duration: 0.45, ease: "power4.inOut" }, "-=0.2")
        // The two Ks turn through each other and go.
        .to(
          [left, right],
          {
            scale: 0,
            rotation: "+=180",
            x: (_i: number, target: SVGGraphicsElement) => {
              // Pull each glyph to the centre of the mark as it shrinks.
              const box = target.getBBox();
              return MARK_W / 2 - (box.x + box.width / 2);
            },
            duration: 0.75,
            ease: "power4.in",
          },
          "-=0.35",
        )
        .addLabel("lift", "-=0.3")
        .to(node, { autoAlpha: 0, duration: 0.85, ease: "power2.inOut" }, "lift");

      return () => {
        tl.kill();
      };
    },
    [],
    root,
  );

  if (!active) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 bg-black"
      style={{ zIndex: "var(--z-loader)" }}
      aria-hidden="true"
    >
      <Noise opacity={0.045} />

      <span className="js-loader-dot absolute left-14 top-12 size-2 bg-white" />
      <span className="js-loader-dot absolute right-14 top-12 size-2 bg-white" />
      <span className="js-loader-dot absolute bottom-12 left-14 size-2 bg-white" />
      <span className="js-loader-dot absolute bottom-12 right-14 size-2 bg-white" />

      <div className="flex h-full w-full items-center justify-center">
        <KarmaMarkFill className="w-[clamp(130px,16vw,210px)] text-white" />
      </div>
    </div>
  );
}
