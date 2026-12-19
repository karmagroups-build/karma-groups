"use client";

import { useEffect, type RefObject } from "react";

/**
 * Which surface the navbar is currently sitting on.
 *
 * A section declares this as it passes under the header, and the header styles
 * itself from the attribute. It is a single global value because there is only
 * ever one header — and because a pinned section can change surface without
 * moving, which a scroll-position lookup cannot see.
 */
export type NavTheme = "light" | "dark";

export function setNavTheme(theme: NavTheme): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.navTheme = theme;
}

const hiders = new Set<string>();

/**
 * Fades the header out while any immersive section holds the screen. Each
 * caller registers under its own key, so neighbouring sections whose ranges
 * overlap at a hand-over never flash the header back between them.
 */
export function hideNav(key: string, hidden: boolean): void {
  if (typeof document === "undefined") return;
  if (hidden) hiders.add(key);
  else hiders.delete(key);
  document.documentElement.toggleAttribute("data-nav-hidden", hiders.size > 0);
}

/**
 * Declares a section's surface while it is under the header, without GSAP.
 * Used where there is no scroll animation to hang the decision on — a plain
 * stacked section still has to tell the header what colour to be.
 */
export function useNavThemeWhileUnderHeader(
  ref: RefObject<HTMLElement | null>,
  theme: NavTheme,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    // A band the height of the header at the top of the viewport: the section
    // counts as "under the header" only while it overlaps that band.
    const observer = new IntersectionObserver(
      ([entry]) => setNavTheme(entry.isIntersecting ? theme : "dark"),
      { rootMargin: `0px 0px -${Math.max(0, window.innerHeight - 72)}px 0px` },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      setNavTheme("dark");
    };
  }, [ref, theme]);
}
