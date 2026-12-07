"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, MapPin, X } from "lucide-react";
import { GalleryImage } from "@/config/media";
import { SmartImage } from "./SmartImage";

interface MasonryGalleryProps {
  images: GalleryImage[];
}

export function MasonryGallery({ images }: MasonryGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeImage =
    selectedIndex !== null ? images[selectedIndex] : undefined;

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {images.map((item, idx) => {
          const aspectClass =
            item.aspect === "portrait"
              ? "aspect-[3/4]"
              : item.aspect === "square"
                ? "aspect-square"
                : "aspect-[4/3]";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative block w-full overflow-hidden bg-espresso/10 break-inside-avoid text-left focus:outline-none focus:ring-2 focus:ring-gold ${aspectClass}`}
            >
              <SmartImage
                src={item.src}
                alt={item.alt}
                className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-between p-5">
                <div className="self-end w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm border border-white/25 flex items-center justify-center text-cream">
                  <Expand className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-cream tracking-wide">
                    {item.title}
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-gold-light mt-1">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full-Screen Lightbox */}
      {activeImage && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-gold hover:text-espresso text-cream flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 sm:left-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-gold hover:text-espresso text-cream flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[75vh] w-auto max-w-full object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="font-serif text-2xl text-cream">
                {activeImage.title}
              </h3>
              <p className="text-xs uppercase tracking-[0.22em] text-gold-light mt-1">
                {activeImage.location} &bull; {selectedIndex + 1} /{" "}
                {images.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 sm:right-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-gold hover:text-espresso text-cream flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </>
  );
}

