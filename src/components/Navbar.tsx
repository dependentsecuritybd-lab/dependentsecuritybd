"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, Shield, X } from "lucide-react";
import { SITE_INFO } from "@/data/site";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Training", href: "#training" },
  { label: "Divisions", href: "#divisions" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#091018]/95 backdrop-blur-md border-b border-white/10 shadow-xl py-2.5"
          : "bg-gradient-to-b from-[#070b10]/90 via-[#070b10]/55 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#top"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Dependent Force Home"
        >
          <div className="h-11 w-10 rounded-lg bg-white p-1 shadow-md ring-1 ring-gold-400/50 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <img
              src={SITE_INFO.logo}
              alt="Dependent Force Shield Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-none">
            <span className="block font-display text-2xl font-bold tracking-[0.06em] text-white uppercase">
              Dependent <span className="text-gold-400">Force</span>
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.2em] text-white/70 uppercase mt-0.5">
              Security Services &bull; Dhaka
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-white/85 hover:text-gold-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={SITE_INFO.phoneHref}
            className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white hover:border-gold-400 hover:text-gold-300 transition-colors"
          >
            <Phone className="h-4 w-4 text-gold-400" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            className="flex items-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2 text-sm font-bold text-[#070b10] shadow-lg shadow-gold-500/20 hover:bg-gold-400 transition-colors"
          >
            <Shield className="h-4 w-4" />
            <span>Request Quote</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden rounded-lg border border-white/20 bg-white/5 p-2 text-white hover:border-gold-400 transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#091018]/98 backdrop-blur-xl px-4 pb-6 pt-4 shadow-2xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-white/90 hover:bg-white/10 hover:text-gold-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <a
              href={SITE_INFO.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg border border-gold-400/50 bg-gold-500/10 py-2.5 text-sm font-semibold text-gold-300"
            >
              <Phone className="h-4 w-4" />
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-gold-500 py-2.5 text-sm font-bold text-[#070b10]"
            >
              <Shield className="h-4 w-4" />
              <span>Request Security Quote</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
