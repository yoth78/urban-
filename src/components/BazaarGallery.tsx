'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BAZAAR_PHOTOS, BazaarPhoto } from '@/data/bazaarPhotos';

interface BazaarGalleryProps {
  photos?: BazaarPhoto[];
  /** Show only the first N photos, with a button to reveal the rest. */
  initialCount?: number;
}

export default function BazaarGallery({ photos = BAZAAR_PHOTOS, initialCount = 12 }: BazaarGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? photos : photos.slice(0, initialCount);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : photos[openIndex];

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
        {visible.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative block w-full mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-[#EDE8E0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4622D]"
            aria-label={`Open photo: ${photo.alt}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#152820]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
              <span className="text-left text-xs text-[#F7F3EE] leading-snug">{photo.alt}</span>
            </div>
          </button>
        ))}
      </div>

      {photos.length > initialCount && (
        <div className="text-center mt-6">
          <button
            type="button"
            onClick={() => setShowAll((s) => !s)}
            className="inline-flex items-center gap-2 border border-[#1E3A2F] text-[#1E3A2F] hover:bg-[#1E3A2F] hover:text-[#F7F3EE] px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
          >
            {showAll ? 'Show fewer photos' : `View all ${photos.length} photos`}
          </button>
        </div>
      )}

      {active && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Bazaar photo viewer"
          data-lenis-prevent
          onClick={close}
          className="fixed inset-0 z-[100] bg-[#0F1D17]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10 animate-fade-in"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <figure
            key={active.src}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full h-full flex flex-col items-center justify-center gap-3 animate-fade-in"
          >
            <div className="relative w-full flex-1 min-h-0">
              <Image src={active.src} alt={active.alt} fill sizes="100vw" className="object-contain" priority />
            </div>
            <figcaption className="text-center text-sm text-[#F7F3EE]/85">
              {active.alt}
              <span className="ml-3 text-[#F8D580] text-xs font-semibold tracking-wider">
                {openIndex + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
            className="absolute right-2 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </>
  );
}
