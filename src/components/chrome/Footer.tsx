import Link from "next/link";
import { navigation, site } from "@/content/site";
import { Marquee } from "@/components/fx/Marquee";
import { SolarIcon } from "@/components/ui/Icon";
import { KarmaMark } from "@/components/brand/KarmaMark";
import { Rule } from "@/components/ui/Primitives";
import { pad2 } from "@/lib/utils";

const legal = [
  { label: "Privacy notice", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
];

export async function Footer() {
  // Cached at build time: the copyright year is the only moving part, and
  // Cache Components will not prerender an unstable value without this.
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden bg-black pt-20 text-white">
      <Marquee text={site.slogan} className="py-6 text-light/15" speed={34} />

      <div className="shell pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr_1fr]">
          <div>
            <KarmaMark className="h-7 w-auto text-white" title={site.brand} />
            <p className="t-md mt-6 max-w-sm text-light">{site.promise}</p>
            <p className="t-label mt-8 text-mid">{site.descriptor}</p>
          </div>

          <nav aria-label="Footer">
            <p className="t-label mb-5 text-mid">Sitemap</p>
            <ul>
              {navigation.map((item, i) => (
                <li key={item.id} className="relative overflow-hidden">
                  <Link
                    href={item.href}
                    className="group relative flex items-center gap-4 py-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 z-[1] origin-left scale-x-0 bg-white transition-transform duration-[640ms] [transition-timing-function:var(--ease-power4)] group-hover:scale-x-100"
                    />
                    <span className="t-label-sm relative z-[2] w-8 text-mid transition-colors duration-300 group-hover:text-black">
                      {pad2(i + 1)}
                    </span>
                    <span className="t-lg relative z-[2] transition-colors duration-300 group-hover:text-black">
                      {item.label}
                    </span>
                    <span className="relative z-[2] ml-auto pr-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:text-black">
                      <SolarIcon name="alt-arrow-right-linear" size={18} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-7">
            <div>
              <p className="t-label mb-3 text-mid">Start a project</p>
              <a
                href={`mailto:${site.contacts.general}`}
                className="t-lg inline-flex items-center gap-2 underline-offset-4 hover:underline"
              >
                <SolarIcon name="letter-linear" size={18} />
                {site.contacts.general}
              </a>
            </div>
            <div>
              <p className="t-label mb-3 text-mid">Partnerships</p>
              <a
                href={`mailto:${site.contacts.partnership}`}
                className="t-lg inline-flex items-center gap-2 underline-offset-4 hover:underline"
              >
                <SolarIcon name="letter-linear" size={18} />
                {site.contacts.partnership}
              </a>
            </div>
            <div>
              <p className="t-label mb-3 text-mid">Follow</p>
              <a
                href={site.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="t-lg inline-flex items-center gap-2 underline-offset-4 hover:underline"
              >
                <SolarIcon name="link-linear" size={18} />
                LinkedIn
                <SolarIcon name="arrow-right-up-linear" size={14} />
              </a>
            </div>
          </div>
        </div>

        <Rule className="my-10" />

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="t-label-sm text-mid">
            © {year} {site.entity}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-6">
            {legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="t-label-sm text-mid transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="t-label-sm text-mid">{site.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
