"use client";

import React, { useState } from "react";
import { FALLBACK_IMAGE } from "@/config/media";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = "",
  priority = false,
}: SmartImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) {
          setImgSrc(FALLBACK_IMAGE);
        }
      }}
      className={`object-cover ${className}`}
    />
  );
}

