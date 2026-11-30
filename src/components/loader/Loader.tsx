"use client";

import { useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { scramble } from "@/lib/scramble";
import { KarmaMarkFill, MARK_W } from "@/components/brand/KarmaMark";
import { site } from "@/content/site";
import { Noise } from "@/components/fx/Noise";

const SEEN_KEY = "karma:entered";

/** The full sequence plays once per browser session; later loads get a fade. */
function alreadyEntered(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markEntered(): void {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* Private mode: the sequence simply plays again. */
  }
}

/**
 * Entry sequence.
 *
 * Beat 1  labels scramble into place
 * Beat 2  the four corner markers flare, in random order
 * Beat 3  the mark fills from the baseline up, through its own mask
 * Beat 4  labels and markers collapse
 * Beat 5  the two Ks rotate into the centre and vanish
 * Beat 6  the curtain lifts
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
        markEntered();
        setActive(false);
        onDone?.();
      };

      if (prefersReducedMotion()) {
        gsap.set(node, { autoAlpha: 0 });
        finish();
        return;
      }

      // Returning within the same session: a short curtain lift, not the
      // whole sequence. Nobody should sit through it on every page load.
      if (alreadyEntered()) {
        gsap.to(node, {
          autoAlpha: 0,
          duration: 0.45,
          ease: "power2.inOut",
          onComplete: finish,
        });
        return;
      }

      const dots = node.querySelectorAll<HTMLElement>(".js-loader-dot");
      const labelTop = node.querySelector<HTMLElement>(".js-loader-label-top");
      const labelBottom = node.querySelector<HTMLElement>(".js-loader-label-bottom");
      const fill = node.querySelector<SVGRectElement>(".js-k-fill");
      const left = node.querySelector<SVGPathElement>(".js-k-left");
      const right = node.querySelector<SVGPathElement>(".js-k-right");
      if (!labelTop || !labelBottom || !fill || !left || !right) return;

      const glow = (blur: number, spread: number, alpha: number) =>
        `0px 0px ${blur}px ${spread}px rgba(255, 255, 255, ${alpha})`;

      gsap.set(fill, { yPercent: 100 });
      gsap.set([left, right], { transformOrigin: "center center" });
      gsap.set(dots, { scale: 0 });
      gsap.set([labelTop, labelBottom], { scale: 0 });

      const tl = gsap.timeline({ onComplete: finish });

      tl.to([labelTop, labelBottom], { scale: 1, duration: 0.35, ease: "power2.out" })
        .add(scramble(labelTop, { duration: 1.3 }), 0.1)
        .add(scramble(labelBottom, { duration: 1.3 }), 0.1)
        .to(dots, { scale: 1, duration: 0.3, ease: "power2.out" }, 0.25)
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
            stagger: { each: 0.1, from: "random" },
          },
          0.4,
        )
        // The mark fills up.
        .to(fill, { yPercent: 0, duration: 1.25, ease: "power2.inOut" }, 0.45)
        .to([dots, labelTop, labelBottom], {
          scale: 0,
          duration: 0.55,
          ease: "power4.inOut",
        })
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
            y: 0,
            duration: 0.8,
            ease: "power4.in",
          },
          "-=0.55",
        )
        .addLabel("lift", "-=0.35")
        .to(node, { autoAlpha: 0, duration: 1.1, ease: "power2.inOut" }, "lift");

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

      <p className="js-loader-label-top t-label-sm absolute left-1/2 top-14 -translate-x-1/2 text-light/60">
        {site.entity}
      </p>
      <p className="js-loader-label-bottom t-label-sm absolute bottom-14 left-1/2 -translate-x-1/2 text-light/60">
        {site.descriptor}
      </p>

      <span className="js-loader-dot absolute left-16 top-14 size-2 bg-white" />
      <span className="js-loader-dot absolute right-16 top-14 size-2 bg-white" />
      <span className="js-loader-dot absolute bottom-14 left-16 size-2 bg-white" />
      <span className="js-loader-dot absolute bottom-14 right-16 size-2 bg-white" />

      <div className="flex h-full w-full items-center justify-center">
        <KarmaMarkFill className="w-[clamp(140px,18vw,240px)] text-white" />
      </div>
    </div>
  );
}
