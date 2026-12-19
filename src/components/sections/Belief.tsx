"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { PixelTransition } from "@/components/fx/PixelTransition";

const LABEL = "This is KARMA";
const DIM = 0.14;
/** How many words the fill's soft leading edge spans. */
const SOFT = 4;

const STATEMENT =
  "Precision-driven, people-centered and solution-oriented. Our technology agency and product studio takes ideas from a pitch deck to a product that works. Across product strategy, design, software engineering, quality assurance, AI and automation, security and the cloud. Somewhere between bold ambition and careful craft. How we work: Build bold. Design clean. Deliver fast. This is KARMA.";

/**
 * Beat 02 — Belief.
 *
 * A white surface slides over the pinned hero with its top-right corner cut
 * like the buttons. The paragraph reads itself in as you scroll, each word
 * darkening from a pale grey to black, then the surface dissolves pixel by
 * pixel into the services section rising underneath it.
 *
 * The label sits in the first line's indent as an inline block, so it shares
 * the paragraph's left edge and baseline at every width.
 */
export function Belief() {
  const body = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const node = body.current;
      const section = node?.closest("section");
      if (!node || !section || prefersReducedMotion()) return;

      const words = Array.from(node.querySelectorAll<HTMLElement>(".js-word"));
      const state = { p: 0 };

      // Every word is derived from one progress value on each frame, so a
      // refresh or a fast scrub can never leave the paragraph half-filled
      // in the wrong order.
      const render = () => {
        const head = state.p * (words.length + SOFT);
        words.forEach((word, i) => {
          const fill = Math.min(1, Math.max(0, (head - i) / SOFT));
          word.style.opacity = String(DIM + (1 - DIM) * fill);
        });
      };
      render();

      const tween = gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
          end: () => `+=${window.innerHeight * 1.2}`,
          scrub: 0.6,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        words.forEach((word) => (word.style.opacity = ""));
      };
    },
    [],
    body,
  );

  const words = STATEMENT.split(" ");

  return (
    <PixelTransition id="belief" className="chamfer-tr text-black">
      <div ref={body} className="flex h-full items-center">
        <div className="shell">
          <p className="text-[clamp(1.6rem,3.4vw,3.3rem)] font-light leading-[1.14] tracking-[-0.02em]">
            <span className="inline-block w-[clamp(7rem,15vw,15rem)] align-baseline text-[clamp(0.8rem,0.9vw,0.95rem)] font-normal tracking-normal text-graphite">
              {LABEL}
            </span>
            {words.map((word, i) => (
              <span key={i}>
                <span className="js-word">{word}</span>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </p>
        </div>
      </div>
    </PixelTransition>
  );
}
