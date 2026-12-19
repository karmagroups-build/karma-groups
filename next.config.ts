import type { NextConfig } from "next";

/**
 * Security headers.
 *
 * The site is fully static and has no user-generated content, so the policy can
 * be tight: nothing loads from a third party, the page cannot be framed, and
 * forms can only post back to this origin.
 *
 * `script-src` keeps 'unsafe-inline' because Next's hydration bootstrap and
 * flight payload are inline. Moving to a nonce means rendering every page per
 * request, which would trade real caching for a marginal gain on a site that
 * loads no third-party script at all. If that trade becomes worth it, add a
 * nonce in middleware and drop 'unsafe-inline' here.
 */
const isDev = process.env.NODE_ENV === "development";

const CSP = [
  "default-src 'self'",
  // React's development build needs eval() for its debugging features. It is
  // never allowed in a production response.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: http://localhost:*" : ""}`,
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "manifest-src 'self'",
  // Would break http://localhost during development.
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      { source: "/contact", destination: "/", permanent: true },
      { source: "/products", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/services", destination: "/#capability", permanent: true },
    ];
  },
};

export default nextConfig;
