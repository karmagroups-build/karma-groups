"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { hideNav } from "@/lib/navTheme";
import { useLenis } from "@/components/chrome/SmoothScroll";
import { snapBetween } from "@/lib/scrollSnap";
import { Slot } from "@/components/fx/Slot";
import { stages, type Stage } from "@/content/method";
import { cx } from "@/lib/utils";

/*
 * Scroll budget while the section is stuck, in viewport heights: the HANDOVER
 * while the projects section above fades off it, the INTRO that shrinks the
 * title and brings the rest in, one STEP per stage, and a TAIL the partner
 * section slides in over.
 */
export const HANDOVER = 0.5;
const INTRO = 0.6;
const LEAD = HANDOVER + INTRO + 0.1;
const STEP = 0.9;
const TAIL = 1;

/** How far a background drifts inside its slide, as a share of its width. */
const DRIFT = 14;

const TITLE = "The Process";
const TITLE_CLASS = "t-xl w-fit origin-top-left whitespace-nowrap";
/**
 * Padding of the frame the title sits in, shared with the projects overlay.
 * The header is hidden over this section, so the title takes its place.
 */
export const PROCESS_FRAME = "px-6 pb-14 pt-6 md:px-10 md:pb-16 md:pt-8";

/** Share of each step spent resting on a stage before moving to the next. */
const REST = 0.35;

/**
 * Maps the slide's linear progress to stage progress with a rest at every
 * stage, so each background settles and holds before the next one moves in.
 */
function steppedEase(stops: number) {
  const span = stops - 1;
  return (x: number) => {
    if (span <= 0) return x;
    const s = Math.min(Math.max(x, 0), 1) * span;
    const i = Math.min(Math.floor(s), span - 1);
    const t = Math.min(1, Math.max(0, (s - i - REST / 2) / (1 - REST)));
    const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
    return (i + eased) / span;
  };
}

/** How much larger the title starts than its resting size. */
export function bigTitleScale(title: HTMLElement) {
  return Math.max(1, Math.min(4.5, (window.innerWidth * 0.62) / title.offsetWidth));
}

/**
 * The title at its resting place, without the section around it. The
 * projects section draws this over its last image so the title is already
 * there when that section fades away.
 */
export function ProcessTitle({ className }: { className?: string }) {
  return (
    <p aria-hidden="true" className={cx(TITLE_CLASS, className)}>
      {TITLE}
    </p>
  );
}

/** The shading over the footage, shared with the projects hand-over. */
export function ProcessDim({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cx("pointer-events-none absolute inset-0", className)}>
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40" />
    </div>
  );
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * Beat 06 — Method.
 *
 * Full-screen backgrounds on a horizontal track that scroll drives sideways,
 * each drifting more slowly than its slide so the footage reads as a layer
 * behind the frame. Every stage rests in place for part of its step, and if
 * scrolling stops between two stages the page glides to the nearer one. The
 * copy stays put and swaps as each stage arrives; the rule above it fills as
 * you go.
 *
 * The section sits underneath the tail of the projects section, whose last
 * image grows to cover the screen with the title already large over it, then
 * fades to show this one. Scroll settles the title to its resting size and
 * brings in the counter, the rule and the copy. The header stays out of the
 * way while the section holds the screen.
 *
 * Under reduced motion the stages are an ordinary stacked list.
 */
export function Method() {
  const reduced = useReducedMotion();
  return reduced ? <MethodList /> : <MethodTrack />;
}

function MethodTrack() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const count = stages.length;
  const lenis = useLenis();

  useGsap(
    () => {
      const node = root.current;
      if (!node) return;

      const track = node.querySelector<HTMLElement>(".js-track");
      const bar = node.querySelector<HTMLElement>(".js-bar");
      const inner = node.querySelector<HTMLElement>(".js-inner");
      const title = node.querySelector<HTMLElement>(".js-title");
      const ui = node.querySelectorAll<HTMLElement>(".js-ui");
      const media = Array.from(node.querySelectorAll<HTMLElement>(".js-media"));
      const videos = media.map((m) => m.querySelector("video"));
      if (!title) return;
      const vh = () => window.innerHeight;

      // The partner section is pulled up by the tail plus its own first
      // screen, so it is stuck at the top while it slides in from the side.
      node.style.marginBottom = "-200svh";

      let inView = false;
      let big = bigTitleScale(title);
      const state = { p: 0, intro: 0 };

      const render = () => {
        const { p } = state;
        const t = easeOut(state.intro);
        gsap.set(title, { scale: big + (1 - big) * t });
        gsap.set(ui, { opacity: Math.max(0, state.intro * 1.6 - 0.6), y: (1 - t) * 24 });
        gsap.set(track, { xPercent: (-p * 100) / count });
        // Counter to the track, so each background lags its own slide.
        media.forEach((m, i) => gsap.set(m, { xPercent: (p - i) * DRIFT }));
        gsap.set(bar, { scaleX: (p + 1) / count });

        const current = Math.round(p);
        setActive(current);
        videos.forEach((video, i) => {
          if (!video) return;
          const near = inView && Math.abs(i - p) < 1;
          if (near && video.paused) void video.play().catch(() => {});
          if (!near && !video.paused) video.pause();
        });
      };

      render();

      const intro = gsap.to(state, {
        intro: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: node,
          start: () => `top top-=${vh() * HANDOVER}`,
          end: () => `+=${vh() * INTRO}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      const slide = gsap.to(state, {
        p: count - 1,
        ease: steppedEase(count),
        onUpdate: render,
        scrollTrigger: {
          trigger: node,
          start: () => `top top-=${vh() * LEAD}`,
          end: () => `+=${vh() * STEP * (count - 1)}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // When scrolling stops mid-way between stages, glide to the nearest.
      const unsnap = snapBetween(() => {
        const st = slide.scrollTrigger;
        if (!st) return [];
        const span = Math.max(1, count - 1);
        return stages.map((_, i) => st.start + (i / span) * (st.end - st.start));
      }, lenis);

      const presence = gsap.timeline({
        scrollTrigger: {
          trigger: node,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            inView = self.isActive;
            render();
          },
        },
      });

      // Pushed aside as the partner section slides in over it.
      const recede = gsap.to(inner, {
        xPercent: -14,
        scale: 0.94,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: () => `bottom bottom+=${vh() * TAIL}`,
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // From the moment the section reaches the top until the partner
      // section has fully covered it.
      const quiet = ScrollTrigger.create({
        trigger: node,
        start: "top top",
        end: "bottom bottom",
        onToggle: (self) => hideNav("method", self.isActive),
      });

      const onResize = () => {
        big = bigTitleScale(title);
        render();
      };
      window.addEventListener("resize", onResize, { passive: true });

      return () => {
        [intro, slide, recede].forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill();
        });
        presence.scrollTrigger?.kill();
        presence.kill();
        quiet.kill();
        unsnap();
        hideNav("method", false);
        window.removeEventListener("resize", onResize);
        videos.forEach((v) => v?.pause());
        node.style.marginBottom = "";
      };
    },
    [count],
    root,
  );

  return (
    <section
      ref={root}
      id="method"
      data-nav-offset={LEAD}
      className="relative z-[1] bg-black"
      style={{ height: `calc(100svh + ${(LEAD + STEP * (count - 1) + TAIL) * 100}svh)` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="js-inner relative h-full origin-top">
          <div
            className="js-track absolute inset-y-0 left-0 flex will-change-transform"
            style={{ width: `${count * 100}%` }}
            aria-hidden="true"
          >
            {stages.map((stage) => (
              <div key={stage.index} className="relative h-full flex-1 overflow-hidden">
                <div className="js-media absolute inset-y-0 -left-[20%] w-[140%] will-change-transform">
                  <StageMedia stage={stage} />
                </div>
              </div>
            ))}
          </div>

          <ProcessDim />

          <div className={cx("relative flex h-full flex-col justify-between", PROCESS_FRAME)}>
            <div className="flex items-start justify-between">
              <h2 className={cx("js-title", TITLE_CLASS)}>{TITLE}</h2>
              <p className="js-ui t-xl tabular-nums" aria-live="polite">
                <span className="sr-only">Stage {active + 1}</span>
                <span aria-hidden="true" className="inline-grid">
                  {stages.map((stage, i) => (
                    <Slot key={stage.index} pos={Math.sign(i - active)} className="[grid-area:1/1]">
                      {i + 1}
                    </Slot>
                  ))}
                </span>
                <span aria-hidden="true">—</span>
                <span className="sr-only"> of </span>
                {count}
              </p>
            </div>

            <div className="js-ui">
              <div className="relative h-px w-full bg-white/25">
                <span className="js-bar absolute inset-0 block origin-left bg-white" />
              </div>
              <div className="mt-6 grid">
                {stages.map((stage, i) => (
                  <StageCopy key={stage.index} stage={stage} pos={Math.sign(i - active)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StageMedia({ stage }: { stage: Stage }) {
  if (stage.media.video) {
    return (
      <video
        className="h-full w-full object-cover"
        src={stage.media.video}
        poster={stage.media.poster}
        muted
        loop
        playsInline
        preload="metadata"
      />
    );
  }
  return <Image src={stage.media.poster} alt="" fill sizes="140vw" className="object-cover" />;
}

/** Deliverables read as a list of chips, split from the PRD sentence. */
function deliverables(stage: Stage) {
  return stage.deliverable
    .replace(/\.$/, "")
    .split(/,\s*/)
    .map((d) => d.charAt(0).toUpperCase() + d.slice(1));
}

/** `pos` is this stage's place relative to the current one: 0, or which side it waits on. */
function StageCopy({ stage, pos }: { stage: Stage; pos: number }) {
  return (
    <div inert={pos !== 0} className="grid gap-6 [grid-area:1/1] md:grid-cols-2">
      <Slot pos={pos}>
        <h3 className="t-lg uppercase">[ {stage.name} ]</h3>
      </Slot>
      <div>
        <Slot pos={pos} order={1}>
          <p className="t-md max-w-[46ch] text-white/90">{stage.experience}</p>
        </Slot>
        <Slot pos={pos} order={2} className="mt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {deliverables(stage).map((item) => (
              <li key={item} className="t-lg font-light text-white/80">
                {item}
              </li>
            ))}
          </ul>
        </Slot>
      </div>
    </div>
  );
}

function MethodList() {
  return (
    <section id="method" className="relative z-10 bg-black py-28">
      <div className="shell">
        <h2 className="t-2xl">{TITLE}</h2>
        <ol className="mt-16 flex flex-col gap-16">
          {stages.map((stage) => (
            <li key={stage.index} className="border-t border-white/20 pt-6">
              <StageCopy stage={stage} pos={0} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
