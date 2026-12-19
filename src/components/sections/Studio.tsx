"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { hideNav } from "@/lib/navTheme";
import { StatusTag } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { Slot } from "@/components/fx/Slot";
import {
  HANDOVER,
  PROCESS_FRAME,
  ProcessDim,
  ProcessTitle,
  bigTitleScale,
} from "@/components/sections/Method";
import { featuredProducts, type Product } from "@/content/products";
import { cx } from "@/lib/utils";

/*
 * Scroll budget while the panel is stuck, in viewport heights:
 * the reveal from under the section above, one STEP per project change, a
 * HOLD on the last project, the EXPAND of its image to full screen, and the
 * FADE that hands over to the section tucked underneath.
 */
const REVEAL = 1;
const STEP = 0.6;
const HOLD = 0.3;
const EXPAND = 0.9;
const FADE = HANDOVER;

const HEADING = "Products shaped by problems worth solving.";

/**
 * Where a carousel image sits for a distance `d` from the one in focus
 * (0 = in focus, ±1 = the neighbours above and below). The images ride a
 * wheel whose hub is off to the left, so neighbours swing out along an arc,
 * shrink, fade and blur. Offsets are percentages of the image's own size, so
 * the same numbers hold at every width and are safe to render on the server.
 */
function arc(d: number) {
  const a = Math.min(Math.abs(d), 2.2);
  const theta = (d * 30 * Math.PI) / 180;
  const radius = 1.9; // in image heights
  return {
    xPercent: -50 - (1 - Math.cos(theta)) * radius * 75,
    yPercent: -50 + Math.sin(theta) * radius * 100,
    rotation: d * 9,
    scale: 1 - 0.16 * a,
    opacity: Math.max(0, 1 - 0.6 * a),
    filter: `blur(${(a * 5).toFixed(2)}px)`,
    zIndex: 10 - Math.round(a * 2),
  };
}

/**
 * The narrow-screen layout: the images sit side by side in a row, the
 * neighbours well apart and much smaller, peeking in at the edges, faded and
 * blurred.
 */
function row(d: number) {
  const a = Math.min(Math.abs(d), 2.2);
  return {
    xPercent: -50 + d * 90,
    yPercent: -50,
    rotation: 0,
    scale: Math.max(0.15, 1 - 0.38 * a),
    opacity: Math.max(0, 1 - 0.5 * a),
    filter: `blur(${(a * 2).toFixed(2)}px)`,
    zIndex: 10 - Math.round(a * 2),
  };
}

function arcStyle(d: number): CSSProperties {
  const p = arc(d);
  return {
    transform: `translate(${p.xPercent}%, ${p.yPercent}%) rotate(${p.rotation}deg) scale(${p.scale})`,
    opacity: p.opacity,
    filter: p.filter,
    zIndex: p.zIndex,
  };
}

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Beat 04 — Product studio.
 *
 * The section waits underneath the services section and is uncovered as that
 * one scrolls away, drawing in from full bleed to a margined panel with its
 * bottom-right corner cut. It then holds, and scroll turns a wheel of product
 * images on the left: one in focus, its neighbours swung out above and below,
 * faded and blurred. On a phone the wheel straightens into a horizontal row
 * and the margins tighten. The copy follows the image in focus, each change
 * rolling through like a slot reel.
 *
 * On the last project the panel opens back out to full bleed while that image
 * grows to cover the screen and darkens, with the process title arriving over
 * it at its large starting size and in its exact place. The whole panel then
 * fades to show the process section, identical at that moment, underneath.
 *
 * The header fades out once the panel has settled and stays out through the
 * process section.
 *
 * Under reduced motion the products are an ordinary stacked list.
 */
export function Studio() {
  const reduced = useReducedMotion();
  return reduced ? <StudioList /> : <StudioCarousel />;
}

function StudioCarousel() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const count = featuredProducts.length;
  const turns = STEP * (count - 1);

  useGsap(
    () => {
      const node = root.current;
      if (!node) return;

      const frame = node.querySelector<HTMLElement>(".js-frame");
      const stage = node.querySelector<HTMLElement>(".js-stage");
      const copy = node.querySelector<HTMLElement>(".js-copy");
      const items = Array.from(node.querySelectorAll<HTMLElement>(".js-arc-item"));
      const next = node.querySelector<HTMLElement>(".js-next-title");
      const dim = node.querySelector<HTMLElement>(".js-next-dim");
      if (!frame || !stage || !copy || !next || !dim) return;
      const last = items[items.length - 1];
      const lastOutline = last?.querySelector<HTMLElement>(".js-frame-outline");
      const lastImage = last?.querySelector<HTMLElement>(".js-frame-image");
      const vh = () => window.innerHeight;
      const compact = window.matchMedia("(max-width: 767.98px)");
      const place = (d: number) => (compact.matches ? row(d) : arc(d));

      // The expanding image sheds its frame as soon as it starts to grow: the
      // outline fades, the gap inside it closes and both corner cuts flatten.
      const strip = (k: number) => {
        if (!lastOutline || !lastImage) return;
        if (k <= 0) {
          lastOutline.style.removeProperty("--line-color");
          lastOutline.style.removeProperty("--cut");
          lastOutline.style.padding = "";
          lastImage.style.removeProperty("--cut");
          return;
        }
        const keep = 1 - k;
        lastOutline.style.setProperty(
          "--line-color",
          `color-mix(in oklab, currentColor ${(32 * keep).toFixed(1)}%, transparent)`,
        );
        lastOutline.style.setProperty("--cut", `${(2 * keep).toFixed(3)}rem`);
        lastOutline.style.padding = `calc(var(--frame-gap) * ${keep.toFixed(3)})`;
        lastImage.style.setProperty("--cut", `${(1.625 * keep).toFixed(3)}rem`);
      };
      let big = bigTitleScale(next);

      // Tucked under the section above so it is uncovered rather than scrolled
      // in, and pulling the next section under its own tail for the hand-over.
      node.style.marginTop = "-100svh";
      node.style.marginBottom = `-${(1 + FADE) * 100}svh`;

      const state = { settle: 0, turn: 0, expand: 0, fade: 0 };

      const render = () => {
        const e = easeInOut(state.expand);
        strip(Math.min(1, state.expand * 6));
        gsap.set(frame, {
          "--inset": state.settle * (1 - e),
          autoAlpha: 1 - state.fade,
        });
        gsap.set(copy, { opacity: 1 - Math.min(1, state.expand * 2) });
        gsap.set(dim, { opacity: e });
        gsap.set(next, {
          scale: big,
          opacity: Math.min(1, Math.max(0, (state.expand - 0.35) / 0.5)),
          y: (1 - e) * 40,
        });

        items.forEach((item, i) => {
          const d = i - state.turn;
          const base = place(d);
          if (item === last && e > 0) {
            const f = frame.getBoundingClientRect();
            const s = stage.getBoundingClientRect();
            const cover =
              Math.max(f.width / item.offsetWidth, f.height / item.offsetHeight) * 1.06;
            gsap.set(item, {
              ...base,
              x: (f.left + f.width / 2 - (s.left + s.width / 2)) * e,
              y: (f.top + f.height / 2 - (s.top + s.height / 2)) * e,
              scale: base.scale + (cover - base.scale) * e,
              rotation: base.rotation * (1 - e),
              filter: "none",
              zIndex: 20,
              visibility: "visible",
            });
            return;
          }
          gsap.set(item, {
            ...base,
            x: 0,
            y: 0,
            opacity: base.opacity * (1 - e),
            visibility: Math.abs(d) > 2.2 ? "hidden" : "visible",
          });
        });

        setActive(Math.round(state.turn));
      };

      gsap.set(items, { clearProps: "transform" });
      render();

      const phase = (key: keyof typeof state, to: number, from: number, length: number) =>
        gsap.to(state, {
          [key]: to,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: node,
            start: () => `top top-=${vh() * from}`,
            end: () => `+=${vh() * length}`,
            scrub: key === "turn" ? 0.7 : true,
            invalidateOnRefresh: true,
          },
        });

      const tweens = [
        phase("settle", 1, 0, REVEAL),
        phase("turn", count - 1, REVEAL, turns),
        phase("expand", 1, REVEAL + turns + HOLD, EXPAND),
        phase("fade", 1, REVEAL + turns + HOLD + EXPAND, FADE),
      ];

      const quiet = ScrollTrigger.create({
        trigger: node,
        start: () => `top top-=${vh() * REVEAL}`,
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onToggle: (self) => hideNav("studio", self.isActive),
      });

      const onResize = () => {
        big = bigTitleScale(next);
        render();
      };
      window.addEventListener("resize", onResize, { passive: true });

      return () => {
        tweens.forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill();
        });
        quiet.kill();
        strip(0);
        hideNav("studio", false);
        window.removeEventListener("resize", onResize);
        node.style.marginTop = "";
        node.style.marginBottom = "";
      };
    },
    [count, turns],
    root,
  );

  return (
    <section
      ref={root}
      id="studio"
      data-nav-offset={REVEAL}
      className="relative z-[2]"
      style={{ height: `calc(100svh + ${(REVEAL + turns + HOLD + EXPAND + FADE) * 100}svh)` }}
    >
      <div
        className="js-frame sticky top-0 h-svh bg-black [--inset:1] [--margin:0.5rem] md:[--margin:2rem]"
        style={{ padding: "calc(var(--inset) * var(--margin))" }}
      >
        <div className="chamfer-br relative h-full overflow-hidden bg-graphite [--cut:calc(var(--panel-chamfer)*var(--inset))]">
          <div className="grid h-full grid-rows-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:grid-rows-1">
            <div className="js-stage relative" aria-hidden="true">
              {featuredProducts.map((product, i) => (
                <div
                  key={product.slug}
                  className="js-arc-item absolute left-1/2 top-1/2 w-[78%] will-change-transform md:w-[min(82%,34rem)]"
                  style={arcStyle(i)}
                >
                  <ProjectImage product={product} />
                </div>
              ))}
            </div>

            <div className="js-copy flex flex-col justify-between gap-8 px-6 pb-10 pt-6 md:py-12 md:pl-4 md:pr-12">
              <h2 className="t-lg hidden max-w-[22ch] text-light md:block">{HEADING}</h2>
              <div className="grid">
                {featuredProducts.map((product, i) => (
                  <ProjectCopy key={product.slug} product={product} pos={Math.sign(i - active)} />
                ))}
              </div>
            </div>
          </div>

          <ProcessDim className="js-next-dim z-30 opacity-0" />
          <div className={cx("pointer-events-none absolute inset-0 z-30", PROCESS_FRAME)}>
            <ProcessTitle className="js-next-title opacity-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** `pos` is this project's place relative to the one in focus: 0, or which side it waits on. */
function ProjectCopy({ product, pos }: { product: Product; pos: number }) {
  return (
    <div inert={pos !== 0} className="[grid-area:1/1]">
      <Slot pos={pos}>
        <StatusTag>{product.stage}</StatusTag>
      </Slot>
      <Slot pos={pos} order={1} className="mt-5">
        <h3 className="t-2xl">{product.name}</h3>
      </Slot>
      <Slot pos={pos} order={2} className="mt-4">
        <p className="t-md max-w-[38ch] text-light">{product.tagline ?? product.problem}</p>
      </Slot>
      {product.url && (
        <Slot pos={pos} order={3} className="mt-8">
          <ButtonLink href={product.url} external>
            Visit {product.name}
          </ButtonLink>
        </Slot>
      )}
    </div>
  );
}

/** The image inside a thin outlined frame, both with the bottom-right cut. */
function ProjectImage({ product }: { product: Product }) {
  if (!product.image) return null;
  return (
    <div className="js-frame-outline chamfer-outline p-[var(--frame-gap)] text-white [--cut:2rem] [--frame-gap:0.25rem] md:[--frame-gap:0.625rem]">
      <div className="js-frame-image chamfer-br relative aspect-[4/3] overflow-hidden bg-black [--cut:1.625rem]">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 78vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

function StudioList() {
  return (
    <section id="studio" className="relative z-10 bg-black py-28">
      <div className="shell">
        <h2 className="t-2xl max-w-[16ch] text-balance">{HEADING}</h2>
        <ul className="mt-16 flex flex-col gap-20">
          {featuredProducts.map((product) => (
            <li key={product.slug} className="grid items-center gap-10 md:grid-cols-2">
              <ProjectImage product={product} />
              <ProjectCopy product={product} pos={0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
