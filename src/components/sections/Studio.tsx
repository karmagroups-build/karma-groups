import Link from "next/link";
import { GlassIcon, SolarIcon } from "@/components/ui/Icon";
import { SplitReveal, Rise } from "@/components/fx/SplitReveal";
import { Eyebrow, StatusTag } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { featuredProducts, products } from "@/content/products";
import { beats } from "@/content/home";

const PRODUCT_ICON = ["AppStack", "Connections", "Roadmap", "Layers"] as const;

/**
 * Beat 04 — Product studio.
 *
 * Four curated previews, each carrying the stage language approved in the PRD.
 * Nothing here is described as launched, and the full register lives on
 * /products rather than being flattened into the homepage.
 */
export function Studio() {
  const held = products.length - featuredProducts.length;

  return (
    <section id="studio" className="relative z-10 bg-graphite py-28 md:py-36">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow className="text-light/70">{beats.studio.eyebrow}</Eyebrow>
            <SplitReveal as="h2" className="t-2xl mt-8 max-w-[17ch] text-balance">
              {beats.studio.headline}
            </SplitReveal>
          </div>
          <p className="t-md max-w-md text-light">{beats.studio.supporting}</p>
        </div>

        <div className="mt-16 grid gap-px bg-white/10 md:grid-cols-2">
          {featuredProducts.map((product, i) => (
            <Rise key={product.slug} delay={i * 0.05} className="bg-graphite">
              <Link
                href={`/products#${product.slug}`}
                className="group flex h-full flex-col justify-between gap-10 p-8 transition-colors duration-500 hover:bg-black md:p-10"
              >
                <div className="flex items-start justify-between gap-6">
                  <GlassIcon name={PRODUCT_ICON[i % PRODUCT_ICON.length]} size={40} />
                  <StatusTag>{product.stage}</StatusTag>
                </div>

                <div>
                  <h3 className="t-xl">{product.name}</h3>
                  <p className="t-md mt-3 max-w-md text-light">{product.problem}</p>
                  <p className="t-label mt-6 flex items-center gap-2 text-mid transition-colors duration-300 group-hover:text-white">
                    {product.stageNote}
                    <SolarIcon name="alt-arrow-right-linear" size={14} />
                  </p>
                </div>
              </Link>
            </Rise>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <p className="t-label max-w-xl text-mid">
            A repository is not a launch. Every stage label above is the approved
            public wording, and {held} further {held === 1 ? "initiative is" : "initiatives are"}{" "}
            held back until the owner signs off.
          </p>
          <ButtonLink href="/products" variant="ghost">
            See the full register
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
