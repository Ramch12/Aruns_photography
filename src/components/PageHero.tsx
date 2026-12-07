import React from "react";
import { SmartImage } from "./SmartImage";

interface PageHeroProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heightClass?: string;
  children?: React.ReactNode;
}

export function PageHero({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  heightClass = "min-h-[72vh]",
  children,
}: PageHeroProps) {
  return (
    <section
      className={`relative w-full ${heightClass} flex items-center justify-center overflow-hidden bg-espresso`}
    >
      <div className="absolute inset-0">
        <SmartImage
          src={imageSrc}
          alt={imageAlt}
          priority
          className="w-full h-full animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-espresso/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-24 pb-16 text-center animate-fade-in-up">
        <p className="text-xs sm:text-sm uppercase tracking-[0.32em] text-gold-light mb-4">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-cream font-normal leading-[1.1] tracking-wide">
          {title}
        </h1>
        <p className="mt-6 text-base sm:text-lg text-cream/85 max-w-2xl mx-auto leading-relaxed font-light">
          {subtitle}
        </p>
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}

