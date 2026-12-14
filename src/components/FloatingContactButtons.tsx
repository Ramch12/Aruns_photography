"use client";

import React from "react";
import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.614 4.651 1.781 6.677L2.667 29.333l6.827-1.789A13.27 13.27 0 0 0 16.004 29.333C23.368 29.333 29.333 23.36 29.333 16c0-7.36-5.965-13.333-13.329-13.333Zm0 24.39a11.04 11.04 0 0 1-5.632-1.542l-.404-.24-4.051 1.062 1.081-3.949-.263-.419a11.01 11.01 0 0 1-1.692-5.969c0-6.098 4.962-11.06 11.061-11.06 6.094 0 11.055 4.962 11.055 11.06 0 6.098-4.961 11.057-11.155 11.057Zm6.065-8.281c-.332-.166-1.965-.97-2.27-1.081-.304-.111-.526-.166-.747.166-.222.332-.858 1.081-1.052 1.303-.194.222-.387.249-.72.083-.332-.166-1.402-.517-2.671-1.649-.987-.88-1.653-1.968-1.847-2.3-.194-.332-.021-.512.145-.677.15-.149.332-.387.498-.581.166-.194.222-.332.332-.554.111-.221.055-.415-.028-.581-.083-.166-.747-1.8-1.024-2.464-.27-.647-.544-.56-.747-.57-.194-.01-.415-.012-.637-.012a1.22 1.22 0 0 0-.886.415c-.304.332-1.162 1.136-1.162 2.769 0 1.633 1.19 3.211 1.356 3.433.166.221 2.342 3.576 5.675 5.015.793.342 1.412.546 1.894.7.796.253 1.52.217 2.093.132.639-.095 1.965-.803 2.242-1.579.277-.775.277-1.44.194-1.579-.083-.138-.304-.221-.637-.387Z" />
    </svg>
  );
}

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
        className="group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 flex items-center justify-center hover:scale-110 hover:bg-[#1EBE5D] transition-all duration-300"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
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

