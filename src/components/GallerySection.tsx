"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/site";

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, filtered.length]);

  const activePhoto =
    lightboxIndex !== null && filtered[lightboxIndex]
      ? filtered[lightboxIndex]
      : null;

  return (
    <section id="gallery" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
              <span className="h-0.5 w-8 bg-gold-500" />
              <span>Field &amp; Academy Gallery</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wide text-[#0d151f] leading-[1.02]">
              Real Personnel. Real Operations.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0d151f] text-gold-300 shadow-md"
                      : "bg-[#f2f3f0] text-[#334155] hover:bg-[#e5e7e2] hover:text-[#0d151f]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0d151f] text-left shadow-sm ring-1 ring-black/5 cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070b10]/85 via-[#070b10]/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 right-3 rounded-full bg-[#070b10]/65 p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                <Expand className="h-4 w-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-gold-400">
                  {item.category}
                </span>
                <p className="mt-0.5 text-sm sm:text-base font-bold text-white leading-snug">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05080c]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-2.5 text-white hover:border-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 rounded-full border border-white/20 bg-[#0d151f]/80 p-3 text-white hover:border-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[78vh] w-auto rounded-xl object-contain shadow-2xl ring-1 ring-white/15"
            />
            <div className="mt-4 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                {activePhoto.category} &bull; {lightboxIndex + 1} / {filtered.length}
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">{activePhoto.title}</h3>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % filtered.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 rounded-full border border-white/20 bg-[#0d151f]/80 p-3 text-white hover:border-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
