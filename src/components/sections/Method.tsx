"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { GlassIcon, SolarIcon, type GlassIconName } from "@/components/ui/Icon";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { Eyebrow } from "@/components/ui/Primitives";
import { stages, crossCutting } from "@/content/method";
import { beats } from "@/content/home";

/**
 * Beat 06 — Method.
 *
 * Six stages on a progress rail that fills as you scroll, with the staging
 * approval gate called out before launch. On narrow screens the rail becomes
 * stacked steps — never a sideways scroll of body copy.
 */
export function Method() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const node = root.current;
      if (!node || prefersReducedMotion()) return;

      const progress = node.querySelector<HTMLElement>(".js-progress");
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
                trigger: node.querySelector(".js-rail"),
                start: "top 72%",
                end: "bottom 60%",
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
          scrollTrigger: { trigger: node.querySelector(".js-rail"), start: "top 78%", once: true },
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
    <section ref={root} id="method" className="relative z-10 bg-black py-28 md:py-36">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>{beats.method.eyebrow}</Eyebrow>
            <SplitReveal as="h2" className="t-2xl mt-8 max-w-[18ch] text-balance">
              {beats.method.headline}
            </SplitReveal>
          </div>
          <p className="t-md max-w-md text-light">{beats.method.supporting}</p>
        </div>

        <div className="js-rail relative mt-20">
          <div className="relative mb-10 h-px w-full bg-[var(--rule)]">
            <span className="js-progress absolute inset-0 block origin-left bg-white" />
          </div>

          <ol className="grid gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-6">
            {stages.map((stage) => (
              <li key={stage.index} className="js-stage relative">
                <div className="flex items-center gap-3">
                  <GlassIcon name={stage.icon as GlassIconName} size={30} />
                  <span className="t-label-sm text-mid">{stage.index}</span>
                </div>
                <h3 className="t-lg mt-4">{stage.name}</h3>
                <p className="t-sm mt-3 text-light">{stage.experience}</p>
                <p className="t-label-sm mt-5 text-mid">{stage.deliverable}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* The gate that sits between Test and Launch. */}
        <p className="t-md mt-16 flex max-w-3xl items-start gap-3 rounded-sm border border-dashed border-mid/40 p-6 text-light">
          <SolarIcon name="shield-check-linear" size={20} className="mt-1 text-white" />
          <span>
            Nothing reaches production without a staging review and your explicit
            approval. Release gates, smoke checks and a rollback plan are part of
            launch, not an afterthought.
          </span>
        </p>

        <ul className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {crossCutting.map((item) => (
            <li key={item.name} className="bg-black p-6">
              <h4 className="t-label text-white">{item.name}</h4>
              <p className="t-sm mt-3 text-light">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
