"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SmoothScroll } from "./SmoothScroll";
import { SiteHeader } from "./SiteHeader";
import { NavSpy } from "./NavSpy";
import { Loader } from "@/components/loader/Loader";

/**
 * Client shell. The page content is always in the document; the loader simply
 * sits above it until the entry sequence finishes.
 */
export function Shell({ children }: { children: ReactNode }) {
  const [entered, setEntered] = useState(false);
  const pathname = usePathname();

  return (
    <SmoothScroll>
      <Loader onDone={() => setEntered(true)} />
      <SiteHeader />
      {pathname === "/" && entered && <NavSpy />}
      {children}
    </SmoothScroll>
  );
}
