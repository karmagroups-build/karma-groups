import Link from "next/link";
import { footerColumns, site } from "@/content/site";
import { SolarIcon } from "@/components/ui/Icon";
import { Marquee } from "@/components/fx/Marquee";
import { ChromeMark } from "@/components/brand/ChromeMark";

export async function Footer() {
  // Cached at build time: the copyright year is the only moving part, and
  // Cache Components will not prerender an unstable value without this.
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 isolate overflow-hidden bg-black text-white [--peek:clamp(9rem,24vh,16rem)]">
      {/* The chrome mark sits on the glass's top edge: the upper half peeks
          out in the clear, the lower half reads through the frost. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[calc(var(--peek)*2+var(--gutter))]">
        <ChromeMark scale={2.8} yOffset={0.15} />
      </div>

      {/* Wordmark band at the bottom of the page, behind the glass. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
        <Marquee text="KARMA STUDIOS" className="text-white/20" speed={40} />
      </div>

      <div
        className="relative z-[1]"
        style={{ padding: "var(--gutter)", paddingTop: "calc(var(--peek) + var(--gutter))" }}
      >
        <div className="glass-panel px-8 py-12 md:px-12 md:py-16">
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-12 md:grid-cols-4 md:gap-x-12">
              {footerColumns.map((column) => (
                <li key={column.heading}>
                  <p className="text-sm text-light">{column.heading}</p>
                  <ul className="mt-5 flex flex-col gap-3">
                    {column.links.map((item) => {
                      const offsite =
                        item.external ||
                        item.href.startsWith("mailto:") ||
                        item.href.startsWith("http");
                      const className =
                        "t-md text-white/85 transition-colors duration-300 hover:text-white";
                      return (
                        <li key={item.href + item.label}>
                          {offsite ? (
                            <a
                              href={item.href}
                              {...(item.external
                                ? { target: "_blank", rel: "noopener noreferrer" }
                                : {})}
                              className={
                                item.external
                                  ? `inline-flex items-center gap-1.5 ${className}`
                                  : className
                              }
                            >
                              {item.label}
                              {item.external && (
                                <SolarIcon name="arrow-right-up-linear" size={12} />
                              )}
                            </a>
                          ) : (
                            <Link href={item.href} className={className}>
                              {item.label}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>

          <p className="mt-14 text-center text-sm text-light">
            © {year} {site.entity}
          </p>
        </div>
      </div>
    </footer>
  );
}
