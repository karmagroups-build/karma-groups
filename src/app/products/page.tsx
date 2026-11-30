import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { GlassIcon, SolarIcon, type GlassIconName } from "@/components/ui/Icon";
import { Rise } from "@/components/fx/SplitReveal";
import { StatusTag } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { publishedProducts, heldProducts } from "@/content/products";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The KARMA product studio register. Every initiative carries its real development stage — a repository is not a launch.",
  alternates: { canonical: "/products" },
};

const ICONS: GlassIconName[] = ["AppStack", "Connections", "Roadmap", "Layers", "Sitemap", "Shapes"];

/** Grouped by stage, so the register reads as status rather than catalogue. */
function groupByStage<T extends { stage: string }>(items: T[]) {
  const order = ["Live", "In development", "Waitlist", "Exploring", "Concept"];
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const list = groups.get(item.stage) ?? [];
    list.push(item);
    groups.set(item.stage, list);
  }
  return order.filter((s) => groups.has(s)).map((s) => [s, groups.get(s)!] as const);
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader title="Our own problems, solved in public." />

      <section className="relative z-10 bg-black pb-28">
        <div className="shell">
          {groupByStage(publishedProducts).map(([stage, items]) => (
            <div key={stage} className="mb-16 last:mb-0">
              <h2 className="t-label mb-8 border-t border-[var(--rule)] pt-6 text-white">
                {stage}
              </h2>

              <div className="grid gap-px bg-white/10 md:grid-cols-2">
                {items.map((product, i) => (
                  <Rise key={product.slug} className="bg-black">
                    <article
                      id={product.slug}
                      className="flex h-full scroll-mt-28 flex-col gap-10 p-8 md:p-10"
                    >
                      <div className="flex items-start justify-between gap-6">
                        <GlassIcon name={ICONS[i % ICONS.length]} size={48} />
                        <StatusTag>{product.stage}</StatusTag>
                      </div>

                      <div className="flex flex-1 flex-col">
                        <h3 className="t-xl">{product.name}</h3>
                        <p className="t-md mt-4 max-w-md text-light">{product.problem}</p>

                        <dl className="mt-auto flex flex-col gap-3 pt-10">
                          <div className="flex gap-4 border-t border-[var(--rule)] pt-4">
                            <dt className="t-label w-24 shrink-0 text-mid">For</dt>
                            <dd className="t-sm text-light">{product.audience}</dd>
                          </div>
                          <div className="flex gap-4 border-t border-[var(--rule)] pt-4">
                            <dt className="t-label w-24 shrink-0 text-mid">Status</dt>
                            <dd className="t-sm text-light">{product.stageNote}</dd>
                          </div>
                        </dl>

                        {product.repoUrl && (
                          <a
                            href={product.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="t-label mt-6 inline-flex items-center gap-2 text-mid hover:text-white"
                          >
                            Source
                            <SolarIcon name="arrow-right-up-linear" size={13} />
                          </a>
                        )}
                      </div>
                    </article>
                  </Rise>
                ))}
              </div>
            </div>
          ))}

          {heldProducts.length > 0 && (
            <p className="t-md mt-6 max-w-2xl border-t border-[var(--rule)] pt-8 text-light">
              {heldProducts.length} further{" "}
              {heldProducts.length === 1 ? "initiative is" : "initiatives are"} in the
              internal register. An initiative appears here once the product owner has
              approved its public stage language.
            </p>
          )}

          <div className="mt-14 flex flex-wrap items-center gap-4">
            <ButtonLink href={site.cta.primary.href}>Build something with us</ButtonLink>
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-graphite py-24">
        <div className="shell">
          <h2 className="t-2xl max-w-[14ch] text-balance">How to read this page.</h2>
          <ul className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">
            {[
              {
                term: "In development",
                def: "Being actively built. Not generally available, and not a commitment to a launch date.",
              },
              {
                term: "Waitlist",
                def: "A validated direction collecting interest. There is no product to use yet.",
              },
              {
                term: "Exploring / Concept",
                def: "Research and product direction. We are still deciding whether to build it.",
              },
            ].map((item) => (
              <li key={item.term} className="bg-graphite p-8">
                <h3 className="t-lg">{item.term}</h3>
                <p className="t-sm mt-4 text-light">{item.def}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
