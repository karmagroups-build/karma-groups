import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const ROUTES = ["", "/services", "/products", "/work", "/about", "/privacy", "/accessibility"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${site.url}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
