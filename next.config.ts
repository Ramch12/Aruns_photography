import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images-pw.pixieset.com" },
      { protocol: "https", hostname: "cdn0.weddingwire.in" },
      { protocol: "https", hostname: "images.squarespace-cdn.com" },
      { protocol: "https", hostname: "wezoree.com" },
      { protocol: "https", hostname: "images.timesnowhindi.com" },
      { protocol: "https", hostname: "image.wedmegood.com" },
      { protocol: "https", hostname: "i.pinimg.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;

