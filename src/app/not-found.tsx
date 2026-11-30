import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { KarmaMark } from "@/components/brand/KarmaMark";
import { Noise } from "@/components/fx/Noise";
import { navigation, site } from "@/content/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-black py-28">
      <Noise opacity={0.05} />
      <KarmaMark className="pointer-events-none absolute -right-[6%] top-1/2 w-[46vw] -translate-y-1/2 text-white/[0.035] md:w-[32vw]" />

      <div className="shell relative z-10">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="t-display mt-8 max-w-[14ch] text-balance">
          That page does not exist.
        </h1>
        <p className="t-lg mt-8 max-w-xl text-light">
          The link may be out of date, or the page may never have been published. Here
          is everything that is.
        </p>

        <nav aria-label="Site sections" className="mt-12">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="t-xl text-light underline-offset-8 transition-colors duration-300 hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-14 flex flex-wrap gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href={site.cta.primary.href} variant="ghost">
            {site.cta.primary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
