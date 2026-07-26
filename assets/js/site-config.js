/* BnBee Stays — Site Configuration (editable via admin panel) */
var SITE_CONFIG = {
  siteName: "BnBee Stays",
  tagline: "Luxury vacation rentals across Texas. Direct bookings, no fees, all the comforts of home.",
  promo: {
    enabled: true,
    text: "Summer Special — Book Direct & Save",
    code: "BNBEE15",
    discount: "15% Off"
  },
  contact: {
    phone: "832-946-1196",
    email: "info@busybeepropmgmt.com",
    address: "",
    hours: ""
  },
  socials: [
    { platform: "instagram", url: "#", label: "Instagram" },
    { platform: "tiktok", url: "#", label: "TikTok" },
    { platform: "youtube", url: "#", label: "YouTube" }
  ],
  host: {
    name: "Nico",
    label: "Your Host",
    description: "Every stay is personally cared for to feel effortless from the moment you arrive \u2014 quick replies, thoughtful details, and a local touch you'll feel the second you walk in.",
    brand: "BusyBee Property & Airbnb Management",
    bio: "",
    badges: ["Verified Host", "Fast Replies", "Hosting since 2025"],
    image: "assets/mylogo/host-nico.jpeg"
  },
  banner: [
    { propId: "4e71c171", location: "Boerne, Texas", title: "Hill Country\nEscape Awaits", subtitle: "5 BR \u00b7 4.5 BA \u00b7 Sleeps 16", cta: "View This Stay" },
    { propId: "77556754", location: "Houston, Texas", title: "Walk to\nFood & Fun", subtitle: "4 BR \u00b7 3.5 BA \u00b7 Sleeps 10", cta: "View This Stay" },
    { propId: "188b5d67", location: "New Braunfels, Texas", title: "River Days\n& Fire Pit Nights", subtitle: "2 BR \u00b7 1 BA \u00b7 Sleeps 5", cta: "View This Stay" },
    { propId: "df84889c", location: "Boerne, Texas", title: "Private Guest\nHouse on Acres", subtitle: "2 BR \u00b7 2 BA \u00b7 Sleeps 4", cta: "View This Stay" },
    { propId: "36a75d8a", location: "San Antonio, Texas", title: "Historic District\nGem", subtitle: "1 BR \u00b7 1 BA \u00b7 Sleeps 4", cta: "View This Stay" }
  ],
  featured: {
    sectionTitle: "Featured",
    title: "2 Homes on Hill Country Acres",
    description: "Your own mini-ranch \u2014 times two. Spread out between a designer Main House and a cozy Guest House, all wrapped in Hill Country skies, grazing animals, and the kind of calm you can only find on open acreage.",
    propertyId: "4e71c171",
    stats: { bedrooms: 5, bathrooms: "4.5", guests: 16, type: "2 Homes", location: "Boerne, TX" }
  },
  sections: {
    hero: {
      title: "Find Your Perfect Stay Right Now!"
    },
    bestDeal: {
      title: "Best Deals & Featured Stays",
      tabs: [
        { label: "Hill Country", propertyId: "4e71c171" },
        { label: "City Stays", propertyId: "77556754" },
        { label: "River & Outdoors", propertyId: "188b5d67" }
      ]
    },
    properties: {
      title: "Our Luxury Vacation Rentals Across Texas",
      subtitle: "Properties"
    },
    contact: {
      title: "Get In Touch With Us",
      subtitle: "Contact Us"
    },
    funFacts: {
      label: "Fun Facts",
      title: "Our Fun Facts",
      stats: [
        { number: 6, suffix: "+", label: "Properties" },
        { number: 4, suffix: "", label: "Cities" },
        { number: 5, suffix: "", label: "Star Average" }
      ]
    },
    reviews: {
      title: "What Our Guests Say",
      subtitle: "Guest Reviews"
    }
  },
  footer: {
    aboutText: "BnBee Stays offers luxury vacation rentals across Texas. Book direct with no hidden fees.",
    navLinks: [
      { label: "Home", url: "index.html" },
      { label: "Properties", url: "properties.html" },
      { label: "Contact", url: "contact.html" }
    ]
  },
  copyright: "Copyright &copy; 2026 BnBee Stays. All rights reserved.",
  logo: "assets/mylogo/bnbee-logo.png",
  colors: {
    gold: "oklch(0.72 0.13 85)",
    goldSoft: "oklch(0.72 0.13 85 / 0.10)",
    goldBright: "oklch(0.78 0.13 78)",
    ink: "oklch(0.22 0.02 270)",
    background: "oklch(0.99 0.005 90)",
    card: "#ffffff",
    muted: "#f7f7f8",
    foreground: "oklch(0.22 0.02 270)",
    foregroundMuted: "oklch(0.55 0.01 270)",
    border: "#e8e8ec"
  }
};
