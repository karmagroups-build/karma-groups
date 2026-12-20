import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Belief } from "@/components/sections/Belief";
import { Capability } from "@/components/sections/Capability";
import { Studio } from "@/components/sections/Studio";
import { Method } from "@/components/sections/Method";
import { Partners } from "@/components/sections/Partners";
import { People } from "@/components/sections/People";
import { Invitation } from "@/components/sections/Invitation";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: site.seo.title },
  description: site.seo.description,
  alternates: { canonical: "/" },
  // Page-level openGraph replaces the layout's object rather than merging
  // into it, so the shared fields are repeated here.
  openGraph: {
    type: "website",
    siteName: site.entity,
    locale: "en",
    title: site.seo.title,
    description: site.seo.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
};

/** PRD 05 — the narrative beats, in order. Proof is held back from the homepage. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Belief />
      <Capability />
      <Studio />
      <Method />
      <Partners />
      <People />
      <Invitation />
    </>
  );
}
