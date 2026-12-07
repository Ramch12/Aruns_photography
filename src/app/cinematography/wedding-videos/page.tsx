import type { Metadata } from "next";
import { Clapperboard } from "lucide-react";
import { MEDIA_ASSETS } from "@/config/media";
import { PageHero } from "@/components/PageHero";
import { VideoShowcaseGrid } from "@/components/VideoShowcaseGrid";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Wedding Cinematography",
  description:
    "Cinematic Indian wedding trailers, full-length heirloom films, and multi-camera 4K wedding cinematography.",
};

export default function WeddingVideosPage() {
  return (
    <>
      <PageHero
        imageSrc={MEDIA_ASSETS.cinematography.weddingHeroBackground}
        imageAlt="Wedding Cinematography"
        eyebrow="Heirloom Motion Pictures"
        title="Wedding Cinematography"
        subtitle="Multi-camera 4K wedding trailers and full-length cinema films capturing every vow, speech, and celebration."
      />

      {/* Wedding Cinematography Introduction */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 bg-espresso text-cream">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-light font-medium">
            The Art of Wedding Cinema
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-cream">
            Relive the Sound, Motion &amp; Emotion of Your Wedding
          </h2>
          <p className="text-cream/80 leading-relaxed text-base sm:text-lg">
            From the trembling voice of a father&apos;s blessing to the
            thunderous joy of the Sangeet dance floor, our wedding films weave
            live ambient audio, heartfelt vows, and sweeping aerial visuals into
            timeless family heirlooms.
          </p>
        </div>
      </section>

      {/* YouTube Video Gallery */}
      <section className="pb-20 sm:pb-28 px-5 sm:px-8 bg-espresso text-cream">
        <div className="max-w-7xl mx-auto">
          <VideoShowcaseGrid
            videos={MEDIA_ASSETS.cinematography.weddingVideos}
            darkMode
          />
        </div>
      </section>

      {/* Dedicated Wedding Cinematography Enquiry Section */}
      <section
        id="wedding-film-enquiry"
        className="py-20 sm:py-28 px-5 sm:px-8 bg-ivory text-espresso border-t border-gold/25"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-gold-dark font-medium">
              <Clapperboard className="w-4 h-4" />
              <span>Wedding Cinema Booking</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-espresso">
              Book Wedding Cinematography
            </h2>
            <p className="text-charcoal/75 max-w-xl mx-auto leading-relaxed">
              Tell us about your wedding festivities, number of events, and
              venues so our cinema team can craft a custom multi-camera film
              package.
            </p>
          </div>

          <div className="bg-cream border border-gold/30 p-6 sm:p-10 shadow-xl">
            <EnquiryForm
              enquirySource="wedding-cinematography"
              defaultEventType="Wedding Cinematography"
              showLocationField
              submitLabel="Request Wedding Film Quote"
            />
          </div>
        </div>
      </section>
    </>
  );
}

