export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  location: string;
  aspect?: "portrait" | "landscape" | "square";
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  couple: string;
  location: string;
  duration: string;
  description: string;
  posterImage: string;
}

/**
 * Fallback image used automatically if any external temporary asset fails to load.
 */
export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1767790693205-c9f4df07a234?auto=format&fit=crop&w=1200&q=85";

/**
 * Centralized media assets organized by category.
 * Replace these temporary URLs with The Wedding Network Studio production assets when ready.
 */
export const MEDIA_ASSETS = {
  home: {
    heroBackground:
      "https://images-pw.pixieset.com/elementfield/9JqeW6A/JeetStudio-127-7a9be36d-1000.jpg",
    heroSecondary:
      "https://images.squarespace-cdn.com/content/v1/6564afb4f0851760cfcdde58/3f683c7f-defc-450e-9d81-932d145b3b84/Jaipur-pre-wedding-shoot-Meghna-Amit-2.jpg",
    aboutBanner:
      "https://cdn0.weddingwire.in/vendor/7449/3_2/960/jpeg/indian-traditional-sherwani-and-saree-in-arabian-sea-blue-water-ain-in-dubai-in-background-dubai-wedding-photography_15_57449-169902925071495.jpeg",
    ctaBackground:
      "https://images.unsplash.com/photo-1767790693205-c9f4df07a234?auto=format&fit=crop&w=1200&q=85",
    featuredShowcase: [
      {
        id: "home-feat-1",
        src: "https://images-pw.pixieset.com/elementfield/9JqeW6A/JeetStudio-127-7a9be36d-1000.jpg",
        alt: "Royal Indian wedding couple portrait",
        title: "Aarav & Meera",
        location: "Udaipur Palace",
        aspect: "landscape",
      },
      {
        id: "home-feat-2",
        src: "https://images.squarespace-cdn.com/content/v1/6564afb4f0851760cfcdde58/3f683c7f-defc-450e-9d81-932d145b3b84/Jaipur-pre-wedding-shoot-Meghna-Amit-2.jpg",
        alt: "Jaipur heritage pre-wedding shoot",
        title: "Meghna & Amit",
        location: "Jaipur Fort",
        aspect: "portrait",
      },
      {
        id: "home-feat-3",
        src: "https://cdn0.weddingwire.in/vendor/0953/3_2/960/jpg/dsc01858-1_15_140953-157244167627971.jpeg",
        alt: "Traditional Indian wedding ceremony moment",
        title: "Riya & Kabir",
        location: "New Delhi",
        aspect: "landscape",
      },
      {
        id: "home-feat-4",
        src: "https://wezoree.com/upload/medialibrary/000photo93/17.jpg",
        alt: "Romantic sunset couple portrait",
        title: "Ananya & Dev",
        location: "Jodhpur",
        aspect: "portrait",
      },
      {
        id: "home-feat-5",
        src: "https://image.wedmegood.com/resized/720X/uploads/member/561257/1766662123_Romantic_couple_shoot_in_rose_garden_____Pre_wedding_photography_in_Rishikesh..jpg",
        alt: "Romantic couple shoot in rose garden Rishikesh",
        title: "Neha & Siddharth",
        location: "Rishikesh",
        aspect: "landscape",
      },
      {
        id: "home-feat-6",
        src: "https://cdn0.weddingwire.in/vendor/7449/3_2/960/jpeg/indian-traditional-sherwani-and-saree-in-arabian-sea-blue-water-ain-in-dubai-in-background-dubai-wedding-photography_15_57449-169902925071495.jpeg",
        alt: "Destination shoot in traditional sherwani and saree",
        title: "Tara & Vikram",
        location: "Dubai Coast",
        aspect: "landscape",
      },
    ] as GalleryImage[],
  },

  preWedding: {
    heroBackground:
      "https://images.squarespace-cdn.com/content/v1/6564afb4f0851760cfcdde58/3f683c7f-defc-450e-9d81-932d145b3b84/Jaipur-pre-wedding-shoot-Meghna-Amit-2.jpg",
    ctaBackground:
      "https://image.wedmegood.com/resized/720X/uploads/member/561257/1766662123_Romantic_couple_shoot_in_rose_garden_____Pre_wedding_photography_in_Rishikesh..jpg",
    gallery: [
      {
        id: "pw-1",
        src: "https://images.squarespace-cdn.com/content/v1/6564afb4f0851760cfcdde58/3f683c7f-defc-450e-9d81-932d145b3b84/Jaipur-pre-wedding-shoot-Meghna-Amit-2.jpg",
        alt: "Jaipur heritage architecture pre-wedding portrait",
        title: "Royal Heritage Courtyard",
        location: "Jaipur, Rajasthan",
        aspect: "landscape",
      },
      {
        id: "pw-2",
        src: "https://image.wedmegood.com/resized/720X/uploads/member/561257/1766662123_Romantic_couple_shoot_in_rose_garden_____Pre_wedding_photography_in_Rishikesh..jpg",
        alt: "Romantic couple shoot in rose garden",
        title: "Rose Garden Reverie",
        location: "Rishikesh",
        aspect: "portrait",
      },
      {
        id: "pw-3",
        src: "https://cdn0.weddingwire.in/vendor/7449/3_2/960/jpeg/indian-traditional-sherwani-and-saree-in-arabian-sea-blue-water-ain-in-dubai-in-background-dubai-wedding-photography_15_57449-169902925071495.jpeg",
        alt: "Traditional sherwani and saree by Arabian sea",
        title: "Azure Horizon",
        location: "Dubai Destination",
        aspect: "landscape",
      },
      {
        id: "pw-4",
        src: "https://images.pexels.com/photos/27323277/pexels-photo-27323277.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Elegant couple smiling during sunset pre-wedding shoot",
        title: "Golden Hour Whispers",
        location: "Surat, Gujarat",
        aspect: "portrait",
      },
      {
        id: "pw-5",
        src: "https://images.pexels.com/photos/16968332/pexels-photo-16968332.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Happy Indian couple in traditional attire in lush green field",
        title: "Meadow Serenade",
        location: "Shimla Hills",
        aspect: "landscape",
      },
      {
        id: "pw-6",
        src: "https://images.pexels.com/photos/32878576/pexels-photo-32878576.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Romantic Indian pre-wedding outdoor shoot",
        title: "Timeless Embrace",
        location: "Udaipur",
        aspect: "portrait",
      },
      {
        id: "pw-7",
        src: "https://i.pinimg.com/736x/1b/86/bb/1b86bb3934de5ddc1f2a61481dfe07e9.jpg",
        alt: "Intimate Indian couple pre-wedding editorial",
        title: "Twilight Silhouettes",
        location: "Agra",
        aspect: "portrait",
      },
      {
        id: "pw-8",
        src: "https://images.timesnowhindi.com/photo/msid-153692587/153692587.jpg?thumbsize=1673874",
        alt: "Classic Indian couple portrait",
        title: "Regal Grace",
        location: "Jodhpur",
        aspect: "landscape",
      },
    ] as GalleryImage[],
  },

  wedding: {
    heroBackground:
      "https://images-pw.pixieset.com/elementfield/9JqeW6A/JeetStudio-127-7a9be36d-1000.jpg",
    ctaBackground:
      "https://cdn0.weddingwire.in/vendor/0953/3_2/960/jpg/dsc01858-1_15_140953-157244167627971.jpeg",
    gallery: [
      {
        id: "wed-1",
        src: "https://images-pw.pixieset.com/elementfield/9JqeW6A/JeetStudio-127-7a9be36d-1000.jpg",
        alt: "Indian bride and groom royal wedding portrait",
        title: "Sacred Vows",
        location: "Udaipur City Palace",
        aspect: "landscape",
      },
      {
        id: "wed-2",
        src: "https://cdn0.weddingwire.in/vendor/0953/3_2/960/jpg/dsc01858-1_15_140953-157244167627971.jpeg",
        alt: "Traditional Indian wedding ceremony candid",
        title: "Varmala Joy",
        location: "New Delhi",
        aspect: "landscape",
      },
      {
        id: "wed-3",
        src: "https://wezoree.com/upload/medialibrary/000photo93/17.jpg",
        alt: "Bride and groom candid wedding moment",
        title: "Eternal Promise",
        location: "Jaipur",
        aspect: "portrait",
      },
      {
        id: "wed-4",
        src: "https://images.unsplash.com/photo-1767790693205-c9f4df07a234?auto=format&fit=crop&w=1200&q=85",
        alt: "Indian wedding couple celebration",
        title: "Sindoor & Blessings",
        location: "Mumbai",
        aspect: "portrait",
      },
      {
        id: "wed-5",
        src: "https://images.pexels.com/photos/38147801/pexels-photo-38147801/free-photo-of-traditional-indian-wedding-attire-close-up.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Traditional Indian wedding attire and bridal details",
        title: "Bridal Couture & Heirloom",
        location: "Kolkata",
        aspect: "portrait",
      },
      {
        id: "wed-6",
        src: "https://images.pexels.com/photos/35069916/pexels-photo-35069916/free-photo-of-traditional-indian-wedding-couple-embracing-outdoors.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Traditional Indian wedding couple embracing outdoors",
        title: "Post-Phera Serenity",
        location: "Goa",
        aspect: "landscape",
      },
      {
        id: "wed-7",
        src: "https://images.pexels.com/photos/39625024/pexels-photo-39625024/free-photo-of-traditional-indian-engagement-couple-portrait-outdoors.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Traditional Indian engagement couple portrait",
        title: "Sangeet & Ring Ceremony",
        location: "Hyderabad",
        aspect: "landscape",
      },
      {
        id: "wed-8",
        src: "https://i.pinimg.com/736x/1b/86/bb/1b86bb3934de5ddc1f2a61481dfe07e9.jpg",
        alt: "Royal Indian wedding evening portrait",
        title: "Grand Reception",
        location: "Bengaluru",
        aspect: "portrait",
      },
    ] as GalleryImage[],
  },

  cinematography: {
    preWeddingHeroBackground:
      "https://cdn0.weddingwire.in/vendor/7449/3_2/960/jpeg/indian-traditional-sherwani-and-saree-in-arabian-sea-blue-water-ain-in-dubai-in-background-dubai-wedding-photography_15_57449-169902925071495.jpeg",
    weddingHeroBackground:
      "https://cdn0.weddingwire.in/vendor/0953/3_2/960/jpg/dsc01858-1_15_140953-157244167627971.jpeg",
    preWeddingVideos: [
      {
        id: "pw-vid-1",
        youtubeId: "2l-F8csiMtU",
        title: "The Royal Heritage Love Story",
        couple: "Girish & Mythri",
        location: "Udaipur, Rajasthan",
        duration: "04:15",
        description:
          "A poetic 4K pre-wedding film woven through sandstone palaces, golden sunsets, and classical melodies.",
        posterImage:
          "https://images.squarespace-cdn.com/content/v1/6564afb4f0851760cfcdde58/3f683c7f-defc-450e-9d81-932d145b3b84/Jaipur-pre-wedding-shoot-Meghna-Amit-2.jpg",
      },
      {
        id: "pw-vid-2",
        youtubeId: "F3X7q_K5M6U",
        title: "Whispers by the Shore",
        couple: "Ninath & Anuja",
        location: "Goa & Konkan Coast",
        duration: "03:48",
        description:
          "An intimate destination pre-wedding teaser blending drone cinematography with candid laughter.",
        posterImage:
          "https://cdn0.weddingwire.in/vendor/7449/3_2/960/jpeg/indian-traditional-sherwani-and-saree-in-arabian-sea-blue-water-ain-in-dubai-in-background-dubai-wedding-photography_15_57449-169902925071495.jpeg",
      },
      {
        id: "pw-vid-3",
        youtubeId: "Vz5xY8rF9cE",
        title: "Mist & Mountains",
        couple: "Rohan & Kavya",
        location: "Rishikesh, Uttarakhand",
        duration: "05:02",
        description:
          "Shot at dawn along the sacred riverbanks and Himalayan foothills with orchestral sound design.",
        posterImage:
          "https://image.wedmegood.com/resized/720X/uploads/member/561257/1766662123_Romantic_couple_shoot_in_rose_garden_____Pre_wedding_photography_in_Rishikesh..jpg",
      },
    ] as VideoItem[],
    weddingVideos: [
      {
        id: "wed-vid-1",
        youtubeId: "8qZ4L1m3x2U",
        title: "A Royal Union in Jaipur",
        couple: "Prerna & Chandra",
        location: "Rambagh Palace, Jaipur",
        duration: "06:30",
        description:
          "Three days of Haldi hues, Sangeet choreography, and tearful Pheras captured in cinema-grade 4K.",
        posterImage:
          "https://images-pw.pixieset.com/elementfield/9JqeW6A/JeetStudio-127-7a9be36d-1000.jpg",
      },
      {
        id: "wed-vid-2",
        youtubeId: "2l-F8csiMtU",
        title: "Two Cultures, One Forever",
        couple: "Aarav & Meera",
        location: "Lake Pichola, Udaipur",
        duration: "05:45",
        description:
          "A heartfelt wedding trailer celebrating timeless rituals, family blessings, and grand festivities.",
        posterImage:
          "https://cdn0.weddingwire.in/vendor/0953/3_2/960/jpg/dsc01858-1_15_140953-157244167627971.jpeg",
      },
      {
        id: "wed-vid-3",
        youtubeId: "F3X7q_K5M6U",
        title: "The Grand Courtyard Celebration",
        couple: "Vikram & Tara",
        location: "Jodhpur, Rajasthan",
        duration: "07:12",
        description:
          "Bespoke multi-camera wedding cinematography with live ambient audio and emotional vows.",
        posterImage:
          "https://wezoree.com/upload/medialibrary/000photo93/17.jpg",
      },
    ] as VideoItem[],
  },

  about: {
    heroBackground:
      "https://wezoree.com/upload/medialibrary/000photo93/17.jpg",
    photographerPortrait:
      "https://images.timesnowhindi.com/photo/msid-153692587/153692587.jpg?thumbsize=1673874",
    selectedPortfolio: [
      {
        id: "about-1",
        src: "https://images-pw.pixieset.com/elementfield/9JqeW6A/JeetStudio-127-7a9be36d-1000.jpg",
        alt: "Royal Indian wedding ceremony",
        title: "Udaipur Palace Wedding",
        location: "Udaipur",
        aspect: "landscape",
      },
      {
        id: "about-2",
        src: "https://images.squarespace-cdn.com/content/v1/6564afb4f0851760cfcdde58/3f683c7f-defc-450e-9d81-932d145b3b84/Jaipur-pre-wedding-shoot-Meghna-Amit-2.jpg",
        alt: "Jaipur architectural pre-wedding",
        title: "Jaipur Heritage Shoot",
        location: "Jaipur",
        aspect: "portrait",
      },
      {
        id: "about-3",
        src: "https://cdn0.weddingwire.in/vendor/7449/3_2/960/jpeg/indian-traditional-sherwani-and-saree-in-arabian-sea-blue-water-ain-in-dubai-in-background-dubai-wedding-photography_15_57449-169902925071495.jpeg",
        alt: "Destination wedding shoot in Dubai",
        title: "Dubai Coastal Editorial",
        location: "Dubai",
        aspect: "landscape",
      },
      {
        id: "about-4",
        src: "https://images.unsplash.com/photo-1767790693205-c9f4df07a234?auto=format&fit=crop&w=1200&q=85",
        alt: "Indian bride and groom wedding moment",
        title: "Sacred Rituals",
        location: "Delhi",
        aspect: "portrait",
      },
    ] as GalleryImage[],
  },

  contact: {
    heroBackground:
      "https://images.unsplash.com/photo-1767790693205-c9f4df07a234?auto=format&fit=crop&w=1200&q=85",
  },
};

