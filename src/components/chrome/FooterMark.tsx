"use client";

import { ChromeMark } from "@/components/brand/ChromeMark";
import { useFooterInView } from "./FooterReveal";

/** The chrome mark, mounted only while the footer is uncovered. */
export function FooterMark() {
  const inView = useFooterInView();
  return inView ? <ChromeMark scale={3.1} /> : null;
}
