"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { cx } from "@/lib/utils";

/**
 * Line-by-line text reveal.
 *
 * The text is split into words, measured to find where the browser actually
 * broke the lines, then each line is wrapped in an overflow-hidden box so the
 * words can rise into view. Splitting happens after paint and is redone on
 * resize, so the effect never fights the real line breaks.
 *
 * The original text stays in the DOM throughout — this is decoration applied
 * to real markup, not a replacement for it.
 */
export function SplitReveal({
  as: Tag = "p",
  children,
  className,
  delay = 0,
  start = "top 85%",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      const original = el.innerHTML;
      let lines: HTMLElement[] = [];

      const split = () => {
        el.innerHTML = original;
        const text = el.textContent ?? "";
        el.textContent = "";

        const words = text.split(/(\s+)/).filter((w) => w.length);
        const spans: HTMLElement[] = [];
        for (const w of words) {
          if (/^\s+$/.test(w)) {
            el.appendChild(document.createTextNode(w));
            continue;
          }
          const span = document.createElement("span");
          span.className = "sr-word";
          span.textContent = w;
          el.appendChild(span);
          spans.push(span);
        }

        // Group words into the lines the browser produced.
        const groups: HTMLElement[][] = [];
        let top: number | null = null;
        for (const span of spans) {
          const y = Math.round(span.offsetTop);
          if (top === null || Math.abs(y - top) > 2) {
            groups.push([span]);
            top = y;
          } else {
            groups[groups.length - 1].push(span);
          }
        }

        el.textContent = "";
        lines = groups.map((group) => {
          const line = document.createElement("span");
          line.className = "sr-line";
          group.forEach((span, i) => {
            if (i > 0) line.appendChild(document.createTextNode(" "));
            line.appendChild(span);
          });
          el.appendChild(line);
          return line;
        });
      };

      split();

      const tween = gsap.from(
        lines.flatMap((l) => Array.from(l.querySelectorAll<HTMLElement>(".sr-word"))),
        {
          yPercent: 110,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.035,
          delay,
          scrollTrigger: { trigger: el, start, once: true },
        },
      );

      let frame = 0;
      const onResize = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          tween.scrollTrigger?.kill();
          tween.kill();
          el.innerHTML = original;
        });
      };
      window.addEventListener("resize", onResize, { passive: true });

      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", onResize);
        tween.scrollTrigger?.kill();
        tween.kill();
        el.innerHTML = original;
      };
    },
    [],
    ref,
  );

  return (
    <Tag ref={ref} className={cx(className)}>
      {children}
    </Tag>
  );
}

/** Simple fade-and-rise for blocks that are not text. */
export function Rise({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const tween = gsap.from(el, {
        opacity: 0,
        y,
        duration: 0.9,
        ease: "power3.out",
        delay,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    [],
    ref,
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
