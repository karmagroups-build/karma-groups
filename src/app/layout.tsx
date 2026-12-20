import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Shell } from "@/components/chrome/Shell";
import { Footer } from "@/components/chrome/Footer";
import { site } from "@/content/site";

/**
 * Satoshi (Fontshare) carries every type role, self-hosted because the CSP
 * allows fonts from this origin only. Weights stop at 500: the brand caps type
 * at medium, so no heavier face is loaded and synthesis is disabled in CSS.
 */
const satoshi = localFont({
  variable: "--font-satoshi",
  src: [
    { path: "./fonts/Satoshi-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} — ${site.descriptor}`,
    template: `%s — ${site.brand}`,
  },
  description: site.promise,
  applicationName: site.entity,
  keywords: [
    "technology agency",
    "product studio",
    "software engineering",
    "quality assurance",
    "product design",
    "Nigeria",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.entity,
    title: `${site.brand} — ${site.descriptor}`,
    description: site.promise,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} — ${site.descriptor}`,
    description: site.promise,
  },
  robots: { index: true, follow: true },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.entity,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  description: site.promise,
  email: site.contacts.general,
  sameAs: [site.contacts.linkedin],
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${satoshi.variable} antialiased`}>
      {/* Extensions such as ColorZilla write attributes onto <body> before
          React hydrates; this only silences the mismatch on this one tag. */}
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-white focus:px-5 focus:py-3 focus:text-black"
        >
          Skip to content
        </a>
        <Shell>
          <main id="main">{children}</main>
          <Footer />
        </Shell>
      </body>
    </html>
  );
}
