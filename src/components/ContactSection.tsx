"use client";

import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  ArrowUpRight,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/gym-data";
import MemberRequestForm from "@/components/MemberRequestForm";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 border-b border-white/10 pb-8 lg:mb-20">
          <p className="font-mono-tech mb-4 text-xs tracking-[0.28em] text-accent uppercase">
            07 / Location &amp; Registration
          </p>
          <h2
            id="contact-heading"
            className="font-display text-[clamp(3rem,6.5vw,6.2rem)] font-extrabold leading-[0.86] tracking-[-0.025em] text-white uppercase"
          >
            STEP ONTO
            <span className="block text-[#A0A0A0]">THE FLOOR.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Address, Timings, Instagram, Action Buttons & Live Map */}
          <div className="space-y-10 lg:col-span-6">
            <div>
              <h3 className="font-display text-3xl font-bold tracking-wide text-white uppercase">
                {BUSINESS_INFO.name}
              </h3>
              <address className="mt-4 space-y-1 text-base not-italic leading-relaxed text-[#D4D4D4]">
                {BUSINESS_INFO.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
            </div>

            {/* Verified Contact, Timings & Instagram */}
            <div className="grid grid-cols-1 gap-6 border-y border-white/10 py-7 sm:grid-cols-2">
              <div>
                <p className="font-mono-tech flex items-center gap-2 text-[0.68rem] tracking-[0.22em] text-accent uppercase">
                  <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Phone</span>
                </p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-2 inline-block text-base font-semibold text-white transition-colors hover:text-accent"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <p className="mt-3">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#A0A0A0] transition-colors hover:text-accent"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 text-accent"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>{BUSINESS_INFO.instagramHandle}</span>
                  </a>
                </p>
              </div>

              <div>
                <p className="font-mono-tech flex items-center gap-2 text-[0.68rem] tracking-[0.22em] text-accent uppercase">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Opening Hours</span>
                </p>
                <p className="mt-2 text-sm font-medium text-white">
                  {BUSINESS_INFO.timings.weekdays}
                </p>
                <p className="mt-1 text-sm font-medium text-[#D4D4D4]">
                  {BUSINESS_INFO.timings.sunday}
                </p>
              </div>
            </div>

            {/* Quick Action CTAs: WhatsApp & Directions */}
            <div className="flex flex-wrap gap-4">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="true"
                className="group inline-flex min-h-12 items-center gap-3 bg-accent px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-accent-ink uppercase transition-all duration-300 hover:bg-white"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={BUSINESS_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="true"
                className="btn-wipe inline-flex min-h-12 items-center gap-3 border border-white/25 px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors duration-300 hover:border-accent hover:text-accent-ink"
              >
                <Navigation aria-hidden="true" className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Google Maps Live Embed */}
            <div className="bg-architectural-grid relative overflow-hidden border border-white/10 bg-[#151515] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-tech inline-flex items-center gap-2 text-[0.65rem] tracking-[0.22em] text-accent uppercase">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                    Studio Location Map
                  </span>
                  <p className="mt-3 text-sm font-semibold text-white">
                    #58/59, VISL Layout, Talaghattapura, Kanakapura Main Road
                  </p>
                  <p className="mt-1 text-xs text-[#A0A0A0]">
                    Bengaluru, Karnataka 560109, India
                  </p>
                </div>
                <span className="font-mono-tech shrink-0 border border-white/15 bg-[#080808] px-2.5 py-1 text-[0.6rem] tracking-widest text-accent uppercase">
                  Live Map
                </span>
              </div>

              <div className="mt-6 overflow-hidden border border-white/10 bg-[#080808]">
                <iframe
                  src="https://maps.google.com/maps?q=12.8676586,77.5325683&z=17&output=embed"
                  width="600"
                  height="300"
                  className="block h-[260px] w-full border-0 sm:h-[300px]"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Guha Fitness Google Maps Location"
                />
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#A0A0A0]">
                <p>VISL Layout · Kanakapura Main Road</p>
                <a
                  href={BUSINESS_INFO.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-mono-tech text-[0.68rem] tracking-[0.16em] text-accent underline underline-offset-4 uppercase hover:text-white"
                >
                  Open Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Join Membership / Book Free Trial Registration Form */}
          <div className="lg:col-span-6">
            <MemberRequestForm />
          </div>
        </div>
      </div>
    </section>
  );
}
