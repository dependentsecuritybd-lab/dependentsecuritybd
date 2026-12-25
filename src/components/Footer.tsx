import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="bg-[#070b10] text-white/80 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-11 rounded-lg bg-white p-1 ring-1 ring-gold-400/50 flex items-center justify-center">
                  <img
                    src={SITE_INFO.logo}
                    alt="Dependent Force Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <span className="block font-display text-2xl font-bold tracking-[0.06em] text-white uppercase leading-none">
                    Dependent <span className="text-gold-400">Force</span>
                  </span>
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-white/60 uppercase mt-1">
                    Security &amp; Escort Services
                  </span>
                </div>
              </div>
              <p className="text-sm text-white/65 leading-relaxed max-w-sm">
                Professional security guarding, VIP motorcycle escort, female security officers,
                fire safety training, and vetted support staff based in Dhaka Cantonment.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400 mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  ["About Us", "#about"],
                  ["Our Services", "#services"],
                  ["Training Academy", "#training"],
                  ["Force Divisions", "#divisions"],
                  ["Photo Gallery", "#gallery"],
                  ["Contact HQ", "#contact"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-white/70 hover:text-gold-300 transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400 mb-4">
                Services
              </h4>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <a
                      href="#services"
                      className="text-white/70 hover:text-gold-300 transition-colors"
                    >
                      {svc.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400 mb-4">
                Contact Details
              </h4>
              <ul className="space-y-3.5 text-sm">
                <li>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="flex items-start gap-2.5 text-white hover:text-gold-300 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                    <span className="font-semibold">{SITE_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_INFO.emailHref}
                    className="flex items-start gap-2.5 text-white/80 hover:text-gold-300 transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>{SITE_INFO.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-white/70">
                  <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{SITE_INFO.addressFull}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50">
            <p>&copy; {year} {SITE_INFO.name}. All rights reserved.</p>
            <p>
              Designed &amp; Developed By:{" "}
              <a
                href="https://sariful.net"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-400 hover:text-gold-300 transition-colors underline underline-offset-2"
              >
                Sariful.Net
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Quick-Contact Buttons */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
        <a
          href={`https://wa.me/${SITE_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-crest-green text-white shadow-xl shadow-black/30 ring-2 ring-white/20 hover:scale-105 transition-transform"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={SITE_INFO.phoneHref}
          aria-label="Call Dependent Force"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-[#070b10] shadow-xl shadow-black/30 ring-2 ring-white/20 hover:scale-105 transition-transform"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>
    </>
  );
}
