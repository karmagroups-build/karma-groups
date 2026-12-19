/**
 * Where to scroll to show a homepage section in its settled state.
 *
 * Several sections are tucked under their neighbours and only arrive part-way
 * through their own scroll, so landing on the element's top would stop
 * mid-transition. A section declares how far past its top it settles, in
 * viewport heights, with `data-nav-offset`. Sections pinned by GSAP are
 * measured from their pin spacer, which keeps its place while they are pinned.
 */
export function sectionScrollTop(id: string): number | null {
  const el = document.getElementById(id);
  if (!el) return null;
  const parent = el.parentElement;
  const anchor = parent?.classList.contains("pin-spacer") ? parent : el;
  const offset = Number(el.dataset.navOffset ?? 0) || 0;
  return Math.round(anchor.getBoundingClientRect().top + window.scrollY + offset * window.innerHeight);
}
