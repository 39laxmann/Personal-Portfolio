import type { Metadata } from "next";
import { ImageIcon } from "lucide-react";
import { EmptyState } from "@/components/cards";
import { MomentsGallery } from "@/components/moments-gallery";
import { moments } from "@/content/moments";

export const metadata: Metadata = {
  title: "Moments",
  description: "Photos and short notes from events and experiences in Laxman Thapa Magar’s journey.",
};

export default function MomentsPage() {
  return (
    <div className="page-stack moments-page">
      <header className="page-intro">
        <span className="badge">Photo journal</span>
        <h1>Moments</h1>
        <p>A collection of events, experiences, and small moments from my journey.</p>
      </header>

      {moments.length ? <MomentsGallery moments={moments} /> : (
        <EmptyState
          icon={<ImageIcon size={18} aria-hidden="true" />}
          title="Moments are being gathered"
          text="Photos and short notes from events I’ve attended will appear here soon."
        />
      )}
    </div>
  );
}
