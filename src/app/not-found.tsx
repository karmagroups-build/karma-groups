import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { MarkLattice } from "@/components/fx/MarkLattice";
import { Noise } from "@/components/fx/Noise";
import { navigation } from "@/content/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-black py-32">
      <Noise opacity={0.05} />
      <MarkLattice className="absolute right-[-16%] top-1/2 h-[130%] w-[72vw] -translate-y-1/2 text-white/50 md:right-[-6%] md:w-[42vw]" />

      <div className="shell relative z-10">
        <h1 className="t-display max-w-[13ch] text-balance">That page does not exist.</h1>

        <nav aria-label="Site sections" className="mt-14">
          <ul className="flex flex-wrap gap-x-10 gap-y-3">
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

        <div className="mt-14">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
