import Link from "next/link";
import { GlassIcon, SolarIcon } from "@/components/ui/Icon";
import { SplitReveal, Rise } from "@/components/fx/SplitReveal";
import { StatusTag } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { featuredProducts } from "@/content/products";

const PRODUCT_ICON = ["AppStack", "Connections", "Roadmap", "Layers"] as const;

/**
 * Beat 04 — Product studio.
 *
 * Four initiatives, each with the stage language the PRD approved. Nothing is
 * described as launched, and the problem each one solves is on /products
 * rather than crowded onto the homepage.
 */
export function Studio() {
  return (
    <section id="studio" className="relative z-10 bg-graphite py-28 md:py-36">
      <div className="shell">
        <SplitReveal as="h2" className="t-2xl max-w-[16ch] text-balance">
          Products shaped by problems worth solving.
        </SplitReveal>

        <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, i) => (
            <Rise key={product.slug} delay={i * 0.05} className="bg-graphite">
              <Link
                href={`/products#${product.slug}`}
                className="group flex h-full flex-col justify-between gap-16 p-8 transition-colors duration-500 hover:bg-black"
              >
                <GlassIcon name={PRODUCT_ICON[i % PRODUCT_ICON.length]} size={52} />

                <div>
                  <StatusTag>{product.stage}</StatusTag>
                  <h3 className="t-xl mt-5 flex items-center gap-2">
                    {product.name}
                    <span className="text-mid opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">
                      <SolarIcon name="alt-arrow-right-linear" size={18} />
                    </span>
                  </h3>
                </div>
              </Link>
            </Rise>
          ))}
        </div>

        <div className="mt-12">
          <ButtonLink href="/products" variant="ghost">
            The full register
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
