import type { Metadata } from "next";
import Link from "next/link";
import { MEDIA_ASSETS } from "@/config/media";
import { PageHero } from "@/components/PageHero";
import { MasonryGallery } from "@/components/MasonryGallery";
import { SmartImage } from "@/components/SmartImage";

export const metadata: Metadata = {
  title: "Pre-Wedding Photography",
  description:
    "Editorial Indian pre-wedding photography in Jaipur, Udaipur, Rishikesh, Goa, and international destinations.",
};

export default function PreWeddingPhotographyPage() {
  return (
    <>
      <PageHero
        imageSrc={MEDIA_ASSETS.preWedding.heroBackground}
        imageAlt="Pre-Wedding Photography"
        eyebrow="Editorial Couple Portraits"
        title="Pre-Wedding Photography"
        subtitle="Intimate, sun-drenched, and effortlessly romantic portraits celebrating your journey together before the wedding bells ring."
      />

      {/* Introductory Description */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 bg-cream">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-dark font-medium">
            The Experience
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-espresso">
            Your Chemistry, Framed in Iconic Landscapes
          </h2>
          <p className="text-charcoal/80 leading-relaxed text-base sm:text-lg">
            A pre-wedding shoot is your chance to slow down, dress up, and
            celebrate your bond without the whirlwind of wedding-day schedules.
            From royal sandstone courtyards in Rajasthan to misty Himalayan
            valleys and serene coastlines, we guide you with gentle direction so
            every frame feels natural, editorial, and deeply personal.
          </p>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="pb-20 sm:pb-28 px-5 sm:px-8 bg-cream">
        <div className="max-w-7xl mx-auto">
          <MasonryGallery images={MEDIA_ASSETS.preWedding.gallery} />
        </div>
      </section>

      {/* Book Your Shoot Section */}
      <section className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-espresso text-center text-cream">
        <div className="absolute inset-0">
          <SmartImage
            src={MEDIA_ASSETS.preWedding.ctaBackground}
            alt="Book your pre-wedding shoot"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-light">
            Plan Your Session
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream">
            Book Your Pre-Wedding Shoot
          </h2>
          <p className="text-cream/85 leading-relaxed">
            Whether you dream of a heritage palace in Jaipur, a rose garden in
            Rishikesh, or an international getaway, let&apos;s plan a bespoke
            editorial session tailored to your story.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-block px-9 py-4 bg-gold text-espresso text-xs uppercase tracking-[0.22em] font-semibold hover:bg-cream transition-colors"
            >
              Contact Us to Book
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

