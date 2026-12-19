import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

/**
 * Holds content to the narrower measure and fills the margin either side with
 * hatching — parallel lines running one way, never crossed, so the edge reads
 * as drawn rather than as texture. Below the measure the rails collapse to
 * zero width and nothing is drawn.
 *
 * The geometry is in globals.css under `.rails`; this only supplies the
 * element the rails hang off and the single child they size against.
 */
export function Framed({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("rails", className)}>
      <div>{children}</div>
    </div>
  );
}
