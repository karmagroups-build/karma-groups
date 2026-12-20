import Link from "next/link";
import { footerColumns, site, type FooterColumn } from "@/content/site";
import { SolarIcon } from "@/components/ui/Icon";
import { FooterInView } from "./FooterInView";
import { FooterMark } from "./FooterMark";

/**
 * Link columns either side of the chrome mark, with the copyright under the
 * mark. On the homepage the invitation above shrinks into a panel as this
 * scrolls in, so the two share the last screen.
 */
export async function Footer() {
  // Cached at build time: the copyright year is the only moving part, and
  // Cache Components will not prerender an unstable value without this.
  "use cache";
  const year = new Date().getFullYear();
  const half = Math.ceil(footerColumns.length / 2);

  return (
    <FooterInView>
      <footer className="relative bg-black py-10 text-white md:flex md:min-h-[50svh] md:items-center md:py-16">
        <nav
          aria-label="Footer"
          className="shell grid grid-cols-2 gap-y-8 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-x-12 md:gap-y-8"
        >
          <Columns columns={footerColumns.slice(0, half)} />

          <div className="col-span-2 row-start-1 flex flex-col items-center md:col-span-1 md:col-start-2">
            <div className="h-24 w-40 md:h-[clamp(7rem,24svh,16rem)] md:w-[clamp(10rem,26vw,22rem)]">
              <FooterMark />
            </div>
            <p className="mt-4 text-sm text-light">
              © {year} {site.entity}
            </p>
          </div>

          <Columns columns={footerColumns.slice(half)} className="md:justify-items-end" />
        </nav>
      </footer>
    </FooterInView>
  );
}

function Columns({ columns, className }: { columns: FooterColumn[]; className?: string }) {
  return (
    <div className={`col-span-2 grid grid-cols-2 gap-x-10 md:col-span-1 ${className ?? ""}`}>
      {columns.map((column) => (
        <div key={column.heading}>
          <p className="text-sm text-light">{column.heading}</p>
          <ul className="mt-1 flex flex-col md:mt-3.5">
            {column.links.map((item) => {
              const offsite =
                item.external || item.href.startsWith("mailto:") || item.href.startsWith("http");
              // 44px tap targets below md; from md up the padding matches the old
              // 20px line + 12px gap, so the desktop rhythm is unchanged.
              const className =
                "inline-block py-3 text-sm text-white/85 transition-colors duration-300 hover:text-white md:py-1.5";
              return (
                <li key={item.href + item.label}>
                  {offsite ? (
                    <a
                      href={item.href}
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={item.external ? `inline-flex items-center gap-1.5 ${className}` : className}
                    >
                      {item.label}
                      {item.external && <SolarIcon name="arrow-right-up-linear" size={12} />}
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
        </div>
      ))}
    </div>
  );
}
