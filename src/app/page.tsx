import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Phone,
  RefreshCw,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrainingAcademy from "@/components/TrainingAcademy";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import {
  FORCE_DIVISIONS,
  OPERATIONAL_STATS,
  SERVICES,
  SITE_INFO,
  WHY_CHOOSE_PILLARS,
} from "@/data/site";

const PILLAR_ICONS = [
  UserCheck,
  Award,
  Clock,
  RefreshCw,
  Flame,
  ShieldCheck,
];

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip">
      <Navbar />
      <Hero />

      {/* Operational Readiness Strip */}
      <section className="relative z-20 -mt-1 bg-[#0d151f] border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {OPERATIONAL_STATS.map((stat) => (
              <div key={stat.label} className="px-4 py-6 sm:px-6 text-center lg:text-left">
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-gold-400 tracking-wide uppercase">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-white/75">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Command Leadership */}
      <section id="about" className="bg-[#f6f7f5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Image Collage */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/10 bg-[#0d151f]">
                <img
                  src="/images/team-management.jpg"
                  alt="Dependent Force leadership team standing with uniformed guards and red-beret escort unit"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute bottom-4 left-4 rounded-lg bg-[#0d151f]/90 px-4 py-2 text-white backdrop-blur-sm ring-1 ring-gold-400/40">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-400">
                    Dhaka Cantonment HQ
                  </p>
                  <p className="text-xs sm:text-sm font-semibold">
                    Leadership &amp; Field Operations Force
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[16/10] overflow-hidden rounded-xl shadow-md ring-1 ring-black/5">
                  <img
                    src="/images/vip-entrance-salute.jpg"
                    alt="Dependent Force red-beret honor guard saluting executive entering building"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="aspect-[16/10] overflow-hidden rounded-xl shadow-md ring-1 ring-black/5">
                  <img
                    src="/images/site-inspection.jpg"
                    alt="Field supervisor inspecting uniformed security personnel on site"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
                <span className="h-0.5 w-8 bg-gold-500" />
                <span>About {SITE_INFO.name}</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wide text-[#0d151f] leading-[1.02]">
                Discipline You Can See. Reliability You Can Trust.
              </h2>
              <p className="mt-5 text-base text-[#475569] leading-relaxed">
                Operating from <strong className="text-[#0d151f]">Kalshi Road, Matikata, Manikdi, Dhaka Cantonment</strong>,{" "}
                <strong className="text-[#0d151f]">Dependent Force</strong> is a full-service security and
                manpower agency built on strict supervision, rigorous training, and rapid accountability.
              </p>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Whether protecting a corporate tower, industrial plant, VIP delegation, diplomatic
                event, or private residence, our uniformed personnel represent your organization with
                sharp turnout, calm judgment, and continuous command oversight.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "Vetted & background-checked guards",
                  "Dedicated red-beret VIP escort squad",
                  "In-house fire safety & drill academy",
                  "Continuous day & night site supervision",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#0d151f] shadow-sm ring-1 ring-black/5"
                  >
                    <CheckCircle2 className="h-4 w-4 text-crest-green shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0d151f] px-6 py-3 text-sm font-bold text-gold-300 hover:bg-[#182536] transition-colors"
                >
                  <span>Explore Security Services</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0d151f] hover:text-gold-600 transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold-600" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section id="services" className="bg-white py-20 lg:py-24 border-y border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
                <span className="h-0.5 w-8 bg-gold-500" />
                <span>Our Core Services</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wide text-[#0d151f] leading-[1.02]">
                Specialized Protection For Every Sector
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#475569] leading-relaxed">
              From round-the-clock industrial guards to executive motorcycle escorts and vetted
              hospitality staff — tailored manpower ready for rapid deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((svc) => (
              <article
                key={svc.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-[#f8f9f7] ring-1 ring-black/6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d151f]">
                  <img
                    src={svc.image}
                    alt={svc.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 rounded-md bg-[#0d151f]/88 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300 backdrop-blur-sm">
                    {svc.category}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0d151f] leading-tight">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {svc.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-black/8 pt-4 flex-1">
                    {svc.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1e293b]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0d151f] group-hover:text-gold-600 transition-colors"
                  >
                    <span>Request This Service</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Training Academy Section */}
      <TrainingAcademy />

      {/* Force Divisions & Uniforms */}
      <section id="divisions" className="bg-[#f6f7f5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
              <span className="h-0.5 w-8 bg-gold-500" />
              <span>Uniforms &amp; Operational Divisions</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wide text-[#0d151f] leading-[1.02]">
              Sharp Turnout That Projects Authority
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FORCE_DIVISIONS.map((unit) => (
              <div
                key={unit.code}
                className="group overflow-hidden rounded-2xl bg-white ring-1 ring-black/6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#eef0ec]">
                  <img
                    src={unit.image}
                    alt={unit.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded bg-beret-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                    {unit.code}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold uppercase text-[#0d151f] leading-snug">
                    {unit.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {unit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Dependent Force */}
      <section className="bg-[#0d151f] py-20 lg:py-24 text-white border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400 mb-3">
                <span className="h-0.5 w-8 bg-gold-400" />
                <span>Why Clients Choose Us</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wide text-white leading-[1.02]">
                Built On Discipline, Oversight &amp; Rapid Accountability
              </h2>
            </div>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 self-start rounded-lg bg-gold-500 px-5 py-3 text-sm font-bold text-[#070b10] hover:bg-gold-400 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Speak With Command: {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/10 bg-[#121c29] p-6 hover:border-gold-400/50 transition-colors"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 ring-1 ring-gold-400/35 text-gold-400 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo Gallery with Lightbox */}
      <GallerySection />

      {/* Contact & Quote Request */}
      <ContactSection />

      <Footer />
    </main>
  );
}
