import type { Metadata } from "next";
import Link from "next/link";
import { MEDIA_ASSETS } from "@/config/media";
import { PageHero } from "@/components/PageHero";
import { MasonryGallery } from "@/components/MasonryGallery";
import { SmartImage } from "@/components/SmartImage";

export const metadata: Metadata = {
  title: "Wedding Photography",
  description:
    "Royal and candid Indian wedding photography covering Haldi, Mehendi, Sangeet, Baraat, Pheras, and Reception.",
};

export default function WeddingPhotographyPage() {
  return (
    <>
      <PageHero
        imageSrc={MEDIA_ASSETS.wedding.heroBackground}
        imageAlt="Wedding Photography"
        eyebrow="Sacred Rituals & Candid Joy"
        title="Wedding Photography"
        subtitle="Preserving the grandeur, warmth, and fleeting emotions of your wedding celebrations with timeless editorial grace."
      />

      {/* Description */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 bg-cream">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-dark font-medium">
            Full-Celebration Coverage
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-espresso">
            Every Ritual, Every Tear, Every Smile
          </h2>
          <p className="text-charcoal/80 leading-relaxed text-base sm:text-lg">
            Indian weddings are a vibrant symphony of traditions—from the golden
            laughter of Haldi and intricate Mehendi artistry to the electric
            energy of Sangeet and the sacred stillness of the Saat Pheras. Our
            team blends seamlessly into your family, capturing both the grand
            architectural scale and the quiet, unspoken glances.
          </p>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="pb-20 sm:pb-28 px-5 sm:px-8 bg-cream">
        <div className="max-w-7xl mx-auto">
          <MasonryGallery images={MEDIA_ASSETS.wedding.gallery} />
        </div>
      </section>

      {/* Booking Call-to-Action */}
      <section className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-espresso text-center text-cream">
        <div className="absolute inset-0">
          <SmartImage
            src={MEDIA_ASSETS.wedding.ctaBackground}
            alt="Book your wedding photography"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-light">
            Reserve Your Dates
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream">
            Let&apos;s Document Your Big Day
          </h2>
          <p className="text-cream/85 leading-relaxed">
            Share your wedding dates and venues with us to receive our custom
            photography collections and availability.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-block px-9 py-4 bg-gold text-espresso text-xs uppercase tracking-[0.22em] font-semibold hover:bg-cream transition-colors"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

