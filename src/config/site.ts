const phoneDisplay =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 98765 43210";
const phoneNumber =
  process.env.NEXT_PUBLIC_PHONE_NUMBER || "+919876543210";
const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";
const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "bookings@arunsphotography.in";

function buildSocialUrl(
  value: string | undefined,
  baseUrl: string,
  fallbackUrl: string,
  stripAt = true
): string {
  const trimmed = value?.trim();
  if (!trimmed) return fallbackUrl;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  const cleanHandle = (stripAt ? trimmed.replace(/^@+/, "") : trimmed).replace(
    /^\/+|\/+$/g,
    ""
  );
  const separator = baseUrl.endsWith("=") || baseUrl.endsWith("/") ? "" : "/";
  return `${baseUrl}${separator}${cleanHandle}`;
}

const instagramUrl = buildSocialUrl(
  process.env.NEXT_PUBLIC_INSTAGRAM_ID,
  "https://www.instagram.com",
  "https://www.instagram.com"
);
const facebookUrl = buildSocialUrl(
  process.env.NEXT_PUBLIC_FACEBOOK_ID,
  "https://www.facebook.com/profile.php?id=",
  "https://www.facebook.com/profile.php?id="
);
const youtubeUrl = buildSocialUrl(
  process.env.NEXT_PUBLIC_YOUTUBE_ID,
  "https://www.youtube.com",
  "https://www.youtube.com",
  false
);
const studioAddress =
  process.env.NEXT_PUBLIC_STUDIO_ADDRESS ||
  "The wedding network studio, Jafarpur, Pandit Deen Dayal Upadhyaya Nagar, Chakiya, Uttar Pradesh 232101";

export const SITE_CONFIG = {
  studioName: "The Wedding Network Studio",
  tagline: "Luxury Indian Wedding Photography & Cinematography",
  founderName: "Arun Sharma",
  description:
    "Crafting timeless, editorial, and deeply emotional Indian wedding stories across Udaipur, Jaipur, Delhi, Mumbai, and destinations worldwide.",
  contact: {
    phoneDisplay,
    phoneHref: `tel:${phoneNumber}`,
    whatsappNumber,
    whatsappHref: `https://wa.me/${whatsappNumber}?text=Hello%20The%20Wedding%20Network%20Studio%2C%20I%20would%20like%20to%20enquire%20about%20wedding%20coverage.`,
    email: contactEmail,
    address: studioAddress,
    hours: "Mon – Sat: 10:00 AM – 7:30 PM IST",
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(
      studioAddress
    )}&output=embed`,
  },
  social: {
    instagram: instagramUrl,
    facebook: facebookUrl,
    youtube: youtubeUrl,
  },
  navigation: [
    { label: "Home", href: "/" },
    {
      label: "Services",
      href: "/services/wedding-photography",
      children: [
        {
          label: "Pre-Wedding Photography",
          href: "/services/pre-wedding-photography",
          description: "Editorial couple portraits in iconic destinations",
        },
        {
          label: "Wedding Photography",
          href: "/services/wedding-photography",
          description: "Candid & royal coverage of every ritual",
        },
      ],
    },
    {
      label: "Cinematography",
      href: "/cinematography/wedding-videos",
      children: [
        {
          label: "Pre-Wedding Videos",
          href: "/cinematography/pre-wedding-videos",
          description: "4K narrative love-story teasers & films",
        },
        {
          label: "Wedding Videos",
          href: "/cinematography/wedding-videos",
          description: "Cinematic wedding trailers & heirloom films",
        },
      ],
    },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;

