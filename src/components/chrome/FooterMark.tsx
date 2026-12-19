"use client";

import { ChromeMark } from "@/components/brand/ChromeMark";
import { useFooterInView } from "./FooterInView";

/** The chrome mark, mounted only while the footer is on screen. */
export function FooterMark() {
  const inView = useFooterInView();
  return inView ? <ChromeMark scale={3.1} /> : null;
}
