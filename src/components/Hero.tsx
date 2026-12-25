"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Phone, ShieldCheck } from "lucide-react";
import { HERO_SLIDES, SITE_INFO } from "@/data/site";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      id="top"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[92vh] lg:min-h-[95vh] w-full flex flex-col justify-end bg-[#070b10] overflow-hidden"
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
          }`}
          style={{ transitionProperty: "opacity, transform" }}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="h-full w-full object-cover object-[center_28%]"
          />
          {/* Deep layered scrim for razor-sharp text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070b10]/92 via-[#070b10]/68 to-[#070b10]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b10] via-transparent to-[#070b10]/55" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-[#0d151f]/80 px-3.5 py-1.5 backdrop-blur-sm mb-6">
            <span className="h-2 w-2 rounded-full bg-beret-red animate-pulse" />
            <span className="text-xs font-bold tracking-[0.18em] text-gold-300 uppercase">
              {current.badge}
            </span>
          </div>

          <h1
            key={current.id + "-h1"}
            className="animate-fade-in font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.98] tracking-[0.015em] text-white"
          >
            {current.headline}
          </h1>

          <p
            key={current.id + "-p"}
            className="animate-fade-in mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-white/85"
          >
            {current.subheadline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-6 py-3.5 text-sm sm:text-base font-bold text-[#070b10] shadow-xl shadow-gold-500/25 hover:bg-gold-400 transition-all"
            >
              <span>Request Security Deployment</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/25 bg-[#0d151f]/75 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm hover:border-gold-400 hover:text-gold-300 transition-all"
            >
              <Phone className="h-4 w-4 text-gold-400" />
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* HQ Location Mini Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold-400 shrink-0" />
              <span>Kalshi Road, Matikata, Dhaka Cantonment, Dhaka-1206</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#28b463] shrink-0" />
              <span>In-House Training Academy</span>
            </span>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex items-center gap-2.5 rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/60"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <span
                  className={`h-1.5 w-6 rounded-full transition-colors ${
                    idx === activeIndex ? "bg-gold-400" : "bg-white/25 group-hover:bg-white/50"
                  }`}
                />
                <span className="hidden sm:inline">{slide.caption}</span>
                <span className="sm:hidden">0{idx + 1}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="rounded-md border border-white/20 bg-white/5 p-2 text-white hover:border-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="rounded-md border border-white/20 bg-white/5 p-2 text-white hover:border-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
