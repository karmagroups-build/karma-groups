import { cx } from "@/lib/utils";

/**
 * The KARMA logomark: two solid K silhouettes mirrored across a centre gap.
 * Each glyph is a 100 x 175 box whose outer edge carries the K's arms as a
 * notch cut 37% deep to a vertex at half height. Geometry measured from the
 * supplied master artwork.
 */
export const GLYPH_W = 100;
export const GLYPH_H = 175;
export const GAP = 32;
export const MARK_W = GLYPH_W * 2 + GAP; // 232
export const MARK_H = GLYPH_H;

export const LEFT_K = `M0 0 H${GLYPH_W} V${GLYPH_H} H0 L37 ${GLYPH_H / 2} Z`;
export const RIGHT_K = `M${MARK_W} 0 H${GLYPH_W + GAP} V${GLYPH_H} H${MARK_W} L${
  MARK_W - 37
} ${GLYPH_H / 2} Z`;

type Props = {
  className?: string;
  title?: string;
};

export function KarmaMark({ className, title }: Props) {
  return (
    <svg
      viewBox={`0 0 ${MARK_W} ${MARK_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cx("block", className)}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g fill="currentColor">
        <path d={LEFT_K} className="js-k-left" />
        <path d={RIGHT_K} className="js-k-right" />
      </g>
    </svg>
  );
}

/**
 * Loader variant: the outline is drawn, and a fill rect rises inside a mask
 * shaped like the two Ks, so the mark fills up from the baseline.
 */
export function KarmaMarkFill({
  className,
  maskId = "karma-fill-mask",
}: {
  className?: string;
  maskId?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${MARK_W} ${MARK_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cx("block", className)}
      aria-hidden="true"
    >
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width={MARK_W}
        height={MARK_H}
        style={{ maskType: "alpha" }}
      >
        <g fill="#ffffff">
          <path d={LEFT_K} />
          <path d={RIGHT_K} />
        </g>
      </mask>

      {/* Outline is always visible: the shape reads before it is filled. */}
      <g
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        strokeLinejoin="miter"
        opacity="0.55"
      >
        <path d={LEFT_K} className="js-k-left" />
        <path d={RIGHT_K} className="js-k-right" />
      </g>

      <g mask={`url(#${maskId})`}>
        <rect
          x="0"
          y="0"
          width={MARK_W}
          height={MARK_H}
          fill="currentColor"
          className="js-k-fill"
        />
      </g>
    </svg>
  );
}
