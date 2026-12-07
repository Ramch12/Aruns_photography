"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function FloatingContactButtons() {
  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-3"
      aria-label="Quick contact actions"
    >
      {/* WhatsApp Chat Button */}
      <a
        href={SITE_CONFIG.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1E8E5A] text-white shadow-lg shadow-black/25 flex items-center justify-center hover:scale-110 hover:bg-[#177549] transition-all duration-300"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        <span className="hidden sm:block absolute right-16 bg-espresso text-cream text-xs tracking-wider uppercase px-3 py-1.5 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 shadow-lg border border-gold/20">
          WhatsApp Us
        </span>
      </a>

      {/* Phone Call Button */}
      <a
        href={SITE_CONFIG.contact.phoneHref}
        aria-label="Call Studio"
        title="Call Studio"
        className="group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold text-espresso shadow-lg shadow-black/25 flex items-center justify-center hover:scale-110 hover:bg-gold-dark hover:text-cream transition-all duration-300"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
        <span className="hidden sm:block absolute right-16 bg-espresso text-cream text-xs tracking-wider uppercase px-3 py-1.5 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 shadow-lg border border-gold/20">
          Call Now
        </span>
      </a>
    </div>
  );
}

