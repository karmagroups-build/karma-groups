"use client";

import type { ReactNode } from "react";
import { SmoothScroll } from "./SmoothScroll";
import { SiteHeader } from "./SiteHeader";
import { Loader } from "@/components/loader/Loader";

/**
 * Client shell. The page content is always in the document; the loader simply
 * sits above it until the entry sequence finishes.
 */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <Loader />
      <SiteHeader />
      {children}
    </SmoothScroll>
  );
}
