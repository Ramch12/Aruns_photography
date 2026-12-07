"use client";

import React, { useState } from "react";
import { Clock, MapPin, Play } from "lucide-react";
import { VideoItem } from "@/config/media";
import { SmartImage } from "./SmartImage";

interface VideoShowcaseGridProps {
  videos: VideoItem[];
  darkMode?: boolean;
}

export function VideoShowcaseGrid({
  videos,
  darkMode = false,
}: VideoShowcaseGridProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
      {videos.map((video, idx) => {
        const isPlaying = playingId === video.id;
        const spanFull = videos.length % 2 === 1 && idx === 0;

        return (
          <article
            key={video.id}
            className={`group ${spanFull ? "lg:col-span-2" : ""}`}
          >
            <div className="relative w-full aspect-video overflow-hidden bg-espresso shadow-xl">
              {isPlaying ? (
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingId(video.id)}
                  aria-label={`Play ${video.title}`}
                  className="relative w-full h-full block text-left focus:outline-none"
                >
                  <SmartImage
                    src={video.posterImage}
                    alt={`${video.couple} - ${video.title}`}
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 group-hover:bg-black/45 transition-colors duration-300" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gold/90 text-espresso flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-cream transition-all duration-300">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                    </span>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-cream text-xs tracking-widest px-3 py-1.5 flex items-center gap-1.5 border border-white/15">
                    <Clock className="w-3.5 h-3.5 text-gold" />
                    {video.duration}
                  </div>
                </button>
              )}
            </div>

            {/* Film Details */}
            <div className="pt-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-gold-dark font-medium">
                  {video.couple}
                </p>
                <h3
                  className={`font-serif text-2xl sm:text-3xl mt-1 ${
                    darkMode ? "text-cream" : "text-espresso"
                  }`}
                >
                  {video.title}
                </h3>
                <p
                  className={`text-sm mt-2 leading-relaxed max-w-2xl ${
                    darkMode ? "text-cream/75" : "text-charcoal/75"
                  }`}
                >
                  {video.description}
                </p>
              </div>
              <div
                className={`flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] shrink-0 mt-1 ${
                  darkMode ? "text-gold-light" : "text-gold-dark"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {video.location}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

