"use client";

import { gsap } from "./gsap";

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/**
 * Text scramble, written against GSAP's tween clock so it shares the same
 * timeline, easing and reduced-motion handling as everything else.
 * (The reference site uses GSAP's ScrambleTextPlugin; this is the same effect
 * without pulling in a club plugin.)
 */
export function scramble(
  el: HTMLElement,
  {
    text,
    duration = 1.2,
    ease = "sine.in",
    chars,
  }: { text?: string; duration?: number; ease?: string; chars?: string } = {},
): gsap.core.Tween {
  const final = text ?? el.textContent ?? "";
  const pool = (chars ?? final.replace(/\s/g, "") ?? DEFAULT_CHARS) || DEFAULT_CHARS;
  const state = { p: 0 };

  return gsap.to(state, {
    p: 1,
    duration,
    ease,
    onUpdate() {
      const revealed = Math.floor(state.p * final.length);
      let out = "";
      for (let i = 0; i < final.length; i += 1) {
        const ch = final[i];
        if (i < revealed || ch === " ") {
          out += ch;
        } else {
          out += pool[Math.floor(Math.random() * pool.length)] ?? ch;
        }
      }
      el.textContent = out;
    },
    onComplete() {
      el.textContent = final;
    },
  });
}

/** Attach a hover/focus scramble to an element. Returns a cleanup function. */
export function attachScramble(el: HTMLElement, duration = 0.65): () => void {
  const text = el.textContent ?? "";
  let tween: gsap.core.Tween | null = null;

  const run = () => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    if (tween?.isActive()) return;
    tween = scramble(el, { text, duration });
  };

  el.addEventListener("pointerenter", run);
  el.addEventListener("focus", run);
  return () => {
    tween?.kill();
    el.textContent = text;
    el.removeEventListener("pointerenter", run);
    el.removeEventListener("focus", run);
  };
}
