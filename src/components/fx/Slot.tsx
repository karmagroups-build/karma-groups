import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

/**
 * One line of a slot-machine swap. Copies stacked in the same place wrap each
 * of their lines in a Slot: the current copy (`pos` 0) rests in the mask,
 * earlier ones (`pos` < 0) wait above it and later ones below. Changing which
 * copy is current rolls the old line up out of sight as the new one rises
 * into its place, and back down when moving the other way.
 *
 * `order` staggers the lines of one copy so they land one after another.
 */
export function Slot({
  pos,
  order = 0,
  className,
  children,
}: {
  pos: number;
  order?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    // `self-start`: stretched by a taller grid or flex neighbour, the mask
    // would open up room for the waiting lines to show through.
    <span className={cx("block self-start overflow-hidden pb-[0.12em]", className)}>
      <span
        className="block transition-transform duration-700 [transition-timing-function:var(--ease-power4)]"
        style={{
          transform: pos === 0 ? undefined : `translateY(${pos < 0 ? -125 : 125}%)`,
          transitionDelay: `${order * 60}ms`,
        }}
      >
        {children}
      </span>
    </span>
  );
}
