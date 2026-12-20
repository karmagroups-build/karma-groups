"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import ParticleRays from "@/components/fx/ParticleRays";
import { DISSOLVE } from "@/components/fx/PixelTransition";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { ButtonLink } from "@/components/ui/Button";
import { useLenis } from "@/components/chrome/SmoothScroll";
import { snapBetween } from "@/lib/scrollSnap";
import { site } from "@/content/site";

/**
 * Beat 09 — Invitation.
 *
 * A graphite surface waiting underneath the team section, showing through as
 * that one dissolves. The rays from the hero return, so the page closes the
 * way it opened.
 *
 * As the footer scrolls in, the surface draws in from the sides with its
 * bottom-right corner cut, keeping just enough height to leave the footer the
 * rest of the screen. It never leaves the screen entirely. The panel is a clip
 * rather than a resize, so the rays canvas never has to reallocate.
 *
 * Stopping part-way through the dissolve, or part-way into the footer, glides
 * to whichever end is nearer.
 */
export function Invitation() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useGsap(
    () => {
      const node = root.current;
      if (!node || prefersReducedMotion()) return;
      const panel = node.querySelector<HTMLElement>(".js-cta-panel");
      const copy = node.querySelector<HTMLElement>(".js-cta-copy");
      if (!panel || !copy) return;

      const vh = () => window.innerHeight;
      const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const footerHeight = () => document.querySelector("footer")?.offsetHeight ?? 0;
      const compact = window.matchMedia("(max-width: 767.98px)");

      // Read from where the section actually is on screen rather than from
      // trigger positions, which go stale if the footer changes height
      // between refreshes and would let the panel come away from the top.
      const render = () => {
        const box = node.getBoundingClientRect();
        const lift = Math.max(0, vh() - box.bottom);
        const footer = footerHeight();
        const q = footer ? Math.min(1, lift / footer) : 0;
        if (q <= 0) {
          panel.style.clipPath = "";
          copy.style.paddingInline = "";
          return;
        }
        const W = panel.offsetWidth;
        const H = panel.offsetHeight;
        const m = rem() * (compact.matches ? 0.5 : 2) * q;
        const cut = rem() * (compact.matches ? 1.5 : 2.25) * q;
        // Margins only at the sides: the top stays pinned to the top of the
        // screen, but never cuts into the copy.
        const top = Math.min(Math.max(0, -box.top), Math.max(0, copy.offsetTop - rem()));
        panel.style.clipPath = `polygon(${m}px ${top}px, ${W - m}px ${top}px, ${W - m}px ${
          H - cut
        }px, ${W - m - cut}px ${H}px, ${m}px ${H}px)`;
        // The narrow gutter is smaller than the margin; push the copy in with it.
        copy.style.paddingInline = compact.matches ? `calc(var(--gutter) + ${m}px)` : "";
      };

      const shrink = ScrollTrigger.create({
        trigger: node,
        start: "bottom bottom",
        end: "max",
        onUpdate: render,
        onToggle: render,
        onRefresh: render,
      });

      // Keep the trigger in step when the footer grows or shrinks.
      const footer = document.querySelector("footer");
      let measured = false;
      const resized = new ResizeObserver(() => {
        if (measured) ScrollTrigger.refresh();
        measured = true;
      });
      if (footer) resized.observe(footer);

      const unsnap = snapBetween(
        () => [shrink.start - vh() * DISSOLVE, shrink.start, shrink.start + footerHeight()],
        lenis,
      );

      return () => {
        shrink.kill();
        resized.disconnect();
        unsnap();
        panel.style.clipPath = "";
        copy.style.paddingInline = "";
      };
    },
    [],
    root,
  );

  return (
    <section ref={root} id="invitation" className="relative z-10 h-svh text-white">
      <div className="js-cta-panel absolute inset-0 isolate overflow-hidden bg-graphite">
        <div className="absolute inset-0 -z-10">
          <ParticleRays
            color="#c0c0be"
            particleColor="#8d8d8b"
            intensity={0.75}
            spread={1.2}
            length={1.1}
            originX={0.5}
            angle={0}
            rayCount={12}
            particleCount={8000}
            sparkle={0.7}
            rippleStrength={0.55}
            intro
          />
        </div>

        <div className="relative flex h-full flex-col justify-end pb-16 md:pb-20">
          <div className="js-cta-copy shell">
            <SplitReveal as="h2" className="t-display max-w-[14ch] text-balance">
              Tell us what you want to build.
            </SplitReveal>

            <div className="mt-10 flex flex-wrap items-center gap-3 md:mt-12">
              <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
              <ButtonLink href={site.cta.partnership.href} variant="ghost">
                {site.cta.partnership.label}
              </ButtonLink>
            </div>

            {/* For visitors with no mail app: the addresses, ready to copy. */}
            <dl className="t-sm mt-8 grid max-w-xl gap-x-6 gap-y-1 text-light sm:grid-cols-[auto_1fr] sm:items-center md:mt-10">
              <dt>Projects</dt>
              <dd>
                <CopyAddress address={site.contacts.general} />
              </dd>
              <dt className="mt-2 sm:mt-0">Partnerships</dt>
              <dd>
                <CopyAddress address={site.contacts.partnership} />
              </dd>
            </dl>
            {site.replyTime && <p className="t-sm mt-4 text-light">{site.replyTime}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** An email address with a button that copies it, for when mailto goes nowhere. */
function CopyAddress({ address }: { address: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
    } catch {
      // Clipboard can be refused (insecure context, permissions); the
      // address is still on screen to select by hand.
    }
  };

  return (
    <span className="inline-flex flex-wrap items-center gap-x-3">
      <span className="select-all text-white">{address}</span>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors duration-300 hover:text-white"
      >
        {copied ? "Copied" : "Copy"}
        <span className="sr-only"> {address}</span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${address} copied to clipboard` : ""}
      </span>
    </span>
  );
}
