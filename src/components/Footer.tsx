import React from "react";
import Link from "next/link";
import { Camera, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Description */}
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <div className="flex items-center gap-2.5">
                <Camera className="w-6 h-6 text-gold" />
                <span className="font-serif text-2xl tracking-wider text-cream">
                  {SITE_CONFIG.studioName}
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-gold-light/80 mt-1">
                Luxury Wedding Studio
              </p>
            </Link>
            <p className="text-sm text-cream/70 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-cream/80 hover:bg-gold hover:text-espresso hover:border-gold transition-all duration-300"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-cream/80 hover:bg-gold hover:text-espresso hover:border-gold transition-all duration-300"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-cream/80 hover:bg-gold hover:text-espresso hover:border-gold transition-all duration-300"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-serif text-xl text-gold mb-5 tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-cream/75">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-gold transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold transition-colors"
                >
                  Book Your Date
                </Link>
              </li>
            </ul>
          </div>

          {/* Photography & Cinematography Services */}
          <div>
            <h3 className="font-serif text-xl text-gold mb-5 tracking-wide">
              Our Services
            </h3>
            <div className="space-y-4 text-sm text-cream/75">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light/70 mb-2">
                  Photography
                </p>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/services/pre-wedding-photography"
                      className="hover:text-gold transition-colors"
                    >
                      Pre-Wedding Photography
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/wedding-photography"
                      className="hover:text-gold transition-colors"
                    >
                      Wedding Photography
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light/70 mb-2">
                  Cinematography
                </p>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/cinematography/pre-wedding-videos"
                      className="hover:text-gold transition-colors"
                    >
                      Pre-Wedding Videos
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/cinematography/wedding-videos"
                      className="hover:text-gold transition-colors"
                    >
                      Wedding Videos
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-xl text-gold mb-5 tracking-wide">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm text-cream/75">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-1" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-gold transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-1" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-gold transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span className="leading-relaxed">
                  {SITE_CONFIG.contact.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/55">
          <p>
            &copy; {currentYear} {SITE_CONFIG.studioName}. All rights reserved.
          </p>
          <p className="tracking-wider uppercase text-[11px]">
            Crafted for Timeless Indian Weddings
          </p>
        </div>
      </div>
    </footer>
  );
}
