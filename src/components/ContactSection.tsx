"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/site";

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    service: SERVICES[0].title,
    guards: "4",
    location: "",
    message: "",
  });

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const composedMessage = `Hello Dependent Force,%0A%0AName: ${encodeURIComponent(
    form.name
  )}%0ACompany: ${encodeURIComponent(form.company || "N/A")}%0APhone: ${encodeURIComponent(
    form.phone
  )}%0AService: ${encodeURIComponent(form.service)}%0APersonnel Needed: ${encodeURIComponent(
    form.guards
  )}%0ASite Location: ${encodeURIComponent(form.location || "Dhaka")}%0ADetails: ${encodeURIComponent(
    form.message || "Please share a deployment quotation."
  )}`;

  const whatsappUrl = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${composedMessage}`;
  const mailtoUrl = `${SITE_INFO.emailHref}?subject=${encodeURIComponent(
    `Security Quote Request - ${form.service}`
  )}&body=${composedMessage}`;

  return (
    <section id="contact" className="relative bg-[#f0f2ee] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
            <span className="h-0.5 w-8 bg-gold-500" />
            <span>Contact &amp; Deployment Request</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wide text-[#0d151f] leading-[1.02]">
            Secure Your Premises Today
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Speak directly with our operations team in Dhaka Cantonment for a custom security
            assessment and competitive manpower quotation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info + Map */}
          <div className="lg:col-span-5 space-y-5">
            {/* Phone Card */}
            <div className="rounded-2xl bg-[#0d151f] p-6 text-white shadow-xl ring-1 ring-white/10">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 ring-1 ring-gold-400/40">
                    <Phone className="h-5 w-5 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                      24/7 Operations Hotline
                    </p>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="mt-1 block font-display text-3xl font-bold tracking-wider text-white hover:text-gold-300 transition-colors"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                    <p className="mt-1 text-xs text-white/65">
                      Direct call or WhatsApp for urgent deployment
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", SITE_INFO.phoneDisplay)}
                  className="rounded-lg border border-white/15 bg-white/5 p-2 text-white/75 hover:border-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <Check className="h-4 w-4 text-[#2ecc71]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-lg bg-gold-500 py-2.5 text-sm font-bold text-[#070b10] hover:bg-gold-400 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/${SITE_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-crest-green py-2.5 text-sm font-bold text-white hover:bg-[#139149] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Email & Address Card */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 space-y-5">
              {/* Email */}
              <div className="flex items-start justify-between gap-3 pb-5 border-b border-black/8">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0d151f] text-gold-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#64748b]">
                      Official Email
                    </p>
                    <a
                      href={SITE_INFO.emailHref}
                      className="mt-0.5 block text-sm sm:text-base font-bold text-[#0d151f] hover:text-gold-600 transition-colors break-all"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", SITE_INFO.email)}
                  className="rounded-lg border border-black/10 p-2 text-[#475569] hover:border-gold-500 hover:text-[#0d151f] transition-colors cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
                    <Check className="h-4 w-4 text-crest-green" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Address */}
              <div className="flex items-start justify-between gap-3 pb-5 border-b border-black/8">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0d151f] text-gold-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#64748b]">
                      Headquarters Address
                    </p>
                    <address className="mt-0.5 not-italic text-sm sm:text-base font-semibold text-[#0d151f] leading-relaxed">
                      {SITE_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("address", SITE_INFO.addressFull)}
                  className="rounded-lg border border-black/10 p-2 text-[#475569] hover:border-gold-500 hover:text-[#0d151f] transition-colors cursor-pointer"
                  aria-label="Copy address"
                >
                  {copiedField === "address" ? (
                    <Check className="h-4 w-4 text-crest-green" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0d151f] text-gold-400">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#64748b]">
                    Operations Availability
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0d151f]">
                    24 Hours / 7 Days Field Control &amp; Dispatch
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
              <div className="aspect-[16/10] w-full">
                <iframe
                  title="Dependent Force Headquarters Map - Kalshi Road, Matikata, Dhaka Cantonment"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    "Kalshi Road, Matikata, Manikdi, Dhaka Cantonment, Dhaka 1206"
                  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Quote Request Form */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-7 sm:p-10 shadow-sm ring-1 ring-black/5">
            {submitted ? (
              <div className="py-10 text-center max-w-lg mx-auto animate-fade-in">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-crest-green/10 text-crest-green">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="mt-5 font-display text-3xl font-bold uppercase text-[#0d151f]">
                  Request Ready To Send
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#475569]">
                  Thank you, <span className="font-semibold text-[#0d151f]">{form.name}</span>.
                  Choose below to deliver your inquiry immediately to Dependent Force via WhatsApp
                  or Email:
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-crest-green px-6 py-3 text-sm font-bold text-white hover:bg-[#139149] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoUrl}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#0d151f] px-6 py-3 text-sm font-bold text-gold-300 hover:bg-[#182536] transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#64748b] underline hover:text-[#0d151f] cursor-pointer"
                >
                  Edit Request Details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-black/8 pb-5">
                  <h3 className="font-display text-3xl font-bold uppercase text-[#0d151f]">
                    Request A Free Quotation
                  </h3>
                  <p className="mt-1 text-sm text-[#64748b]">
                    Tell us about your site and required personnel count. We respond promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g., Tanvir Ahmed"
                      className="w-full rounded-lg border border-black/15 bg-[#f8f9f7] px-3.5 py-2.5 text-sm text-[#0d151f] placeholder:text-[#94a3b8] focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="e.g., Apex Industries Ltd."
                      className="w-full rounded-lg border border-black/15 bg-[#f8f9f7] px-3.5 py-2.5 text-sm text-[#0d151f] placeholder:text-[#94a3b8] focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="01XXX-XXXXXX"
                      className="w-full rounded-lg border border-black/15 bg-[#f8f9f7] px-3.5 py-2.5 text-sm text-[#0d151f] placeholder:text-[#94a3b8] focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5"
                    >
                      Site Location
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g., Gulshan, Uttara, Gazipur"
                      className="w-full rounded-lg border border-black/15 bg-[#f8f9f7] px-3.5 py-2.5 text-sm text-[#0d151f] placeholder:text-[#94a3b8] focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5"
                    >
                      Required Service
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-lg border border-black/15 bg-[#f8f9f7] px-3.5 py-2.5 text-sm text-[#0d151f] focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="Custom Security Package">Custom Security Package</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-guards"
                      className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5"
                    >
                      No. of Personnel
                    </label>
                    <input
                      id="contact-guards"
                      type="number"
                      min={1}
                      max={500}
                      value={form.guards}
                      onChange={(e) => setForm({ ...form, guards: e.target.value })}
                      className="w-full rounded-lg border border-black/15 bg-[#f8f9f7] px-3.5 py-2.5 text-sm text-[#0d151f] focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5"
                  >
                    Shift Hours &amp; Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share duty hours (8h / 12h), gate count, VIP escort dates, or any special instructions..."
                    className="w-full rounded-lg border border-black/15 bg-[#f8f9f7] px-3.5 py-2.5 text-sm text-[#0d151f] placeholder:text-[#94a3b8] focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0d151f] px-6 py-3.5 text-sm sm:text-base font-bold text-gold-300 shadow-lg hover:bg-[#182536] transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Prepare Deployment Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
