import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, Film, Sparkles } from "lucide-react";
import { MEDIA_ASSETS } from "@/config/media";
import { SITE_CONFIG } from "@/config/site";
import { SmartImage } from "@/components/SmartImage";
import { MasonryGallery } from "@/components/MasonryGallery";
import { VideoShowcaseGrid } from "@/components/VideoShowcaseGrid";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.studioName} | Luxury Indian Wedding Photography & Cinematography`,
  description: SITE_CONFIG.description,
};

export default function HomePage() {
  const featuredVideos = [
    MEDIA_ASSETS.cinematography.weddingVideos[0],
    MEDIA_ASSETS.cinematography.preWeddingVideos[0],
  ];

  return (
    <>
      {/* 1. Full-Screen Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-espresso">
        <div className="absolute inset-0">
          <SmartImage
            src={MEDIA_ASSETS.home.heroBackground}
            alt="Royal Indian wedding couple portrait"
            priority
            className="w-full h-full animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-espresso/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-16 text-center animate-fade-in-up">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-gold-light mb-5">
            Royal Indian Weddings &amp; Destination Stories
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-cream font-normal leading-[1.06] tracking-wide">
            Make a Wonderful Story
            <span className="block italic text-gold-light mt-1">
              for Your Wedding
            </span>
          </h1>
          <p className="mt-7 text-base sm:text-lg text-cream/85 max-w-2xl mx-auto leading-relaxed font-light">
            Timeless photography and cinema-grade wedding films crafted with
            warmth, grace, and editorial artistry across India and beyond.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#portfolio"
              className="w-full sm:w-auto px-9 py-4 bg-gold text-espresso text-xs uppercase tracking-[0.24em] font-semibold hover:bg-cream transition-all duration-300"
            >
              View Portfolio
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-9 py-4 border border-cream/60 text-cream text-xs uppercase tracking-[0.24em] hover:border-gold hover:text-gold transition-all duration-300"
            >
              Enquire for Dates
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-cream/60">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="w-px h-8 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* 2. Short Introduction About the Photographer */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] overflow-hidden shadow-2xl">
              <SmartImage
                src={MEDIA_ASSETS.home.heroSecondary}
                alt="Arun Sharma signature editorial portrait"
                className="w-full h-full"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-espresso text-cream p-6 shadow-xl border border-gold/25 max-w-xs">
              <p className="font-serif text-3xl text-gold">10+ Years</p>
              <p className="text-xs uppercase tracking-[0.18em] text-cream/75 mt-1">
                Documenting 350+ Royal &amp; Intimate Celebrations
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-gold-dark font-medium">
              The Studio &amp; Vision
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso leading-tight">
              Poetry in Every Frame, Emotion in Every Ritual
            </h2>
            <p className="text-charcoal/80 leading-relaxed text-base sm:text-lg">
              Founded by{" "}
              <span className="text-espresso font-medium">
                {SITE_CONFIG.founderName}
              </span>
              , {SITE_CONFIG.studioName} blends fine-art portraiture with
              unscripted documentary storytelling. From the quiet anticipation
              of bridal preparations to the joyous chaos of the Baraat, we
              preserve fleeting moments as visual heirlooms.
            </p>
            <p className="text-charcoal/75 leading-relaxed">
              Whether it is a palace celebration in Udaipur, an intimate coastal
              vow in Goa, or an editorial pre-wedding in Jaipur, our team
              approaches every wedding with reverence and bespoke care.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-espresso font-semibold border-b border-gold-dark pb-2 hover:text-gold-dark transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview (Full-Bleed Background Imagery) */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        {/* Photography Services Panel */}
        <Link
          href="/services/wedding-photography"
          className="group relative min-h-[460px] sm:min-h-[540px] flex items-end overflow-hidden bg-espresso"
        >
          <SmartImage
            src={MEDIA_ASSETS.wedding.heroBackground}
            alt="Wedding Photography Services"
            className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20 group-hover:via-black/55 transition-colors" />
          <div className="relative z-10 p-8 sm:p-14 max-w-xl">
            <div className="flex items-center gap-2 text-gold-light text-xs uppercase tracking-[0.25em] mb-3">
              <Camera className="w-4 h-4" />
              <span>Photography</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl text-cream">
              Wedding &amp; Pre-Wedding Photography
            </h3>
            <p className="text-sm sm:text-base text-cream/80 mt-3 leading-relaxed">
              Candid storytelling, regal couple portraits, and vibrant Haldi,
              Mehendi &amp; Sangeet galleries crafted to last generations.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold group-hover:translate-x-1 transition-transform">
              Explore Galleries <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        {/* Cinematography Services Panel */}
        <Link
          href="/cinematography/wedding-videos"
          className="group relative min-h-[460px] sm:min-h-[540px] flex items-end overflow-hidden bg-espresso"
        >
          <SmartImage
            src={MEDIA_ASSETS.home.aboutBanner}
            alt="Wedding Cinematography Services"
            className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20 group-hover:via-black/55 transition-colors" />
          <div className="relative z-10 p-8 sm:p-14 max-w-xl">
            <div className="flex items-center gap-2 text-gold-light text-xs uppercase tracking-[0.25em] mb-3">
              <Film className="w-4 h-4" />
              <span>Cinematography</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl text-cream">
              Cinematic Wedding Films &amp; Teasers
            </h3>
            <p className="text-sm sm:text-base text-cream/80 mt-3 leading-relaxed">
              4K narrative love stories, aerial palace visuals, and bespoke
              sound design that let you relive every vow and tear of joy.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold group-hover:translate-x-1 transition-transform">
              Watch Our Films <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </section>

      {/* 4. Selected Pre-Wedding & Wedding Portfolio Showcase */}
      <section id="portfolio" className="py-20 sm:py-28 px-5 sm:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-dark font-medium">
                Selected Works
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-espresso mt-2">
                Curated Moments of Love
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services/pre-wedding-photography"
                className="px-5 py-2.5 border border-espresso/25 text-xs uppercase tracking-[0.18em] text-espresso hover:border-gold-dark hover:text-gold-dark transition-colors"
              >
                Pre-Wedding Gallery
              </Link>
              <Link
                href="/services/wedding-photography"
                className="px-5 py-2.5 bg-espresso text-cream text-xs uppercase tracking-[0.18em] hover:bg-gold hover:text-espresso transition-colors"
              >
                Wedding Gallery
              </Link>
            </div>
          </div>

          <MasonryGallery images={MEDIA_ASSETS.home.featuredShowcase} />
        </div>
      </section>

      {/* 5. Featured Cinematography Section */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 bg-espresso text-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-light font-medium flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Motion Pictures
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-cream mt-2">
                Featured Wedding Films
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/cinematography/pre-wedding-videos"
                className="px-5 py-2.5 border border-gold/40 text-xs uppercase tracking-[0.18em] text-gold-light hover:bg-gold hover:text-espresso transition-colors"
              >
                Pre-Wedding Films
              </Link>
              <Link
                href="/cinematography/wedding-videos"
                className="px-5 py-2.5 bg-gold text-espresso text-xs uppercase tracking-[0.18em] font-semibold hover:bg-cream transition-colors"
              >
                Wedding Films
              </Link>
            </div>
          </div>

          <VideoShowcaseGrid videos={featuredVideos} darkMode />
        </div>
      </section>

      {/* 6. Full-Width Call-To-Action Section */}
      <section className="relative py-28 sm:py-36 px-5 sm:px-8 overflow-hidden bg-espresso text-center">
        <div className="absolute inset-0">
          <SmartImage
            src={MEDIA_ASSETS.home.ctaBackground}
            alt="Book your wedding photography with The Wedding Network Studio"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-black/65" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <p className="text-xs uppercase tracking-[0.32em] text-gold-light">
            2026 &amp; 2027 Wedding Seasons Open
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl text-cream leading-tight">
            Let Us Tell Your Love Story Forever
          </h2>
          <p className="text-base sm:text-lg text-cream/85 font-light max-w-xl mx-auto leading-relaxed">
            We accept a select number of weddings each season to give every
            couple our undivided creative attention. Reserve your dates today.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-block px-10 py-4 bg-gold text-espresso text-xs uppercase tracking-[0.24em] font-semibold hover:bg-cream transition-all duration-300"
            >
              Book Your Wedding Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

