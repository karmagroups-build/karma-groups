"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import { sectionScrollTop } from "@/lib/sectionScroll";
import { useLenis } from "./SmoothScroll";
import { KarmaMark } from "@/components/brand/KarmaMark";
import { SolarIcon } from "@/components/ui/Icon";
import { navigation, site } from "@/content/site";
import { cx, pad2 } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const navbar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const openTl = useRef<gsap.core.Timeline | null>(null);
  const logoTl = useRef<gsap.core.Timeline | null>(null);
  const logoIdle = useRef(true);
  /** A homepage section picked from the menu, scrolled to once it closes. */
  const pendingSection = useRef<string | null>(null);
  const pathname = usePathname();
  const lenisRef = useLenis();

  const toggle = useCallback(() => setOpen((v) => !v), []);

  /* Close on route change, adjusted during render rather than in an effect so
     the menu is never briefly open on the new page. */
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  /* Glide to a homepage section, at the point where it has settled. */
  const scrollToSection = useCallback(
    (id: string, immediate = false) => {
      const y = sectionScrollTop(id);
      if (y === null) return false;
      const lenis = lenisRef.current;
      if (lenis) lenis.scrollTo(y, { duration: 1.6, immediate });
      else window.scrollTo({ top: y, behavior: immediate || prefersReducedMotion() ? "auto" : "smooth" });
      return true;
    },
    [lenisRef],
  );

  /* Arriving on the homepage from another page with a section in the hash:
     the browser jumps to the element's raw top, which for the tucked-under
     sections is mid-transition. Once the scroll animations have laid out,
     move to where the section settles and drop the hash. */
  useEffect(() => {
    if (pathname !== "/" || !window.location.hash) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (scrollToSection(id, true)) window.history.replaceState(null, "", "/");
    }, 300);
    return () => window.clearTimeout(timer);
  }, [pathname, scrollToSection]);

  /* Escape closes the menu. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  /* ---- Build the open/close timeline and the logo hover loop once. ---- */
  useGsap(
    () => {
      const menuNode = menu.current;
      const navNode = navbar.current;
      if (!menuNode || !navNode) return;

      const panel = menuNode.querySelector<HTMLElement>(".js-menu-panel");
      const links = menuNode.querySelectorAll<HTMLElement>(".js-menu-link");
      const infos = menuNode.querySelectorAll<HTMLElement>(".js-menu-info");
      const logo = navNode.querySelector<SVGSVGElement>(".js-logo svg");
      const ks = navNode.querySelectorAll<SVGPathElement>(".js-logo .js-k-left, .js-logo .js-k-right");
      const closer = menuNode.querySelector<HTMLElement>(".js-menu-close");
      if (!panel || !closer) return;

      // The panel's close button sits exactly over the header's menu box, so
      // clipping the panel down to that button makes it the box itself.
      const boxClip = () => {
        const p = panel.getBoundingClientRect();
        const c = closer.getBoundingClientRect();
        return `inset(${c.top - p.top}px ${p.right - c.right}px ${p.bottom - c.bottom}px ${
          c.left - p.left
        }px round 2px)`;
      };

      gsap.set(ks, { transformOrigin: "50% 50%" });

      logoTl.current = gsap
        .timeline({ paused: true, repeat: -1 })
        .to(ks, { scale: 0, stagger: { amount: 0.06 }, duration: 0.45, ease: "power2.inOut" }, 0)
        .to(ks, { scale: 1, stagger: { amount: 0.06 }, duration: 0.45, ease: "power2.inOut" }, 0.45)
        .to(logo, { rotation: 180, duration: 0.9, ease: "power2.inOut" }, 0)
        .addLabel("rotated", 0.9);

      openTl.current = gsap
        .timeline({ paused: true })
        .fromTo(
          menuNode,
          { pointerEvents: "none", autoAlpha: 0 },
          { pointerEvents: "auto", autoAlpha: 1, duration: 0.05 },
        )
        .fromTo(
          panel,
          { clipPath: boxClip },
          { clipPath: "inset(0px 0px 0px 0px round 5px)", duration: 0.8, ease: "power4.inOut" },
        )
        .fromTo(
          infos,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.8,
            ease: "power4.out",
            stagger: { amount: 0.06, from: "end" },
          },
          "-=0.55",
        )
        .fromTo(
          links,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.8,
            ease: "power4.out",
            stagger: { amount: 0.06, from: "end" },
          },
          "-=0.75",
        );

      return () => {
        openTl.current?.kill();
        logoTl.current?.kill();
      };
    },
    [],
    menu,
  );

  /* ---- Play / reverse on state, and lock the scroll while open. ---- */
  useEffect(() => {
    const tl = openTl.current;
    if (!tl) return;
    if (open) {
      // Line the panel's close button up with the header's menu box, which
      // moves with the gutter, then re-read the box for the clip it opens from.
      const menuNode = menu.current;
      const box = navbar.current?.querySelector<HTMLElement>(".js-menu-box");
      const closer = menuNode?.querySelector<HTMLElement>(".js-menu-close");
      if (menuNode && box && closer) {
        const b = box.getBoundingClientRect();
        const c = closer.getBoundingClientRect();
        const style = getComputedStyle(menuNode);
        menuNode.style.top = `${parseFloat(style.top) + b.top - c.top}px`;
        menuNode.style.right = `${parseFloat(style.right) - (b.right - c.right)}px`;
      }
      tl.invalidate().play();
      document.body.classList.add("is-menu-open");
      lenisRef.current?.stop();
    } else {
      tl.reverse();
      document.body.classList.remove("is-menu-open");
      lenisRef.current?.start();
      // Only once Lenis is running again: starting it resets any scroll
      // begun while it was stopped.
      const id = pendingSection.current;
      pendingSection.current = null;
      if (id) scrollToSection(id);
    }
  }, [open, lenisRef, scrollToSection]);

  /* ---- Hide on scroll down, reveal on scroll up. ---- */
  useEffect(() => {
    const node = navbar.current;
    if (!node || prefersReducedMotion()) return;
    let last = window.scrollY;
    let hidden = false;

    const tick = () => {
      const y = window.scrollY;
      const dir = y > last ? 1 : y < last ? -1 : 0;
      last = y;
      if (open) return;
      if (y < 80 && hidden) {
        hidden = false;
        gsap.to(node, { yPercent: 0, duration: 0.4, ease: "power3.out" });
        return;
      }
      if (dir === 1 && y >= 80 && !hidden) {
        hidden = true;
        gsap.to(node, { yPercent: -140, duration: 0.4, ease: "power3.in" });
      } else if (dir === -1 && hidden) {
        hidden = false;
        gsap.to(node, { yPercent: 0, duration: 0.4, ease: "power3.out" });
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [open]);

  const onLogoEnter = () => {
    if (prefersReducedMotion()) return;
    if (logoTl.current && logoIdle.current) {
      logoIdle.current = false;
      logoTl.current.play();
    }
  };

  const onLogoLeave = () => {
    const tl = logoTl.current;
    if (!tl || logoIdle.current) return;
    tl.pause();
    tl.tweenTo("rotated", {
      duration: 0.7,
      ease: "none",
      onComplete: () => {
        tl.progress(0).pause();
        logoIdle.current = true;
      },
    });
  };

  return (
    <>
      <header
        ref={navbar}
        className={cx(
          // `js-navbar` is the hook for the light-surface rule in globals.css.
          "js-navbar fixed inset-x-0 top-0 text-white",
          // The open menu is a white panel directly under the header, so the
          // controls have to become ink or they vanish into it. The header
          // also sits above the menu, so it lets taps through to the panel's
          // close button.
          open && "is-inverted pointer-events-none",
        )}
        style={{ zIndex: "var(--z-nav)" }}
      >
        <div className="shell flex items-center justify-between py-5 md:py-6">
          <Link
            href="/"
            className={cx("js-logo -m-2 block p-2", open && "pointer-events-auto")}
            aria-label={`${site.brand} — home`}
            onMouseEnter={onLogoEnter}
            onMouseLeave={onLogoLeave}
          >
            <KarmaMark className="h-6 w-auto md:h-7" title={`${site.brand} home`} />
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href={site.cta.primary.href}
              className={cx(
                "js-navbar-cta btn btn--outline t-label inline-flex min-h-11 items-center px-3.5 transition-all duration-300 md:min-h-0 md:px-4 md:py-2.5",
                open && "pointer-events-none hidden opacity-0",
              )}
            >
              {site.cta.primary.label}
            </Link>

            <button
              type="button"
              onClick={(e) => {
                toggle();
                e.currentTarget.blur();
              }}
              aria-expanded={open}
              aria-controls="navmenu"
              className={cx(
                "group flex items-center transition-opacity duration-200",
                open && "pointer-events-none opacity-0",
              )}
            >
              <span className="js-menu-box relative grid size-10 place-items-center rounded-sm border border-current/35 transition-colors duration-300 group-hover:border-current">
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <span aria-hidden="true" className="relative block h-3 w-4">
                  <span
                    className={cx(
                      "absolute left-0 block h-px w-full bg-current transition-all duration-300",
                      open ? "top-1/2 rotate-45" : "top-0",
                    )}
                  />
                  <span
                    className={cx(
                      "absolute left-0 top-1/2 block h-px bg-current transition-all duration-300",
                      open ? "w-0 opacity-0" : "w-2/3 opacity-100",
                    )}
                  />
                  <span
                    className={cx(
                      "absolute left-0 block h-px w-full bg-current transition-all duration-300",
                      open ? "top-1/2 -rotate-45" : "top-full",
                    )}
                  />
                </span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Scrim: click anywhere outside to close. */}
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        className={cx(
          "fixed inset-0 bg-black/55 backdrop-blur-[7px] transition-opacity duration-300",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        style={{ zIndex: "calc(var(--z-menu) - 1)" }}
      >
        <span className="sr-only">Close menu</span>
      </button>

      <div
        ref={menu}
        id="navmenu"
        className="invisible fixed right-4 top-4 w-[min(88vw,30rem)] opacity-0 sm:right-6 sm:top-6 md:right-8 md:top-8"
        style={{ zIndex: "var(--z-menu)" }}
        inert={!open}
      >
        <nav
          aria-label="Main menu"
          className="js-menu-panel relative rounded-[5px] border border-dashed border-mid/60 bg-white p-7 text-black md:p-9"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="js-menu-close absolute right-2 top-2 grid size-10 place-items-center rounded-sm border border-black/20 transition-colors duration-300 hover:border-black md:right-4 md:top-4"
          >
            <span className="sr-only">Close menu</span>
            <span aria-hidden="true" className="relative block size-4">
              <span className="absolute left-0 top-1/2 block h-px w-full rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 block h-px w-full -rotate-45 bg-current" />
            </span>
          </button>

          <ul className="mb-10 mt-20 md:mt-24">
            {navigation.map((item, i) => (
              <li key={item.id} className="relative mb-2 overflow-hidden last:mb-0">
                <Link
                  href={item.href}
                  onClick={(e) => {
                    if (pathname === "/" && document.getElementById(item.id)) {
                      e.preventDefault();
                      pendingSection.current = item.id;
                    }
                    setOpen(false);
                  }}
                  className="js-menu-link group relative flex w-full items-center py-2 pl-3 pr-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 z-[1] origin-left scale-x-0 bg-black transition-transform duration-[640ms] [transition-timing-function:var(--ease-power4)] group-hover:scale-x-100"
                  />
                  <span className="t-label relative z-[2] w-12 opacity-50 transition-[color,opacity] duration-300 group-hover:text-white group-hover:opacity-100">
                    {pad2(i + 1)}
                  </span>
                  <span className="t-xl relative z-[2] opacity-70 transition-[color,opacity] duration-300 group-hover:text-white group-hover:opacity-100">
                    {item.label}
                  </span>
                  <span className="pointer-events-none absolute right-3 top-1/2 z-[2] -translate-y-1/2 overflow-hidden">
                    <span className="block translate-x-[130%] text-white transition-transform duration-[340ms] [transition-timing-function:var(--ease-power4)] group-hover:translate-x-0">
                      <SolarIcon name="alt-arrow-right-linear" size={22} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-3 border-t border-black/15 pt-7">
            <MenuInfo
              label={`Project enquiries — ${site.contacts.general}`}
              href={`mailto:${site.contacts.general}`}
            >
              <SolarIcon name="letter-linear" size={20} />
            </MenuInfo>
            <MenuInfo
              label={`Partnerships — ${site.contacts.partnership}`}
              href={`mailto:${site.contacts.partnership}`}
            >
              <SolarIcon name="case-minimalistic-linear" size={20} />
            </MenuInfo>
            <MenuInfo label="KARMA on LinkedIn" href={site.contacts.linkedin} external>
              <LinkedInGlyph />
            </MenuInfo>
          </ul>
        </nav>
      </div>
    </>
  );
}

function MenuInfo({
  label,
  href,
  external,
  children,
}: {
  /** The accessible name: the icon alone would not say where this goes. */
  label: string;
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="relative overflow-hidden">
      <a
        href={href}
        title={label}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="js-menu-info grid size-11 place-items-center rounded-sm border border-black/15 text-black/60 transition-colors duration-300 hover:border-black hover:text-black"
      >
        <span className="sr-only">{label}</span>
        {children}
      </a>
    </li>
  );
}

/** Brand glyph: Solar is not a brand set, so LinkedIn is drawn here. */
function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.12 8.44h3.72V20H3.12V8.44Zm5.96 0h3.56v1.58h.05c.5-.9 1.7-1.85 3.5-1.85 3.74 0 4.43 2.3 4.43 5.3V20h-3.71v-5.76c0-1.37-.03-3.14-2-3.14-2 0-2.3 1.5-2.3 3.04V20H9.08V8.44Z" />
    </svg>
  );
}
