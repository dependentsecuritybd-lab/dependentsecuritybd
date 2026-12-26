"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Film, Play, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GALLERY_VIDEOS,
  TRAINING_INSPECTION_PHOTOS,
  type FeaturedInspectionPhoto,
  type GalleryCategory,
  type VideoItem,
} from "@/data/site";

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [activeFeaturedPhoto, setActiveFeaturedPhoto] =
    useState<FeaturedInspectionPhoto | null>(null);

  const filtered =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null && activeVideo === null && activeFeaturedPhoto === null)
      return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setActiveVideo(null);
        setActiveFeaturedPhoto(null);
      }
      if (lightboxIndex !== null) {
        if (e.key === "ArrowRight")
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % filtered.length
          );
        if (e.key === "ArrowLeft")
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + filtered.length) % filtered.length
          );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, activeVideo, activeFeaturedPhoto, filtered.length]);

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

        {/* Training & Inspection Videos */}
        {(GALLERY_VIDEOS.length > 0 || TRAINING_INSPECTION_PHOTOS.length > 0) && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-5">
              <Film className="h-4 w-4 text-gold-600" />
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#0d151f]">
                Training &amp; Inspection Videos
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GALLERY_VIDEOS.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null);
                    setActiveFeaturedPhoto(null);
                    setActiveVideo(video);
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-[#0d151f] text-left shadow-md ring-1 ring-black/10 hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#070b10]">
                    <img
                      src={video.poster}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#070b10]/35 group-hover:bg-[#070b10]/20 transition-colors" />

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gold-500 text-[#070b10] shadow-xl shadow-black/40 ring-4 ring-white/25 transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold-400">
                        <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current ml-0.5" />
                      </span>
                    </div>

                    {/* Category & Duration */}
                    <span className="absolute top-3 left-3 rounded-md bg-[#070b10]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300 backdrop-blur-sm">
                      {video.category}
                    </span>
                    <span className="absolute bottom-3 right-3 rounded bg-[#070b10]/80 px-2 py-0.5 text-xs font-semibold tabular-nums text-white backdrop-blur-sm">
                      {video.duration}
                    </span>
                  </div>

                  <div className="flex-1 p-5">
                    <h4 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white group-hover:text-gold-300 transition-colors">
                      {video.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                </button>
              ))}

              {TRAINING_INSPECTION_PHOTOS.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null);
                    setActiveVideo(null);
                    setActiveFeaturedPhoto(photo);
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-[#0d151f] text-left shadow-md ring-1 ring-black/10 hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#070b10]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#070b10]/20 group-hover:bg-[#070b10]/10 transition-colors" />

                    {/* Category & Expand Icon */}
                    <span className="absolute top-3 left-3 rounded-md bg-[#070b10]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300 backdrop-blur-sm">
                      {photo.category}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-[#070b10]/65 p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex-1 p-5">
                    <h4 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white group-hover:text-gold-300 transition-colors">
                      {photo.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                      {photo.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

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
      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05080c]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            aria-label="Close video player"
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-2.5 text-white hover:border-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="w-full max-w-4xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              key={activeVideo.id}
              src={activeVideo.src}
              poster={activeVideo.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="w-full max-h-[75vh] rounded-xl bg-black shadow-2xl ring-1 ring-white/15"
            >
              Your browser does not support HTML5 video playback.
            </video>
            <div className="mt-4 text-center max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                {activeVideo.category} &bull; {activeVideo.duration}
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">{activeVideo.title}</h3>
              <p className="mt-1 text-sm text-white/70">{activeVideo.description}</p>
            </div>
          </div>
        </div>
      )}
      {/* Featured Inspection Photo Modal */}
      {activeFeaturedPhoto && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05080c]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeFeaturedPhoto.title}
          onClick={() => setActiveFeaturedPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setActiveFeaturedPhoto(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-2.5 text-white hover:border-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeFeaturedPhoto.src}
              alt={activeFeaturedPhoto.alt}
              className="max-h-[78vh] w-auto rounded-xl object-contain shadow-2xl ring-1 ring-white/15"
            />
            <div className="mt-4 text-center max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                {activeFeaturedPhoto.category}
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">
                {activeFeaturedPhoto.title}
              </h3>
              <p className="mt-1 text-sm text-white/70">
                {activeFeaturedPhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
