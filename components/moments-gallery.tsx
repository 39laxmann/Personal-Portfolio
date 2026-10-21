"use client";

import { CalendarDays, ChevronLeft, ChevronRight, ImageIcon, MapPin, Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Moment } from "@/content/moments";

type ActiveImage = { momentIndex: number; imageIndex: number };

export function MomentsGallery({ moments }: { moments: Moment[] }) {
  const [active, setActive] = useState<ActiveImage | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const activeMoment = active ? moments[active.momentIndex] : null;
  const activeImage = activeMoment && active ? activeMoment.images[active.imageIndex] : null;

  function close() { setActive(null); }

  function move(direction: -1 | 1) {
    setActive((current) => {
      if (!current) return null;
      const images = moments[current.momentIndex].images;
      return { ...current, imageIndex: (current.imageIndex + direction + images.length) % images.length };
    });
  }

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft" && activeMoment && activeMoment.images.length > 1) move(-1);
      if (event.key === "ArrowRight" && activeMoment && activeMoment.images.length > 1) move(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [active?.momentIndex, active?.imageIndex]);

  return (
    <>
      <div className="moments-list">
        {moments.map((moment, momentIndex) => (
          <article className="moment-card" key={`${moment.title}-${moment.date ?? "undated"}`}>
            {moment.images.length ? (
              <div className={`moment-gallery moment-gallery-${Math.min(moment.images.length, 3)}`}>
                {moment.images.slice(0, 3).map((image, imageIndex) => (
                  <button className="moment-image-button" type="button" key={image.src} onClick={() => setActive({ momentIndex, imageIndex })} aria-label={`Open ${image.alt} in image viewer`}>
                    <img src={image.src} alt={image.alt} loading="lazy" />
                    <span className="moment-expand" aria-hidden="true"><Maximize2 size={15} /></span>
                    {imageIndex === 2 && moment.images.length > 3 ? <span className="moment-more" aria-hidden="true">+{moment.images.length - 3}</span> : null}
                  </button>
                ))}
              </div>
            ) : (
              <div className="moment-no-image"><ImageIcon size={21} aria-hidden="true" /><span>Photo coming soon</span></div>
            )}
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

      {active && activeMoment && activeImage ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-title" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
          <div className="lightbox-panel">
            <button ref={closeButtonRef} className="lightbox-close" type="button" onClick={close} aria-label="Close image viewer"><X size={19} /></button>
            <figure>
              <img src={activeImage.src} alt={activeImage.alt} />
              <figcaption>
                <div><strong id="lightbox-title">{activeMoment.title}</strong><span>{activeImage.alt}</span></div>
                {activeMoment.images.length > 1 ? <span aria-live="polite">{active.imageIndex + 1} / {activeMoment.images.length}</span> : null}
              </figcaption>
            </figure>
            {activeMoment.images.length > 1 ? (
              <>
                <button className="lightbox-arrow lightbox-previous" type="button" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft size={22} /></button>
                <button className="lightbox-arrow lightbox-next" type="button" onClick={() => move(1)} aria-label="Next image"><ChevronRight size={22} /></button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
