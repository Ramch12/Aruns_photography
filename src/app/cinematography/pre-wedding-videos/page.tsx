import type { Metadata } from "next";
import { Film } from "lucide-react";
import { MEDIA_ASSETS } from "@/config/media";
import { PageHero } from "@/components/PageHero";
import { VideoShowcaseGrid } from "@/components/VideoShowcaseGrid";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Pre-Wedding Cinematography",
  description:
    "4K pre-wedding cinematography, destination love-story teasers, and narrative couple films by The Wedding Network Studio.",
};

export default function PreWeddingVideosPage() {
  return (
    <>
      <PageHero
        imageSrc={MEDIA_ASSETS.cinematography.preWeddingHeroBackground}
        imageAlt="Pre-Wedding Cinematography"
        eyebrow="4K Narrative Love Stories"
        title="Pre-Wedding Cinematography"
        subtitle="Bespoke short films and destination teasers woven with aerial vistas, heartfelt audio, and cinema-grade color."
      />

      {/* Introductory Description */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 bg-cream">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-dark font-medium">
            Cinema Before the Vows
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-espresso">
            Your Love Story, Directed Like a Feature Film
          </h2>
          <p className="text-charcoal/80 leading-relaxed text-base sm:text-lg">
            Our pre-wedding films go beyond music montages. We collaborate with
            you on location scouting, wardrobe palettes, and narrative pacing—so
            your film feels effortless, deeply romantic, and uniquely yours.
          </p>
        </div>
      </section>

      {/* YouTube Video Gallery */}
      <section className="pb-20 sm:pb-28 px-5 sm:px-8 bg-cream">
        <div className="max-w-7xl mx-auto">
          <VideoShowcaseGrid
            videos={MEDIA_ASSETS.cinematography.preWeddingVideos}
          />
        </div>
      </section>

      {/* Dedicated Pre-Wedding Cinematography Enquiry Section */}
      <section
        id="pre-wedding-film-enquiry"
        className="py-20 sm:py-28 px-5 sm:px-8 bg-espresso text-cream border-t border-gold/20"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-gold-light">
              <Film className="w-4 h-4" />
              <span>Pre-Wedding Film Desk</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-cream">
              Enquire for a Pre-Wedding Film
            </h2>
            <p className="text-cream/75 max-w-xl mx-auto leading-relaxed">
              Planning a destination shoot in Rajasthan, the Himalayas, or
              overseas? Share your vision with our cinematography directors for a
              tailored concept &amp; quote.
            </p>
          </div>

          <div className="bg-charcoal/70 border border-gold/25 p-6 sm:p-10 shadow-2xl">
            <EnquiryForm
              enquirySource="pre-wedding-cinematography"
              defaultEventType="Pre-Wedding Cinematography"
              showLocationField
              darkVariant
              submitLabel="Request Pre-Wedding Film Quote"
            />
          </div>
        </div>
      </section>
    </>
  );
}

