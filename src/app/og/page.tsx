import { OgCard } from "@/components/og/OgCard";

export const metadata = {
  title: "OG preview",
  robots: { index: false, follow: false },
};

export default async function OgPreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ mark?: string }>;
}) {
  const mark = (await searchParams).mark;
  return (
    <div className="fixed inset-0 z-[200] grid place-items-center bg-black">
      <style>{`nextjs-portal { display: none !important; }`}</style>
      <OgCard wordmark={mark === "karma" ? "KARMA" : "KARMA GROUPS"} />
    </div>
  );
}
