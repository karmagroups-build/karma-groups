import type { Metadata } from "next";
import { site } from "@/content/site";

const alt = "KARMA Groups, a technology agency and product studio";

/** Page title, description and share tags, keeping the site-wide preview image. */
export function shareMeta(title: string, description: string, url: string): Metadata {
  const shareTitle = title.includes(site.brand) ? title : `${title} — ${site.brand}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.entity,
      locale: "en",
      title: shareTitle,
      description,
      url,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [{ url: "/twitter-image.png", alt }],
    },
  };
}
