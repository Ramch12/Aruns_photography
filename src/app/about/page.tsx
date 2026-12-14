import type { Metadata } from "next";
import Link from "next/link";
import { Award, Camera, Film, Globe, Heart } from "lucide-react";
import { MEDIA_ASSETS } from "@/config/media";
import { SITE_CONFIG } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { MasonryGallery } from "@/components/MasonryGallery";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, philosophy, and bespoke wedding photography & cinematography expertise behind The Wedding Network Studio.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        imageSrc={MEDIA_ASSETS.about.heroBackground}
        imageAlt="About The Wedding Network Studio"
        eyebrow="Our Story & Philosophy"
        title="Crafting Visual Heirlooms"
        subtitle="A boutique Indian wedding photography and cinematography house devoted to authenticity, elegance, and soulful storytelling."
      />

      {/* Photographer Introduction & Journey */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden shadow-2xl">
              <SmartImage
                src={MEDIA_ASSETS.about.photographerPortrait}
                alt={`${SITE_CONFIG.founderName} - Lead Photographer`}
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-gold-dark font-medium">
              Meet the Founder
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso leading-tight">
              {SITE_CONFIG.founderName} — Storyteller Behind the Lens
            </h2>
            <p className="text-charcoal/80 leading-relaxed text-base sm:text-lg">
              What began over a decade ago as a deep fascination with light,
              architecture, and human connection has grown into{" "}
              <span className="font-medium text-espresso">
                {SITE_CONFIG.studioName}
              </span>
              —a dedicated collective of visual artists, candid photographers,
              and cinema directors.
            </p>
            <p className="text-charcoal/75 leading-relaxed">
              Over the last 10+ years, we have had the privilege of documenting
              more than 350 weddings across royal palaces in Jaipur and Udaipur,
              intimate heritage homes in Delhi and Kolkata, and destination
              celebrations in Goa, Rishikesh, and Dubai.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-espresso/10">
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-gold-dark">
                  350+
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-charcoal/70 mt-1">
                  Weddings Covered
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-gold-dark">
                  18+
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-charcoal/70 mt-1">
                  Destinations
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-gold-dark">
                  10+
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-charcoal/70 mt-1">
                  Years Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photography Philosophy (Full-Width Background Section) */}
      <section className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-espresso text-cream">
        <div className="absolute inset-0">
          <SmartImage
            src={MEDIA_ASSETS.home.aboutBanner}
            alt="Wedding photography philosophy backdrop"
            className="w-full h-full opacity-35"
          />
          <div className="absolute inset-0 bg-espresso/75" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-light">
            Our Philosophy
          </p>
          <blockquote className="font-serif text-3xl sm:text-5xl italic text-cream leading-snug">
            &ldquo;We do not stage emotions; we create a calm, joyful space
            where your truest self shines—and we preserve it with cinema-grade
            artistry.&rdquo;
          </blockquote>
          <p className="text-cream/75 max-w-2xl mx-auto leading-relaxed">
            Every Indian wedding is a tapestry of unspoken glances, sacred
            mantras, ancestral pride, and exuberant celebration. Our unobtrusive
            presence ensures you live every moment fully while we capture it
            effortlessly.
          </p>
        </div>
      </section>

      {/* Expertise Pillars */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.28em] text-gold-dark font-medium">
              Craft &amp; Expertise
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso mt-2">
              Photography &amp; Cinematography Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-3 border-t border-gold/40 pt-6">
              <Camera className="w-6 h-6 text-gold-dark" />
              <h3 className="font-serif text-2xl text-espresso">
                Candid Storytelling
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                Unscripted, heartfelt moments captured naturally across Haldi,
                Mehendi, Sangeet, and Pheras.
              </p>
            </div>
            <div className="space-y-3 border-t border-gold/40 pt-6">
              <Film className="w-6 h-6 text-gold-dark" />
              <h3 className="font-serif text-2xl text-espresso">
                4K Cinema Films
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                Narrative wedding trailers and feature films graded with rich,
                timeless filmic color palettes.
              </p>
            </div>
            <div className="space-y-3 border-t border-gold/40 pt-6">
              <Globe className="w-6 h-6 text-gold-dark" />
              <h3 className="font-serif text-2xl text-espresso">
                Destination Shoots
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                Experienced travel crew ready for royal palaces, beaches,
                mountain retreats, and international venues.
              </p>
            </div>
            <div className="space-y-3 border-t border-gold/40 pt-6">
              <Award className="w-6 h-6 text-gold-dark" />
              <h3 className="font-serif text-2xl text-espresso">
                Heirloom Albums
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                Handcrafted fine-art wedding albums and archival prints designed
                to be cherished for generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Portfolio */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-dark font-medium">
                Signature Frames
              </p>
              <h2 className="font-serif text-4xl text-espresso mt-2">
                Selected Portfolio
              </h2>
            </div>
            <Link
              href="/services/wedding-photography"
              className="text-xs uppercase tracking-[0.2em] text-espresso border-b border-gold-dark pb-1 hover:text-gold-dark transition-colors self-start"
            >
              View Full Galleries
            </Link>
          </div>
          <MasonryGallery images={MEDIA_ASSETS.about.selectedPortfolio} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-5 sm:px-8 bg-espresso text-center text-cream">
        <div className="max-w-2xl mx-auto space-y-5">
          <Heart className="w-7 h-7 text-gold mx-auto" />
          <h2 className="font-serif text-4xl sm:text-5xl">
            Let&apos;s Create Magic Together
          </h2>
          <p className="text-cream/75 leading-relaxed">
            Tell us about your upcoming celebration and let&apos;s design a
            custom photography and cinematography experience for you.
          </p>
          <div className="pt-3">
            <Link
              href="/contact"
              className="inline-block px-9 py-4 bg-gold text-espresso text-xs uppercase tracking-[0.22em] font-semibold hover:bg-cream transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

