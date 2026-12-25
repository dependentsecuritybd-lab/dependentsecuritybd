"use client";

import { useState } from "react";
import { Award, CheckCircle2, Flame, ShieldAlert, ShieldCheck, Users } from "lucide-react";
import { SITE_INFO, TRAINING_MODULES } from "@/data/site";

const TAB_ICONS: Record<string, typeof ShieldCheck> = {
  parade: Users,
  fire: Flame,
  vip: Award,
  screening: ShieldAlert,
};

export default function TrainingAcademy() {
  const [activeId, setActiveId] = useState(TRAINING_MODULES[0].id);
  const current = TRAINING_MODULES.find((m) => m.id === activeId) ?? TRAINING_MODULES[0];

  return (
    <section
      id="training"
      className="relative bg-[#0b121b] bg-tactical-grid py-20 lg:py-24 text-white overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-crest-green/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400 mb-3">
              <span className="h-0.5 w-8 bg-gold-400" />
              <span>{SITE_INFO.academyName}</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wide text-white leading-[1.02]">
              Trained In-House Before Every Deployment
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-white/70 leading-relaxed">
            Real drills, real supervision, real readiness. Every Dependent Force guard completes
            practical training across discipline, fire safety, VIP etiquette, and access control.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className="flex flex-wrap gap-2.5 mb-10"
          role="tablist"
          aria-label="Training Academy Modules"
        >
          {TRAINING_MODULES.map((mod) => {
            const Icon = TAB_ICONS[mod.id] ?? ShieldCheck;
            const active = mod.id === activeId;
            return (
              <button
                key={mod.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveId(mod.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-gold-500 text-[#070b10] shadow-lg shadow-gold-500/20"
                    : "bg-white/5 text-white/80 ring-1 ring-white/15 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{mod.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Module Content */}
        <div
          key={current.id}
          className="animate-fade-in grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Main Photo + Sub Photos */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-2xl bg-[#121c29]">
              <img
                src={current.image}
                alt={current.alt}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070b10]/90 via-[#070b10]/30 to-transparent p-5">
                <span className="inline-block rounded bg-gold-500/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#070b10]">
                  {current.tabLabel}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3.5">
              {current.secondaryImages.map((img) => (
                <div
                  key={img.src}
                  className="aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-white/10 bg-[#121c29]"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Syllabus Details */}
          <div className="lg:col-span-5 rounded-2xl border border-white/12 bg-[#111b27]/90 p-7 sm:p-8 shadow-xl backdrop-blur-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              Curriculum Focus
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white leading-tight">
              {current.title}
            </h3>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
              {current.summary}
            </p>

            <ul className="mt-6 space-y-3.5">
              {current.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/55">
                  Need Trained Personnel?
                </p>
                <p className="text-base font-bold text-white mt-0.5">
                  Call {SITE_INFO.phoneDisplay}
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-bold text-[#070b10] hover:bg-gold-400 transition-colors"
              >
                Book Assessment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
