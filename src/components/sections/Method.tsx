"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { GlassIcon, type GlassIconName } from "@/components/ui/Icon";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { Framed } from "@/components/ui/Framed";
import { stages } from "@/content/method";

/**
 * Beat 06 — Method.
 *
 * Six stages on a rail that fills as you scroll. On narrow screens it becomes
 * stacked steps — never a sideways scroll of body copy. What each stage
 * delivers is on /services.
 */
export function Method() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const node = root.current;
      if (!node || prefersReducedMotion()) return;

      const progress = node.querySelector<HTMLElement>(".js-progress");
      const rail = node.querySelector(".js-rail");
      const steps = node.querySelectorAll<HTMLElement>(".js-stage");
      const tweens: gsap.core.Tween[] = [];

      if (progress) {
        tweens.push(
          gsap.fromTo(
            progress,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: rail,
                start: "top 75%",
                end: "bottom 65%",
                scrub: true,
              },
            },
          ),
        );
      }

      tweens.push(
        gsap.from(steps, {
          opacity: 0,
          y: 30,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: rail, start: "top 80%", once: true },
        }),
      );

      return () => {
        tweens.forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill();
        });
      };
    },
    [],
    root,
  );

  return (
    <section
      ref={root}
      id="method"
      className="relative z-10 bg-black py-28 md:py-36"
    >
      <div className="shell">
        <SplitReveal as="h2" className="t-2xl max-w-[16ch] text-balance">
          From idea to impact. Six steps, one goal.
        </SplitReveal>

        <Framed className="js-rail mt-20">
          <div className="relative">
            <div className="relative mb-12 h-px w-full bg-[var(--rule)]">
              <span className="js-progress absolute inset-0 block origin-left bg-white" />
            </div>

            <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
              {stages.map((stage) => (
                <li key={stage.index} className="js-stage">
                  <GlassIcon name={stage.icon as GlassIconName} size={40} />
                  <p className="t-label mt-6 text-mid tabular-nums">
                    {stage.index}
                  </p>
                  <h3 className="t-lg mt-2">{stage.name}</h3>
                </li>
              ))}
            </ol>
          </div>
        </Framed>
      </div>
    </section>
  );
}
