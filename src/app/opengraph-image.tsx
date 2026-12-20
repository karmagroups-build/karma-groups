import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * The shared-link preview for every page: the mark and the promise on black.
 * Uses the built-in font, because ImageResponse cannot read the site's
 * woff2-only Satoshi files.
 */
export const alt = `${site.entity} — ${site.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        <svg width="116" height="88" viewBox="0 0 232 175" fill="#ffffff">
          <path d="M0 0 H100 V175 H0 L37 87.5 Z" />
          <path d="M232 0 H132 V175 H232 L195 87.5 Z" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
            From your idea to a product that works.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#a3a3a1", letterSpacing: "0.08em" }}>
            {`${site.entity.toUpperCase()} · ${site.descriptor.toUpperCase()}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
