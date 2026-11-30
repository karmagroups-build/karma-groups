import Link from "next/link";
import { navigation, site } from "@/content/site";
import { Marquee } from "@/components/fx/Marquee";
import { SolarIcon } from "@/components/ui/Icon";
import { KarmaMark } from "@/components/brand/KarmaMark";
import { Rule } from "@/components/ui/Primitives";

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
];

export async function Footer() {
  // Cached at build time: the copyright year is the only moving part, and
  // Cache Components will not prerender an unstable value without this.
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden bg-black pt-24 text-white">
      <Marquee text={site.slogan} className="py-6 text-light/12" speed={34} />

      <div className="shell pb-10 pt-20">
        <div className="grid gap-14 md:grid-cols-[auto_1fr_auto]">
          <Link href="/" aria-label={`${site.brand} — home`} className="-m-2 block w-fit p-2">
            <KarmaMark className="h-9 w-auto text-white" title={site.brand} />
          </Link>

          <nav aria-label="Footer" className="md:justify-self-center">
            <ul className="flex flex-wrap gap-x-10 gap-y-3">
              {navigation.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="t-lg text-light underline-offset-8 transition-colors duration-300 hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 md:items-end">
            <a
              href={`mailto:${site.contacts.general}`}
              className="t-lg inline-flex items-center gap-2 text-light underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
            >
              {site.contacts.general}
            </a>
            <a
              href={site.contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="t-lg inline-flex items-center gap-2 text-light underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
            >
              LinkedIn
              <SolarIcon name="arrow-right-up-linear" size={14} />
            </a>
          </div>
        </div>

        <Rule className="my-10" />

        <div className="flex flex-wrap items-center justify-between gap-5">
          <p className="t-label text-mid">
            © {year} {site.entity}
          </p>
          <ul className="flex gap-8">
            {legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="t-label text-mid transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
