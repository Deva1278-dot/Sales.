import { CategorySlug } from "@/types";

export const SITE_NAME = "DEVA DHARSHAN";
export const SITE_TAGLINE = "Lower Price. Higher Profit.";
export const LOGO_URL = "/logo.png";
export const SITE_DESCRIPTION =
  "Devadharshan — premium B2B wholesale saree platform for retail shop owners. Browse collections, check stock, and order via WhatsApp.";

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919791428068";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const MAPS_URL = "https://maps.app.goo.gl/NHy9eYS55y233C7F9?g_st=aw";

export const SITE_CONFIG = {
  phone: "+91 9791428068",
  whatsapp: WHATSAPP_NUMBER,
  email: "",
  address: "DevaDharshan whole sale saree",
  businessHours: "Mon – Sat: 9:00 AM – 8:00 PM | Sun: 10:00 AM – 2:00 PM",
  instagram: "https://instagram.com/devadharshan",
  facebook: "https://facebook.com/devadharshan",
};

export const CATEGORIES: {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
}[] = [
  {
    slug: "soft-silk",
    name: "Soft Silk",
    description: "Luxurious soft silk sarees with premium drape and finish",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
  },
  {
    slug: "blended-silk",
    name: "Blended Silk",
    description: "Premium blended silk for everyday elegance and profit",
    image: "https://images.unsplash.com/photo-1583391733981-5c3c918b4b4e?w=800&q=80",
  },
  {
    slug: "wedding",
    name: "Wedding",
    description: "Bridal and wedding saree collections for premium retail",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
  },
  {
    slug: "festival",
    name: "Festival",
    description: "Festive sarees for celebrations and seasonal demand",
    image: "https://images.unsplash.com/photo-1617629637577-ff1b9d0c1f1e?w=800&q=80",
  },
  {
    slug: "fancy",
    name: "Fancy",
    description: "Designer fancy sarees for special occasions",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e3362?w=800&q=80",
  },
  {
    slug: "daily-wear",
    name: "Daily Wear",
    description: "Comfortable sarees for daily retail demand",
    image: "https://images.unsplash.com/photo-1583391733981-5c3c918b4b4e?w=800&q=80",
  },
  {
    slug: "cotton",
    name: "Cotton",
    description: "Breathable cotton sarees for volume wholesale",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e3362?w=800&q=80",
  },
];

export const FABRICS = [
  "Soft Silk",
  "Blended Silk",
  "Pure Cotton",
  "Georgette",
  "Chiffon",
  "Organza",
  "Banarasi",
  "Kanjivaram",
  "Tussar",
];

export const COLORS = [
  "Red",
  "Maroon",
  "Gold",
  "Green",
  "Blue",
  "Pink",
  "Purple",
  "Orange",
  "Yellow",
  "Black",
  "White",
  "Beige",
  "Navy",
  "Teal",
  "Wine",
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/categories", label: "Categories" },
  { href: "/offers", label: "Offers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const SPLASH_STORAGE_KEY = "devadharshan_splash_seen";
