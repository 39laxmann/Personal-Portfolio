import type { Metadata } from "next";
import { CalendarDays, ImageIcon, MapPin } from "lucide-react";
import { EmptyState } from "@/components/cards";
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

      {moments.length ? (
        <div className="moments-list">
          {moments.map((moment) => (
            <article className="moment-card" key={`${moment.title}-${moment.date ?? "undated"}`}>
              <div className={`moment-gallery moment-gallery-${Math.min(moment.images.length, 3)}`}>
                {moment.images.map((image) => (
                  <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
                ))}
              </div>
              <div className="moment-copy">
                <div className="moment-meta">
                  {moment.date ? <span><CalendarDays size={13} aria-hidden="true" />{moment.date}</span> : null}
                  {moment.location ? <span><MapPin size={13} aria-hidden="true" />{moment.location}</span> : null}
                </div>
                <h2>{moment.title}</h2>
                <p>{moment.description}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<ImageIcon size={18} aria-hidden="true" />}
          title="Moments are being gathered"
          text="Photos and short notes from events I’ve attended will appear here soon."
        />
      )}
    </div>
  );
}
