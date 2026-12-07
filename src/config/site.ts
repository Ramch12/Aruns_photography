export const SITE_CONFIG = {
  studioName: "Arun's Photography",
  tagline: "Luxury Indian Wedding Photography & Cinematography",
  founderName: "Arun Sharma",
  description:
    "Crafting timeless, editorial, and deeply emotional Indian wedding stories across Udaipur, Jaipur, Delhi, Mumbai, and destinations worldwide.",
  contact: {
    phoneDisplay: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsappNumber: "919876543210",
    whatsappHref:
      "https://wa.me/919876543210?text=Hello%20Arun%27s%20Photography%2C%20I%20would%20like%20to%20enquire%20about%20wedding%20coverage.",
    email: "bookings@arunsphotography.in",
    address: "Studio 42, Heritage Courtyard, C-Scheme, Jaipur, Rajasthan 302001",
    hours: "Mon – Sat: 10:00 AM – 7:30 PM IST",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Jaipur,Rajasthan,India&output=embed",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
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

