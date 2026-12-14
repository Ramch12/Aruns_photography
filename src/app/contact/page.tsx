import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { MEDIA_ASSETS } from "@/config/media";
import { SITE_CONFIG } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Book The Wedding Network Studio for your wedding, pre-wedding shoot, Haldi & Mehendi, baby photoshoot, or wedding cinematography.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        imageSrc={MEDIA_ASSETS.contact.heroBackground}
        imageAlt="Contact The Wedding Network Studio"
        eyebrow="Let's Connect"
        title="Begin Your Story With Us"
        subtitle="Share your celebration dates, venues, and vision. Our studio team responds to every enquiry within 24 hours."
        heightClass="min-h-[60vh]"
      />

      {/* Main Contact Form & Studio Information */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Studio Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-dark font-medium">
                Studio Concierge
              </p>
              <h2 className="font-serif text-4xl text-espresso mt-2">
                Get in Touch
              </h2>
              <p className="text-charcoal/75 mt-3 leading-relaxed">
                Whether you are planning an intimate palace wedding in Udaipur
                or a multi-day celebration across continents, we would love to
                hear from you.
              </p>
            </div>

            <div className="space-y-6 border-t border-espresso/10 pt-8">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-ivory border border-gold/30 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-charcoal/60">
                    Phone
                  </p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-serif text-xl text-espresso hover:text-gold-dark transition-colors"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-ivory border border-gold/30 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-charcoal/60">
                    WhatsApp
                  </p>
                  <a
                    href={SITE_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-xl text-espresso hover:text-gold-dark transition-colors"
                  >
                    {SITE_CONFIG.contact.phoneDisplay} (Chat Now)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-ivory border border-gold/30 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-charcoal/60">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-serif text-xl text-espresso hover:text-gold-dark transition-colors break-all"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-ivory border border-gold/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-charcoal/60">
                    Studio Address
                  </p>
                  <p className="text-sm text-charcoal/85 mt-1 leading-relaxed">
                    {SITE_CONFIG.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-ivory border border-gold/30 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-charcoal/60">
                    Consultation Hours
                  </p>
                  <p className="text-sm text-charcoal/85 mt-1">
                    {SITE_CONFIG.contact.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Contact Form */}
          <div className="lg:col-span-7 bg-ivory border border-gold/25 p-6 sm:p-10 shadow-xl">
            <h3 className="font-serif text-3xl text-espresso mb-2">
              Wedding &amp; Shoot Enquiry
            </h3>
            <p className="text-sm text-charcoal/70 mb-8">
              Please fill in your details below so we can check availability and
              share our bespoke collections.
            </p>
            <EnquiryForm
              enquirySource="general-contact"
              defaultEventType="Wedding Photography"
              submitLabel="Submit Enquiry"
            />
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="w-full bg-ivory border-t border-gold/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-gold-dark">
                Visit Our Studio
              </p>
              <h2 className="font-serif text-3xl text-espresso mt-1">
                Studio Location
              </h2>
            </div>
            <p className="text-sm text-charcoal/70">
              {SITE_CONFIG.contact.address}
            </p>
          </div>
          <div className="w-full h-[360px] sm:h-[420px] overflow-hidden border border-gold/25 shadow-lg bg-espresso/5">
            <iframe
              title="The Wedding Network Studio Location"
              src={SITE_CONFIG.contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}

