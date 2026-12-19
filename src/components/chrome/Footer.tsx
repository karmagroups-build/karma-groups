import Link from "next/link";
import { footerColumns, site, type FooterColumn } from "@/content/site";
import { SolarIcon } from "@/components/ui/Icon";
import { FooterReveal } from "./FooterReveal";
import { FooterMark } from "./FooterMark";

/**
 * Link columns either side of the chrome mark, the copyright under the mark,
 * and the wordmark across the bottom, cut off by the edge of the screen with
 * a light catching its lower right. The page lifts off it as you reach the end.
 */
export async function Footer() {
  // Cached at build time: the copyright year is the only moving part, and
  // Cache Components will not prerender an unstable value without this.
  "use cache";
  const year = new Date().getFullYear();
  const half = Math.ceil(footerColumns.length / 2);

  return (
    <FooterReveal>
      <footer className="relative isolate flex h-full flex-col overflow-hidden bg-black text-white">
        <div className="shell relative z-[1] flex flex-1 flex-col justify-center pt-16 md:pt-24">
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-y-8 md:grid-cols-[1fr_auto_1fr] md:items-start md:gap-x-12"
          >
            <Columns columns={footerColumns.slice(0, half)} />

            <div className="col-span-2 row-start-1 flex flex-col items-center md:col-span-1 md:col-start-2">
              <div className="h-[clamp(7rem,20svh,15rem)] w-[clamp(10rem,24vw,20rem)]">
                <FooterMark />
              </div>
              <p className="mt-3 text-sm text-light">
                © {year} {site.entity}
              </p>
            </div>

            <Columns columns={footerColumns.slice(half)} className="md:justify-items-end" />
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none relative -mb-[0.2em] select-none whitespace-nowrap text-center text-[clamp(6rem,27vw,30rem)] font-medium leading-[0.8] tracking-[-0.05em] text-transparent"
          style={{
            backgroundImage:
              "radial-gradient(55% 90% at 74% 100%, #f2f2f0 0%, #a3a3a1 30%, #5c5c5a 62%, #4b4b49 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          KARMA
        </p>
      </footer>
    </FooterReveal>
  );
}

function Columns({ columns, className }: { columns: FooterColumn[]; className?: string }) {
  return (
    <div className={`col-span-2 grid grid-cols-2 gap-x-10 md:col-span-1 ${className ?? ""}`}>
      {columns.map((column) => (
        <div key={column.heading}>
          <p className="text-sm text-light">{column.heading}</p>
          <ul className="mt-5 flex flex-col gap-3">
            {column.links.map((item) => {
              const offsite =
                item.external || item.href.startsWith("mailto:") || item.href.startsWith("http");
              const className = "text-sm text-white/85 transition-colors duration-300 hover:text-white";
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
