import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/chrome/Shell";
import { Footer } from "@/components/chrome/Footer";
import { site } from "@/content/site";

/**
 * Sora carries every type role. Weights stop at 500: the brand caps type at
 * medium, so no heavier face is loaded and synthesis is disabled in CSS.
 */
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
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
    url: site.url,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} — ${site.descriptor}`,
    description: site.promise,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sora.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-black"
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
