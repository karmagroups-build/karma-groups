import { notFound } from "next/navigation";
import { OgCard } from "@/components/og/OgCard";

/**
 * Full-screen render of the share card, used only to capture the committed
 * opengraph-image.png. It is a development tool, so production serves a 404.
 */
export function OgPreview({ wordmark }: { wordmark: string }) {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <div className="fixed inset-0 z-[200] grid place-items-center bg-black">
      <style>{`nextjs-portal { display: none !important; }`}</style>
      <OgCard wordmark={wordmark} />
    </div>
  );
}
