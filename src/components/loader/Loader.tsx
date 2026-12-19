"use client";

import { useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { GLYPH_W, KarmaMarkFill, MARK_W } from "@/components/brand/KarmaMark";
import { Noise } from "@/components/fx/Noise";

/**
 * Entry sequence.
 *
 * The mark fills from its baseline up through its own mask, then the two Ks
 * turn through each other and go. No words — the mark is the whole
 * statement. It plays on every load.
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

      const fill = node.querySelector<SVGRectElement>(".js-k-fill");
      const left = node.querySelector<SVGPathElement>(".js-k-left");
      const right = node.querySelector<SVGPathElement>(".js-k-right");
      if (!fill || !left || !right) return;

      // Each glyph's distance to the centre of the mark, from the geometry
      // rather than getBBox, which is unreliable on paths inside a <mask>.
      const toCentre = MARK_W / 2 - GLYPH_W / 2;

      gsap.set(fill, { yPercent: 100 });
      gsap.set([left, right], { transformOrigin: "center center" });

      const tl = gsap.timeline({ onComplete: finish });

      tl
        // The mark fills up.
        .to(fill, { yPercent: 0, duration: 1.15, ease: "power2.inOut" }, 0.2)
        // The two Ks turn through each other and go.
        .to(
          [left, right],
          {
            scale: 0,
            rotation: "+=180",
            x: (i: number) => (i === 0 ? toCentre : -toCentre),
            duration: 0.75,
            ease: "power4.in",
          },
          "+=0.1",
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

      <div className="flex h-full w-full items-center justify-center">
        <KarmaMarkFill className="w-[clamp(130px,16vw,210px)] text-white" />
      </div>
    </div>
  );
}
