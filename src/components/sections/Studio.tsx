"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { StatusTag } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { featuredProducts, type Product } from "@/content/products";
import { cx } from "@/lib/utils";

/** Viewport heights of scroll per project in the carousel. */
const STEP = 0.6;
/** Viewport heights the last project holds before the section releases. */
const HOLD = 0.35;

const HEADING = "Products shaped by problems worth solving.";

/**
 * Where a carousel image sits for a given distance `d` from the one in focus
 * (0 = in focus, ±1 = the neighbours above and below). The images ride a
 * wheel whose hub is off to the right, so neighbours swing out along an arc,
 * shrink, fade and blur. Offsets are percentages of the image's own size, so
 * the same numbers hold at every width and are safe to render on the server.
 */
function arc(d: number) {
  const a = Math.min(Math.abs(d), 2.2);
  const theta = (d * 30 * Math.PI) / 180;
  const radius = 1.9; // in image heights
  return {
    xPercent: -50 + (1 - Math.cos(theta)) * radius * 75,
    yPercent: -50 + Math.sin(theta) * radius * 100,
    rotation: -d * 9,
    scale: 1 - 0.16 * a,
    opacity: Math.max(0, 1 - 0.6 * a),
    filter: `blur(${(a * 5).toFixed(2)}px)`,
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

/**
 * Beat 04 — Product studio.
 *
 * The section waits underneath the services section and is uncovered as that
 * one scrolls away. While it is revealed, the panel draws in from full bleed
 * to a margined card with its bottom-right corner cut. It then holds, and
 * scroll turns a wheel of product images on the right: one in focus, its
 * neighbours swung out above and below, faded and blurred. The left column
 * follows the image in focus.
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

  useGsap(
    () => {
      const node = root.current;
      if (!node) return;

      const frame = node.querySelector<HTMLElement>(".js-frame");
      const items = Array.from(node.querySelectorAll<HTMLElement>(".js-arc-item"));
      const vh = () => window.innerHeight;

      // Tuck under the section above so this one is uncovered, not scrolled in.
      node.style.marginTop = "-100svh";

      const settle = gsap.fromTo(
        frame,
        { "--inset": 0 },
        {
          "--inset": 1,
          ease: "none",
          scrollTrigger: {
            trigger: node,
            start: "top top",
            end: () => `+=${vh()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.set(items, { clearProps: "transform" });
      const place = (p: number) => {
        items.forEach((item, i) => {
          const d = i - p;
          gsap.set(item, { ...arc(d), visibility: Math.abs(d) > 2.2 ? "hidden" : "visible" });
        });
        setActive(Math.round(p));
      };
      place(0);

      const wheel = { p: 0 };
      const turn = gsap.to(wheel, {
        p: count - 1,
        ease: "none",
        onUpdate: () => place(wheel.p),
        scrollTrigger: {
          trigger: node,
          start: () => `top top-=${vh()}`,
          end: () => `+=${vh() * STEP * (count - 1)}`,
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        settle.scrollTrigger?.kill();
        settle.kill();
        turn.scrollTrigger?.kill();
        turn.kill();
        node.style.marginTop = "";
      };
    },
    [count],
    root,
  );

  return (
    <section
      ref={root}
      id="studio"
      className="relative z-0 bg-black"
      style={{ height: `calc(200svh + ${(STEP * (count - 1) + HOLD) * 100}svh)` }}
    >
      <div
        className="js-frame sticky top-0 h-svh [--inset:1]"
        style={{
          padding:
            "calc(var(--inset) * 5rem) calc(var(--inset) * var(--gutter)) calc(var(--inset) * var(--gutter))",
        }}
      >
        <div className="chamfer-br relative h-full overflow-hidden bg-graphite [--cut:calc(var(--panel-chamfer)*var(--inset))]">
          <div className="grid h-full grid-rows-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-1">
            <div className="flex flex-col justify-between gap-8 px-6 pb-10 pt-6 md:px-12 md:py-12">
              <h2 className="t-lg hidden max-w-[22ch] text-light md:block">{HEADING}</h2>

              <div className="grid">
                {featuredProducts.map((product, i) => (
                  <ProjectCopy key={product.slug} product={product} active={i === active} />
                ))}
              </div>

              <Link
                href="/products"
                className="t-sm hidden self-start text-mid underline-offset-4 transition-colors duration-300 hover:text-white hover:underline md:block"
              >
                The full register
              </Link>
            </div>

            <div className="relative order-first md:order-none" aria-hidden="true">
              {featuredProducts.map((product, i) => (
                <div
                  key={product.slug}
                  className="js-arc-item absolute left-1/2 top-1/2 w-[min(82%,34rem)] will-change-transform"
                  style={arcStyle(i)}
                >
                  <ProjectImage product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCopy({ product, active }: { product: Product; active: boolean }) {
  return (
    <div
      inert={!active}
      className={cx(
        "[grid-area:1/1] transition-[opacity,transform,filter] duration-700 [transition-timing-function:var(--ease-power4)]",
        active ? "translate-y-0 opacity-100 blur-0 delay-150" : "translate-y-6 opacity-0 blur-sm",
      )}
    >
      <StatusTag>{product.stage}</StatusTag>
      <h3 className="t-2xl mt-5">{product.name}</h3>
      <p className="t-md mt-4 max-w-[38ch] text-light">{product.tagline ?? product.problem}</p>
      {product.url && (
        <ButtonLink href={product.url} external className="mt-8">
          Visit {product.name}
        </ButtonLink>
      )}
    </div>
  );
}

/** The image inside a thin outlined frame, both with the bottom-right cut. */
function ProjectImage({ product }: { product: Product }) {
  if (!product.image) return null;
  return (
    <div className="chamfer-outline p-2.5 text-white [--cut:2rem]">
      <div className="chamfer-br relative aspect-[4/3] overflow-hidden bg-black [--cut:1.625rem]">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 768px) 40vw, 82vw"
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
              <ProjectCopy product={product} active />
              <ProjectImage product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
