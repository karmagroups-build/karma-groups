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
import { shareMeta } from "@/lib/shareMeta";

export const metadata: Metadata = {
  ...shareMeta(site.seo.title, site.seo.description, "/"),
  title: { absolute: site.seo.title },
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
