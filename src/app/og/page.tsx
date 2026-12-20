import { OgPreview } from "@/components/og/OgPreview";

export const metadata = {
  title: "OG preview",
  robots: { index: false, follow: false },
};

export default function OgPreviewPage() {
  return <OgPreview wordmark="KARMA GROUPS" />;
}
